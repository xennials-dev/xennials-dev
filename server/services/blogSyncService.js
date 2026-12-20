/**
 * Bi-Directional Blog Sync Service: GitHub (techstarz101.com-blog) <-> CRM (Odoo 18) <-> Live Blog (techstarz101.com/blog)
 * 
 * Pipeline Capabilities:
 * 1. GitHub -> CRM & Blog: Ingests new markdown posts pushed to https://github.com/xennials-dev/techstarz101.com-blog.git,
 *    syncs them to Odoo 18 CRM, and deploys them to the live blog at techstarz101.com/blog.
 * 2. CRM -> GitHub & Blog: Receives new articles authored in CRM/Odoo, commits them directly into the GitHub repository,
 *    and deploys them to the live blog at techstarz101.com/blog.
 * 3. Bi-Directional Sync: Keeps GitHub commits, CRM content inventory, and live blog completely synchronized.
 */

const fs = require('fs');
const path = require('path');

const GITHUB_BLOG_REPO = process.env.GITHUB_BLOG_REPO || 'xennials-dev/techstarz101.com-blog';
const GITHUB_BLOG_BRANCH = process.env.GITHUB_BLOG_BRANCH || 'main';
const GITHUB_BLOG_TOKEN = process.env.GITHUB_BLOG_TOKEN || process.env.GITHUB_TOKEN || '';
const GITHUB_WEBHOOK_SECRET = process.env.GITHUB_WEBHOOK_SECRET || '';

const ODOO_URL = process.env.ODOO_URL || '';
const ODOO_DB = process.env.ODOO_DB || 'xennials_crm';
const ODOO_USERNAME = process.env.ODOO_USERNAME || 'tfisher@techstarz101.com';
const ODOO_API_KEY = process.env.ODOO_API_KEY || process.env.ODOO_PASSWORD || '';
const ODOO_WEBHOOK_URL = process.env.ODOO_WEBHOOK_URL || '';
const CRM_WEBHOOK_URL = process.env.CRM_WEBHOOK_URL || '';

const TELEGRAM_BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN || '8972573911:AAEtxWidic4wmA2yrjmYfYdmKd1Bsb4x6_U';
const TELEGRAM_CHAT_ID = process.env.TELEGRAM_CHAT_ID || '';

const BLOG_DATA_FILE = path.resolve(__dirname, '../data/blog_posts.json');
const BOT_CONFIG_FILE = path.resolve(__dirname, '../data/bot_config.json');

// Ensure data folder exists
try {
  const dir = path.dirname(BLOG_DATA_FILE);
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
} catch (e) {}

/**
 * Helper to dispatch Telegram alerts
 */
