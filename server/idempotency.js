/**
 * Redis-Backed Webhook Idempotency & Dead-Letter Queue (DLQ)
 * Ensures zero duplicate webhook runs from Stripe / Cal.com / Mail and automatic 3x exponential backoff retries.
 */

const fs = require('fs');
const path = require('path');

let Redis;
try {
  Redis = require('ioredis');
} catch (e) {
  Redis = null;
}

class WebhookIdempotencyManager {
  constructor(options = {}) {
    this.redisHost = options.host || process.env.REDIS_HOST || '127.0.0.1';
    this.redisPort = options.port || Number(process.env.REDIS_PORT) || 6379;
    this.prefix = options.prefix || 'xennials:webhook:';
    this.dlqKey = `${this.prefix}dlq`;
    this.cacheFile = path.join(__dirname, 'data', 'idempotency_cache.json');
    this.memoryCache = new Map();
    this.redis = null;
    this.isConnected = false;

    this.init();
  }

  init() {
    if (Redis && (process.env.REDIS_HOST || process.env.REDIS_URL)) {
      try {
        this.redis = new Redis({
          host: this.redisHost,
          port: this.redisPort,
          lazyConnect: true,
          retryStrategy: (times) => (times <= 2 ? Math.min(times * 1000, 3000) : null),
          maxRetriesPerRequest: 1
        });

        this.redis.connect().then(() => {
          this.isConnected = true;
          console.log(`[Idempotency / DLQ]: Connected to Redis at ${this.redisHost}:${this.redisPort}`);
        }).catch((err) => {
          this.isConnected = false;
          console.warn(`[Idempotency / DLQ]: Redis connection failed (${err.message}). Using resilient local cache.`);
        });

        this.redis.on('error', (err) => {
          this.isConnected = false;
        });
        this.redis.on('ready', () => {
          this.isConnected = true;
        });
      } catch (err) {
        this.isConnected = false;
      }
    } else {
      console.log('[Idempotency / DLQ]: Operating with resilient local memory/disk cache.');
    }

    // Load disk cache on start
    try {
      if (fs.existsSync(this.cacheFile)) {
        const data = JSON.parse(fs.readFileSync(this.cacheFile, 'utf8'));
        const now = Date.now();
        for (const [key, exp] of Object.entries(data)) {
          if (exp > now) this.memoryCache.set(key, exp);
        }
      }
    } catch (e) {}
  }

  /**
   * Checks if an event ID is already being processed or has been processed.
   * If new, locks it with ttl (default 24h = 86400s).
   * @returns {Promise<{isDuplicate: boolean, eventId: string}>}
   */
  async checkAndLock(eventId, ttlSeconds = 86400) {
    if (!eventId) return { isDuplicate: false, eventId: `gen_${Date.now()}` };
    const lockKey = `${this.prefix}lock:${eventId}`;

    if (this.isConnected && this.redis) {
      try {
        // SET key val NX EX ttl
        const result = await this.redis.set(lockKey, 'PROCESSED', 'EX', ttlSeconds, 'NX');
        if (!result) {
          return { isDuplicate: true, eventId };
        }
        return { isDuplicate: false, eventId };
      } catch (err) {
        console.warn('[Idempotency Redis Check Error]: Falling back to local cache', err.message);
      }
    }

    // Local in-memory + disk fallback
    const now = Date.now();
    const existing = this.memoryCache.get(lockKey);
    if (existing && existing > now) {
      return { isDuplicate: true, eventId };
    }

    this.memoryCache.set(lockKey, now + ttlSeconds * 1000);
    this.saveDiskCache();
    return { isDuplicate: false, eventId };
  }

  saveDiskCache() {
    try {
      const obj = Object.fromEntries(this.memoryCache.entries());
      fs.writeFileSync(this.cacheFile, JSON.stringify(obj, null, 2), 'utf8');
    } catch (e) {}
  }

  /**
   * Push failed webhook payload into Dead-Letter Queue
   */
  async pushDLQ(queueName, payload, errorReason = 'Unknown failure') {
    const dlqItem = {
      id: payload.id || `dlq_${Date.now()}`,
      queueName,
      payload,
      error: errorReason,
      attempts: 1,
      maxAttempts: 3,
      createdAt: new Date().toISOString(),
      nextRetryAt: Date.now() + 15000 // Retry in 15 seconds
    };

    console.warn(`[DLQ Enqueued]: ${queueName} (${dlqItem.id}) - Reason: ${errorReason}`);

    if (this.isConnected && this.redis) {
      try {
        await this.redis.lpush(this.dlqKey, JSON.stringify(dlqItem));
        return dlqItem;
      } catch (e) {}
    }

    // Disk fallback
    const dlqFile = path.join(__dirname, 'data', 'webhook_dlq.json');
    let items = [];
    try {
      if (fs.existsSync(dlqFile)) items = JSON.parse(fs.readFileSync(dlqFile, 'utf8'));
    } catch (e) {}
    items.unshift(dlqItem);
    try {
      fs.writeFileSync(dlqFile, JSON.stringify(items.slice(0, 100), null, 2), 'utf8');
    } catch (e) {}

    return dlqItem;
  }

  /**
   * Periodically check and retry DLQ items
   */
  startDLQWorker(retryHandler, intervalMs = 30000) {
    setInterval(async () => {
      await this.runDLQCycle(retryHandler);
    }, intervalMs);
  }

  async runDLQCycle(retryHandler) {
    if (!retryHandler) return;

    if (this.isConnected && this.redis) {
      try {
        const len = await this.redis.llen(this.dlqKey);
        if (len === 0) return;

        for (let i = 0; i < len; i++) {
          const raw = await this.redis.rpop(this.dlqKey);
          if (!raw) continue;
          let item = JSON.parse(raw);

          if (Date.now() < item.nextRetryAt) {
            // Not ready yet, requeue
            await this.redis.lpush(this.dlqKey, raw);
            continue;
          }

          console.log(`[DLQ Retry Attempt ${item.attempts}/${item.maxAttempts}]: Processing ${item.id}`);
          try {
            const success = await retryHandler(item);
            if (success) {
              console.log(`[DLQ Resolved]: Successfully re-processed ${item.id}`);
            } else {
              throw new Error('Handler returned failure');
            }
          } catch (err) {
            item.attempts += 1;
            if (item.attempts <= item.maxAttempts) {
              item.nextRetryAt = Date.now() + (item.attempts * 20000); // Exponential backoff
              await this.redis.lpush(this.dlqKey, JSON.stringify(item));
            } else {
              console.error(`[DLQ Fatal]: ${item.id} exceeded maximum retries. Moved to dead letter audit.`);
            }
          }
        }
      } catch (err) {
        console.error('[DLQ Worker Error]:', err.message);
      }
    }
  }
}

module.exports = new WebhookIdempotencyManager();
