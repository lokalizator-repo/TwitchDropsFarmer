const { test } = require('node:test');
const assert = require('node:assert/strict');
const { isAllowedExternalUrl, isTwitchLoginUrl } = require('../src/url-policy');

test('allows https Twitch and GitHub links', () => {
  assert.equal(isAllowedExternalUrl('https://www.twitch.tv/somestreamer'), true);
  assert.equal(isAllowedExternalUrl('https://twitch.tv/activate?device-code=ABC'), true);
  assert.equal(isAllowedExternalUrl('https://github.com/lokalizator-repo/TwitchDropsFarmer/releases'), true);
});

test('blocks other protocols, hosts and look-alikes', () => {
  for (const url of [
    'http://www.twitch.tv/x',
    'file:///C:/Windows/System32/calc.exe',
    'ms-settings:privacy',
    'javascript:alert(1)',
    'search-ms:query=x',
    'https://evil.com/?twitch.tv',
    'https://twitch.tv.evil.com/',
    'https://eviltwitch.tv/',
    'https://user:pass@twitch.tv/',
    'not a url',
    '',
    null,
    42
  ]) {
    assert.equal(isAllowedExternalUrl(url), false, String(url));
  }
});

test('login stays on trusted Twitch origins', () => {
  for (const host of ['www.twitch.tv', 'id.twitch.tv', 'passport.twitch.tv']) {
    assert.equal(isTwitchLoginUrl('https://' + host + '/login?redirect=%2F'), true);
  }
  for (const url of [
    'https://github.com/', 'https://example.twitch.tv/', 'http://www.twitch.tv/',
    'https://www.twitch.tv:8080/', 'https://www.twitch.tv.example.org/',
    'https://user@www.twitch.tv/', 'javascript:alert(1)', null
  ]) {
    assert.equal(isTwitchLoginUrl(url), false, String(url));
  }
});