async function sendTelegramAlert(messageHtml) {
  let token = process.env.TELEGRAM_BOT_TOKEN || TELEGRAM_BOT_TOKEN;
  let chatId = process.env.TELEGRAM_CHAT_ID || TELEGRAM_CHAT_ID;

  if (fs.existsSync(BOT_CONFIG_FILE)) {
    try {
      const cfg = JSON.parse(fs.readFileSync(BOT_CONFIG_FILE, 'utf8'));
      if (cfg.telegram?.botToken) token = cfg.telegram.botToken;
      if (cfg.telegram?.chatId) chatId = cfg.telegram.chatId;
    } catch (e) {}
  }

  if (!token || !chatId || chatId === 'your_telegram_chat_id_here') {
    console.log('[Telegram Mock]:', messageHtml.replace(/<[^>]*>?/gm, ''));
    return false;
  }
  try {
    const res = await fetch(`https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        chat_id: TELEGRAM_CHAT_ID,
        text: messageHtml,
        parse_mode: 'HTML',
        disable_web_page_preview: false
      })
    });
    return res.ok;
  } catch (err) {
    console.error('[BlogSync Telegram Error]:', err.message);
    return false;
  }
}

/**
 * Reads local cached blog posts
 */
function getCachedPosts() {
  try {
    if (fs.existsSync(BLOG_DATA_FILE)) {
      return JSON.parse(fs.readFileSync(BLOG_DATA_FILE, 'utf8'));
    }
  } catch (e) {}
  return [];
}

/**
 * Saves posts to local cache
 */
function saveCachedPosts(posts) {
  try {
    fs.writeFileSync(BLOG_DATA_FILE, JSON.stringify(posts, null, 2), 'utf8');
  } catch (e) {
    console.error('[BlogSync Cache Error]:', e.message);
  }
}

/**
 * Helper to generate slug from title
 */
function slugify(text) {
  return text
    .toString()
    .toLowerCase()
    .trim()
    .replace(/\s+/g, '-')
    .replace(/[^\w\-]+/g, '')
    .replace(/\-\-+/g, '-')
    .replace(/^-+/, '')
    .replace(/-+$/, '');
}

/**
 * Simple Frontmatter Parser (YAML-like key: value between --- markers)
 */
function parseFrontmatter(markdownText) {
  const match = markdownText.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/);
  if (!match) {
    return { frontmatter: {}, content: markdownText };
  }

  const rawMeta = match[1];
  const content = match[2];
  const frontmatter = {};

  rawMeta.split('\n').forEach(line => {
    const colonIdx = line.indexOf(':');
    if (colonIdx > 0) {
      const key = line.slice(0, colonIdx).trim();
      let val = line.slice(colonIdx + 1).trim();
      // Remove quotes
      if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
        val = val.slice(1, -1);
      }
      // Parse JSON arrays like ["AI", "Tech"]
      if (val.startsWith('[') && val.endsWith(']')) {
        try { val = JSON.parse(val); } catch (e) {}
      }
      frontmatter[key] = val;
    }
  });

  return { frontmatter, content };
}

/**
 * Injects or updates a post in public/blog.html and build/blog.html
 */
function injectPostIntoBlogHtml(post) {
  const { addPostToBlogHtml } = require('../../scripts/blog-intel-generator.js');
  addPostToBlogHtml({
    title: post.title,
    slug: post.slug,
    category: post.category || 'AI Architecture',
    themeColor: post.themeColor || 'indigo',
    readTime: post.readTime || '5 min read',
    excerpt: post.excerpt || post.description || '',
    bullets: post.bullets || [
      '100% Air-Gapped Local-First Execution',
      'Git-Backed Continuous Deployment',
      'Synced with CRM & GitHub Repository'
    ],
    actionLabel: 'Read Article',
    actionUrl: `/blog/${post.slug}`,
    imagePath: post.image || `https://media.techstarz101.com/assets/images/blog/${post.slug}.jpg`
  });
}

/**
 * 1. SYNC TO CRM (Odoo 18 / Custom Webhook)
 * Creates or updates the article record / content campaign in the CRM
 */
async function syncPostToCRM(post) {
  console.log(`[BlogSync -> CRM]: Syncing post "${post.title}" to CRM...`);

  // Option A: Direct Odoo 18 Webhook or REST
  if (ODOO_WEBHOOK_URL) {
    try {
      const res = await fetch(ODOO_WEBHOOK_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          event: 'blog.post.synced',
          source: 'github-techstarz101-blog',
          title: post.title,
          slug: post.slug,
          excerpt: post.excerpt,
          author: post.author || 'Terrance Fisher',
          category: post.category,
          tags: post.tags,
          published_date: post.datePublished || new Date().toISOString(),
          github_url: `https://github.com/${GITHUB_BLOG_REPO}/blob/${GITHUB_BLOG_BRANCH}/posts/${post.slug}.md`,
          blog_url: `https://techstarz101.com/blog/${post.slug}`
        })
      });
      console.log(`[BlogSync -> Odoo Webhook]: Status ${res.status}`);
    } catch (err) {
      console.warn(`[BlogSync -> Odoo Webhook Warning]:`, err.message);
    }
  }

  // Option B: Generic CRM Webhook (HubSpot, Activepieces, n8n)
  if (CRM_WEBHOOK_URL) {
    try {
      await fetch(CRM_WEBHOOK_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'create_or_update_blog_content',
          provider: 'techstarz101.com-blog',
          article: post
        })
      });
      console.log(`[BlogSync -> CRM Webhook]: Dispatched successfully`);
    } catch (err) {
      console.warn(`[BlogSync -> CRM Webhook Warning]:`, err.message);
    }
  }

  return true;
}

/**
 * 2. SYNC TO GITHUB (Commit new post directly to techstarz101.com-blog repository)
 */
