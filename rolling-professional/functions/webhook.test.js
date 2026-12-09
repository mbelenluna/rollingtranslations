// Tests for the "is our payment" guard in stripeWebhook.
// Mirrors the exact check in index.js so changes there must be reflected here.
const { test } = require('node:test');
const assert = require('node:assert/strict');

function isOurPayment(metadata) {
  return metadata?.app === 'rolling-translations-pro' || !!metadata?.requestId;
}

test('own payment with app marker is accepted', () => {
  assert.ok(isOurPayment({ app: 'rolling-translations-pro', requestId: 'PRO-123' }));
});

test('own payment with only requestId (pre-deploy session) is accepted', () => {
  assert.ok(isOurPayment({ requestId: 'PRO-1748123456-en-es' }));
});

test('foreign payment (Rolling Subtitles pack) is rejected', () => {
  assert.ok(!isOurPayment({ kind: 'pack', uid: 'abc123' }));
});

test('foreign payment (Rolling Subtitles plan) is rejected', () => {
  assert.ok(!isOurPayment({ kind: 'plan', uid: 'xyz789' }));
});

test('no metadata is rejected', () => {
  assert.ok(!isOurPayment(null));
});

test('empty metadata is rejected', () => {
  assert.ok(!isOurPayment({}));
});
