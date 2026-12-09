// Tests for the "is our payment" guard in stripeWebhook.
// Mirrors the exact check in index.js so changes there must be reflected here.
const { test } = require('node:test');
const assert = require('node:assert/strict');

function isOurPayment(metadata) {
  return (
    metadata?.app === 'rolling-translations-certified' ||
    !!metadata?.contactEmail
  );
}

test('own payment with app marker is accepted', () => {
  assert.ok(isOurPayment({ app: 'rolling-translations-certified', orderId: 'abc123' }));
});

test('own payment with contactEmail (pre-deploy session) is accepted', () => {
  assert.ok(isOurPayment({ orderId: 'Xk9mN2pQrT', contactEmail: 'client@example.com', tier: 'certified' }));
});

test('Rolling Subtitles review payment is rejected', () => {
  assert.ok(!isOurPayment({ uid: 'user123', kind: 'review', orderId: 'proj-rev-456', projectId: 'proj789' }));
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

test('orderId alone (without contactEmail or app) is rejected', () => {
  assert.ok(!isOurPayment({ orderId: 'some-id' }));
});