async function commitPostToGitHub(post) {
  if (!GITHUB_BLOG_TOKEN) {
    console.warn('[BlogSync -> GitHub]: GITHUB_BLOG_TOKEN is not set. Saving locally only.');
    return { success: false, reason: 'GITHUB_BLOG_TOKEN_MISSING' };
  }

  const slug = post.slug || slugify(post.title);
  const filePath = `posts/${slug}.md`;
  const apiUrl = `https://api.github.com/repos/${GITHUB_BLOG_REPO}/contents/${filePath}`;

  const frontmatterString = `---
title: "${post.title.replace(/"/g, '\\"')}"
slug: "${slug}"
date: "${post.datePublished || new Date().toISOString().split('T')[0]}"
author: "${post.author || 'Terrance Fisher'}"
excerpt: "${(post.excerpt || post.description || '').replace(/"/g, '\\"')}"
category: "${post.category || 'AI'}"
tags: ${JSON.stringify(post.tags || ['AI', 'Tech'])}
themeColor: "${post.themeColor || 'indigo'}"
readTime: "${post.readTime || '5 min read'}"
image: "${post.image || 'https://media.techstarz101.com/assets/images/blog/default.jpg'}"
status: "${post.status || 'published'}"
crm_sync_id: "${post.crmId || ''}"
bullets:
${(post.bullets || ['Published via CRM sync', 'Git-backed CMS']).map(b => `  - "${b}"`).join('\n')}
---

${post.content || post.introduction || post.excerpt || ''}
`;

  try {
    // Check if file already exists to get SHA
    let sha = null;
    const checkRes = await fetch(apiUrl, {
      headers: {
        'Authorization': `Bearer ${GITHUB_BLOG_TOKEN}`,
        'Accept': 'application/vnd.github+json',
        'User-Agent': 'techstarz101-blog-pipeline'
      }
    });

    if (checkRes.ok) {
      const existing = await checkRes.json();
      sha = existing.sha;
    }

    const payload = {
      message: sha 
        ? `chore(blog): update "${post.title}" via CRM Sync [skip ci]`
        : `feat(blog): publish "${post.title}" via CRM Sync [skip ci]`,
      content: Buffer.from(frontmatterString, 'utf8').toString('base64'),
      branch: GITHUB_BLOG_BRANCH,
      ...(sha ? { sha } : {})
    };

    const putRes = await fetch(apiUrl, {
      method: 'PUT',
      headers: {
        'Authorization': `Bearer ${GITHUB_BLOG_TOKEN}`,
        'Accept': 'application/vnd.github+json',
        'Content-Type': 'application/json',
        'User-Agent': 'techstarz101-blog-pipeline'
      },
      body: JSON.stringify(payload)
    });

    if (!putRes.ok) {
      const errBody = await putRes.text();
      console.error(`[BlogSync -> GitHub PUT Failed]: HTTP ${putRes.status}`, errBody);
      return { success: false, error: errBody };
    }

    const commitData = await putRes.json();
    console.log(`[BlogSync -> GitHub Success]: Committed ${filePath} (${commitData.commit?.sha?.slice(0, 7)})`);
    return { success: true, commitSha: commitData.commit?.sha, filePath };
  } catch (err) {
    console.error(`[BlogSync -> GitHub Exception]:`, err.message);
    return { success: false, error: err.message };
  }
}

/**
 * 3. INGESTION HANDLER: Triggered when GitHub pushes to techstarz101.com-blog
 */
