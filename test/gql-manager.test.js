const { test } = require('node:test');
const assert = require('node:assert/strict');
const GraphQLManager = require('../src/gql-manager');
const { classifyResponse, collectErrors, isAuthErrorMessage } = GraphQLManager;

test('generic "session"/"token" wording is not a logout', () => {
  assert.equal(classifyResponse({ errors: [{ message: 'session timed out' }] }), null);
  assert.equal(classifyResponse({ errors: [{ message: 'service timeout' }] }), null);
  assert.equal(classifyResponse({ errors: [{ message: 'failed to refresh token cache' }] }), null);
});

test('real auth failures are detected', () => {
  assert.equal(classifyResponse({ error: 'Unauthorized', status: 401, message: 'The "Authorization" token is invalid.' }), 'AUTH_EXPIRED');
  assert.equal(classifyResponse({ errors: [{ message: 'The "Authorization" token is invalid.' }] }), 'AUTH_EXPIRED');
  assert.equal(classifyResponse({ errors: [{ message: 'unauthorized' }] }), 'AUTH_EXPIRED');
  assert.equal(classifyResponse({ errors: [{ message: 'invalid oauth token' }] }), 'AUTH_EXPIRED');
  assert.equal(isAuthErrorMessage('UNAUTHENTICATED'), true);
});

test('integrity errors win over auth wording', () => {
  assert.equal(classifyResponse({ errors: [{ message: 'failed integrity check' }] }), 'INTEGRITY_REQUIRED');
  assert.equal(classifyResponse({ errors: [{ message: 'integrity token is invalid' }] }), 'INTEGRITY_REQUIRED');
});

test('errors inside array (batched) responses are seen', () => {
  const batched = [{ data: null, errors: [{ message: 'failed integrity check' }] }];
  assert.deepEqual(collectErrors(batched).map(e => e.message), ['failed integrity check']);
  assert.equal(classifyResponse(batched), 'INTEGRITY_REQUIRED');
  assert.equal(classifyResponse([{ errors: [{ message: 'PersistedQueryNotFound' }] }]), 'HASH_EXPIRED');
  assert.equal(classifyResponse([{ data: { ok: true } }]), null);
});

test('non-JSON 403 is reported as HTTP error, not AUTH_EXPIRED', async (t) => {
  const origFetch = global.fetch;
  const origErr = console.error;
  console.error = () => {};
  global.fetch = async () => ({ status: 403, text: async () => '<html>Forbidden</html>' });
  t.after(() => { global.fetch = origFetch; console.error = origErr; });

  const gql = new GraphQLManager();
  const res = await gql.execute('GetUserInfo', {}, {}, { retries: 0 });
  assert.equal(res.error, 'HTTP_403');
});

test('a "session timed out" GQL error is passed through as data', async (t) => {
  const origFetch = global.fetch;
  const payload = { errors: [{ message: 'session timed out' }], data: null };
  global.fetch = async () => ({ status: 200, text: async () => JSON.stringify(payload) });
  t.after(() => { global.fetch = origFetch; });

  const gql = new GraphQLManager();
  const res = await gql.execute('GetUserInfo', {}, {}, { retries: 0 });
  assert.notEqual(res.error, 'AUTH_EXPIRED');
  assert.deepEqual(res, payload);
});
