/**
 * Composio Autonomous Tools Integration Module (v3 Session Standard)
 * Enables Sovereign Agentic Mesh routing to 1000+ app toolkits (GitHub, Slack, Linear, Notion, Gmail, etc.)
 */

let Composio = null;
try {
  const composioModule = require('@composio/core');
  Composio = composioModule.Composio || composioModule.default || composioModule;
} catch (e) {
  // Will resolve once npm install finishes
}

let composioClient = null;

function getComposioClient() {
  if (!composioClient && Composio) {
    const apiKey = process.env.COMPOSIO_API_KEY;
    if (!apiKey) {
      return null;
    }
    try {
      composioClient = new Composio({ apiKey });
    } catch (err) {
      console.warn('[Composio Client Init Warning]:', err.message);
    }
  }
  return composioClient;
}

/**
 * Creates or retrieves a session router for a user / organization
 * @param {string} userId - Target entity/user identifier
 * @returns {Promise<any|null>} Session router instance
 */
async function createComposioSession(userId = 'xennials-core') {
  const client = getComposioClient();
  if (!client) {
    return null;
  }
  try {
    const session = await client.create(userId);
    return session;
  } catch (err) {
    console.error('[Composio Session Error]:', err.message);
    return null;
  }
}

/**
 * Executes a tool inside a Composio session
 * @param {string} toolSlug - Tool identifier (e.g. 'GITHUB_CREATE_ISSUE')
 * @param {object} args - Arguments to pass to the tool
 * @param {string} userId - User identifier
 */
async function executeTool(toolSlug, args = {}, userId = 'xennials-core') {
  const session = await createComposioSession(userId);
  if (!session) {
    console.log(`[Composio Mock Tool Execution]: ${toolSlug}`, args);
    return { success: false, reason: 'Composio session unavailable' };
  }
  try {
    const result = await session.execute(toolSlug, args);
    return { success: true, result };
  } catch (err) {
    console.error(`[Composio Tool Execution Error - ${toolSlug}]:`, err.message);
    return { success: false, error: err.message };
  }
}

module.exports = {
  getComposioClient,
  createComposioSession,
  executeTool
};
