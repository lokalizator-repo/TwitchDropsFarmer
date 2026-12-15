/**
 * GraphQL Manager
 * Loads queries from gql-queries.json (Postman-style collection)
 * Centralizes all Twitch GQL communication
 */

const fs = require('fs');
const path = require('path');

/**
 * GQL errors from a response. Twitch answers a batched (array) request with an array
 * of results, each with its own `errors`, so both shapes are handled.
 */
function collectErrors(data) {
  if (Array.isArray(data)) {
    return data.flatMap(d => (d && Array.isArray(d.errors)) ? d.errors : []);
  }
  return Array.isArray(data?.errors) ? data.errors : [];
}

function isIntegrityErrorMessage(msg) {
  return /integrity/i.test(msg || '');
}

// Only messages that really mean "this OAuth token is not accepted".
// Generic words like "token" or "session" are not enough: "session timed out"
// or "service timeout" must not log the user out.
const AUTH_ERROR_PATTERNS = [
  /^unauthori[sz]ed$/i,
  /unauthenticated/i,
  /invalid oauth/i,
  /oauth token/i,
  /authorization token/i,
  /"?authorization"? token is (invalid|missing)/i,
  /login required/i
];

function isAuthErrorMessage(msg) {
  const m = String(msg || '').trim();
  if (!m || isIntegrityErrorMessage(m)) return false;
  return AUTH_ERROR_PATTERNS.some(re => re.test(m));
}

/**
 * Returns 'AUTH_EXPIRED' | 'INTEGRITY_REQUIRED' | 'HASH_EXPIRED' | null for a parsed GQL response.
 */
function classifyResponse(data) {
  const items = Array.isArray(data) ? data : [data];
  if (items.some(d => d && (d.error === 'Unauthorized' || d.status === 401))) return 'AUTH_EXPIRED';

  const errors = collectErrors(data);
  if (errors.length === 0) return null;
  const messages = errors.map(e => String(e?.message || ''));

  if (messages.some(isIntegrityErrorMessage)) return 'INTEGRITY_REQUIRED';
  if (messages.some(isAuthErrorMessage)) return 'AUTH_EXPIRED';
  if (messages.some(m => m.includes('PersistedQueryNotFound'))) return 'HASH_EXPIRED';
  return null;
}

class GraphQLManager {
  constructor() {
    this.queries = {};
    this.collectionPath = path.join(__dirname, 'gql-queries.json');
    this._loadCollection();
  }

  _loadCollection() {
    try {
      const raw = fs.readFileSync(this.collectionPath, 'utf8');
      const collection = JSON.parse(raw);
      this.queries = collection.queries || {};
      console.log(`[GQL] Loaded ${Object.keys(this.queries).length} queries from collection`);
    } catch (e) {
      console.error(`[GQL] Failed to load collection: ${e.message}`);
      this.queries = {};
    }
  }

  /**
   * Build a query payload, merging variables from collection with overrides
   */
  buildPayload(operationName, variableOverrides = {}) {
    const template = this.queries[operationName];
    if (!template) {
      throw new Error(`[GQL] Query "${operationName}" not found in collection`);
    }

    const payload = { operationName: template.operationName || operationName };

    // Merge variables
    if (template.variables || variableOverrides) {
      payload.variables = { ...(template.variables || {}), ...variableOverrides };
    }

    // Use persisted query hash if available
    if (template.extensions?.persistedQuery) {
      payload.extensions = { persistedQuery: { ...template.extensions.persistedQuery } };
    }

    // Use raw query string if provided (fallback for queries without hash)
    if (template.query) {
      payload.query = template.query;
    }

    return payload;
  }

  /**
   * Execute a GQL query with full error handling, timeout, and retry
   */
  async execute(operationName, variables, headers, options = {}) {
    const { timeout = 15000, retries = 2, arrayWrap = false } = options;

    let payload;
    try {
      payload = this.buildPayload(operationName, variables);
    } catch (e) {
      return { error: e.message };
    }

    const body = arrayWrap ? JSON.stringify([payload]) : JSON.stringify(payload);

    for (let attempt = 0; attempt <= retries; attempt++) {
      try {
        const controller = new AbortController();
        const timer = setTimeout(() => controller.abort(), timeout);

        const res = await fetch('https://gql.twitch.tv/gql', {
          method: 'POST',
          headers,
          body,
          signal: controller.signal
        });

        clearTimeout(timer);

        if (res.status === 401) {
          console.error(`[GQL] ${operationName}: HTTP 401 Unauthorized`);
          return { error: 'AUTH_EXPIRED' };
        }

        const text = await res.text();
        let data;
        try {
          data = JSON.parse(text);
        } catch (parseErr) {
          // A non-JSON 400/403 is usually a Twitch edge/proxy error, not a dead token.
          // Treating it as AUTH_EXPIRED logged users out for nothing.
          if (res.status >= 400 && res.status < 500) {
            console.error(`[GQL] ${operationName}: HTTP ${res.status} (non-JSON body)`);
            return { error: `HTTP_${res.status}` };
          }
          throw parseErr;
        }

        const classified = classifyResponse(data);
        if (classified) {
          if (classified === 'AUTH_EXPIRED') console.error(`[GQL] ${operationName}: Authentication expired or invalid`);
          if (classified === 'INTEGRITY_REQUIRED') console.error(`[GQL] ${operationName}: Integrity check failed`);
          if (classified === 'HASH_EXPIRED') console.error(`[GQL] ${operationName}: Hash expired! Update gql-queries.json`);
          return { error: classified, operationName, details: collectErrors(data) };
        }

        return data;
      } catch (e) {
        if (attempt === retries) {
          console.error(`[GQL] ${operationName}: All ${retries + 1} attempts failed: ${e.message}`);
          return { error: e.message };
        }
        const delay = Math.min(1000 * Math.pow(2, attempt), 5000);
        console.log(`[GQL] ${operationName}: Attempt ${attempt + 1} failed, retrying in ${delay}ms...`);
        await new Promise(r => setTimeout(r, delay));
      }
    }
  }

  /**
   * Reload collection from disk (hot-reload support)
   */
  reload() {
    this._loadCollection();
  }
}

module.exports = GraphQLManager;
module.exports.collectErrors = collectErrors;
module.exports.classifyResponse = classifyResponse;
module.exports.isAuthErrorMessage = isAuthErrorMessage;
