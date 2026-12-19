import test from 'node:test';
import assert from 'node:assert/strict';
import {
  computePullCardTransforms,
  dragDistanceToProgress,
  shouldLockOpenOnRelease,
} from './threadPhysics';

test('dragDistanceToProgress normalizes pixel drag safely into [0, 1]', () => {
  assert.equal(dragDistanceToProgress(-20, 150), 0);
  assert.equal(dragDistanceToProgress(0, 150), 0);
  assert.equal(dragDistanceToProgress(75, 150), 0.5);
  assert.equal(dragDistanceToProgress(260, 150), 1);
  assert.equal(dragDistanceToProgress(40, 0), 0);
});

test('shouldLockOpenOnRelease snaps open past threshold and closes below', () => {
  assert.equal(shouldLockOpenOnRelease(0.2), false);
  assert.equal(shouldLockOpenOnRelease(0.41), false);
  assert.equal(shouldLockOpenOnRelease(0.42), true);
  assert.equal(shouldLockOpenOnRelease(0.95), true);
});

test('computePullCardTransforms transitions cleanly from sealed to fully opened 3D card', () => {
  const closed = computePullCardTransforms(0);
  assert.equal(closed.coverRotateY, 0);
  assert.equal(closed.sealOpacity, 1);
  assert.equal(closed.innerContentOpacity, 0);
  assert.equal(closed.sparkBurstActive, false);

  const mid = computePullCardTransforms(0.55);
  assert.ok(mid.coverRotateY < -30 && mid.coverRotateY > -150);
  assert.equal(mid.sealOpacity, 0);
  assert.ok(mid.cardScale > 0.96);

  const open = computePullCardTransforms(1);
  assert.equal(open.coverRotateY, -168);
  assert.equal(open.innerContentOpacity, 1);
  assert.equal(open.innerContentTranslateY, 0);
  assert.equal(open.sparkBurstActive, true);
});