async function handleGitHubWebhook(body, headers = {}) {
  console.log('[BlogSync]: Received GitHub Webhook event...');
  const repoName = body.repository?.full_name || GITHUB_BLOG_REPO;
  const branch = body.ref ? body.ref.replace('refs/heads/', '') : GITHUB_BLOG_BRANCH;
  const commits = body.commits || [];

  const addedOrModified = new Set();
  commits.forEach(c => {
    (c.added || []).forEach(f => addedOrModified.add(f));
    (c.modified || []).forEach(f => addedOrModified.add(f));
  });

  console.log(`[BlogSync]: Commits contain ${addedOrModified.size} changed files in ${repoName}`);

  const syncedPosts = [];

  for (const filePath of addedOrModified) {
    if (filePath.endsWith('.md') || filePath.endsWith('.markdown')) {
      const rawUrl = `https://raw.githubusercontent.com/${repoName}/${branch}/${filePath}`;
      try {
        const rawRes = await fetch(rawUrl);
        if (rawRes.ok) {
          const rawText = await rawRes.text();
          const { frontmatter, content } = parseFrontmatter(rawText);
          const title = frontmatter.title || path.basename(filePath, path.extname(filePath));
          const slug = frontmatter.slug || slugify(title);

          const postRecord = {
            id: frontmatter.id || slug,
            title,
            slug,
            excerpt: frontmatter.excerpt || frontmatter.description || content.slice(0, 160) + '...',
            author: frontmatter.author || 'Terrance Fisher',
            category: frontmatter.category || 'AI Architecture',
            tags: frontmatter.tags || ['AI', 'Tech'],
            themeColor: frontmatter.themeColor || 'indigo',
            readTime: frontmatter.readTime || '5 min read',
            image: frontmatter.image || 'https://media.techstarz101.com/assets/images/blog/default.jpg',
            bullets: frontmatter.bullets || ['Published via GitHub', 'Git-backed CMS'],
            datePublished: frontmatter.date || new Date().toISOString().split('T')[0],
            content,
            source: 'github-webhook',
            githubPath: filePath
          };

          // 1. Update live blog HTML & Cache
          injectPostIntoBlogHtml(postRecord);

          // 2. Sync to CRM
          await syncPostToCRM(postRecord);

          syncedPosts.push(postRecord);
        }
      } catch (err) {
        console.error(`[BlogSync Error fetching ${filePath}]:`, err.message);
      }
    }
  }

  // Update cached posts
  if (syncedPosts.length > 0) {
    const existing = getCachedPosts();
    const updatedMap = new Map();
    existing.forEach(p => updatedMap.set(p.slug, p));
    syncedPosts.forEach(p => updatedMap.set(p.slug, p));
    saveCachedPosts(Array.from(updatedMap.values()));

    // Notify Telegram
    await sendTelegramAlert(
      `<b>⚡ GitHub -> CRM & Blog Sync Completed</b>\n` +
      `<b>Repository:</b> <code>${repoName}</code> (${branch})\n` +
      `<b>Articles Synced:</b> ${syncedPosts.length}\n` +
      syncedPosts.map(p => `• <b>${p.title}</b> (<a href="https://techstarz101.com/blog">Live on Blog</a>)`).join('\n')
    );
  }

  return { success: true, count: syncedPosts.length, synced: syncedPosts };
}

/**
 * 4. INGESTION HANDLER: Triggered when CRM creates a blog post
 */
async function handleCRMPublish(postData) {
  console.log(`[BlogSync]: Received CRM publish request for "${postData.title}"`);

  const title = postData.title;
  const slug = postData.slug || slugify(title);
  const author = postData.author || 'Terrance Fisher';
  const category = postData.category || 'AI Architecture';
  const excerpt = postData.excerpt || postData.description || '';
  const content = postData.content || postData.body || excerpt;
  const datePublished = postData.datePublished || new Date().toISOString().split('T')[0];

  const postRecord = {
    id: slug,
    title,
    slug,
    author,
    category,
    excerpt,
    content,
    datePublished,
    themeColor: postData.themeColor || 'indigo',
    readTime: postData.readTime || '5 min read',
    image: postData.image || `https://media.techstarz101.com/assets/images/blog/${slug}.jpg`,
    tags: postData.tags || ['AI', 'CRM'],
    bullets: postData.bullets || [
      'Authored in CRM / Odoo 18',
      'Automated Git Versioning',
      'Deployed to techstarz101.com/blog'
    ],
    crmId: postData.id || postData.crmId || '',
    source: 'crm'
  };

  // 1. Commit and push directly to GitHub repository
  const gitHubResult = await commitPostToGitHub(postRecord);

  // 2. Deploy to live blog HTML & Cache
  injectPostIntoBlogHtml(postRecord);

  const existing = getCachedPosts();
  const updatedMap = new Map();
  existing.forEach(p => updatedMap.set(p.slug, p));
  updatedMap.set(postRecord.slug, postRecord);
  saveCachedPosts(Array.from(updatedMap.values()));

  // 3. Notify Telegram
  await sendTelegramAlert(
    `<b>🚀 New Blog Post Created in CRM -> Committed to GitHub</b>\n` +
    `<b>Title:</b> ${title}\n` +
    `<b>Author:</b> ${author}\n` +
    `<b>GitHub Repo:</b> <code>${GITHUB_BLOG_REPO}</code>\n` +
    `<b>Live Link:</b> <a href="https://techstarz101.com/blog">https://techstarz101.com/blog</a>`
  );

  return {
    success: true,
    post: postRecord,
    gitHubSync: gitHubResult,
    liveUrl: `https://techstarz101.com/blog/${slug}`
  };
}

module.exports = {
  GITHUB_BLOG_REPO,
  GITHUB_BLOG_BRANCH,
  getCachedPosts,
  handleGitHubWebhook,
  handleCRMPublish,
  commitPostToGitHub,
  syncPostToCRM
};
