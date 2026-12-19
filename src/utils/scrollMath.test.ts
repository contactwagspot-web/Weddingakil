import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildPreloadOrder,
  buildWhatsAppRsvpUrl,
  clamp01,
  computeCoverDrawRect,
  computeSmartDrawRect,
  findNearestLoadedFrame,
  formatRsvpMessage,
  getCountdownParts,
  getFrameUrl,
  padCountdownUnit,
  progressToFrameIndex,
  validateRsvpForm,
} from './scrollMath';

test('clamp01 restricts values into [0, 1]', () => {
  assert.equal(clamp01(-0.5), 0);
  assert.equal(clamp01(0), 0);
  assert.equal(clamp01(0.42), 0.42);
  assert.equal(clamp01(1.8), 1);
  assert.equal(clamp01(Number.NaN), 0);
});

test('progressToFrameIndex maps normalized progress to exact endpoints and midpoint', () => {
  assert.equal(progressToFrameIndex(0, 240), 0);
  assert.equal(progressToFrameIndex(1, 240), 239);
  assert.equal(progressToFrameIndex(0.5, 240), 120);
  assert.equal(progressToFrameIndex(-1, 240), 0);
  assert.equal(progressToFrameIndex(2, 240), 239);
});

test('getFrameUrl zero-pads and clamps indices safely', () => {
  assert.equal(getFrameUrl(0, 240), '/frames/frame_000.webp');
  assert.equal(getFrameUrl(42, 240), '/frames/frame_042.webp');
  assert.equal(getFrameUrl(239, 240), '/frames/frame_239.webp');
  assert.equal(getFrameUrl(999, 240), '/frames/frame_239.webp');
});

test('buildPreloadOrder prioritizes first and last frames and contains every unique index', () => {
  const order = buildPreloadOrder(240);
  assert.equal(order.length, 240);
  assert.equal(new Set(order).size, 240);
  assert.equal(order[0], 0);
  assert.equal(order[1], 239);
});

test('findNearestLoadedFrame returns loaded frame closest to target without gaps', () => {
  const loaded = Array.from({ length: 10 }, () => false);
  assert.equal(findNearestLoadedFrame(5, loaded), -1);
  loaded[2] = true;
  loaded[7] = true;
  assert.equal(findNearestLoadedFrame(2, loaded), 2);
  assert.equal(findNearestLoadedFrame(4, loaded), 2);
  assert.equal(findNearestLoadedFrame(5, loaded), 7);
});

test('getCountdownParts returns exact time breakdown and detects past dates', () => {
  const target = '2027-02-14T18:30:00Z';
  const now = Date.parse('2027-02-12T17:28:55Z'); // 2d 1h 1m 5s remaining
  const parts = getCountdownParts(target, now);
  assert.equal(parts.isComplete, false);
  assert.equal(parts.days, 2);
  assert.equal(parts.hours, 1);
  assert.equal(parts.minutes, 1);
  assert.equal(parts.seconds, 5);

  const past = getCountdownParts(target, Date.parse('2027-02-15T00:00:00Z'));
  assert.equal(past.isComplete, true);
  assert.equal(past.days, 0);
  assert.equal(padCountdownUnit(5), '05');
  assert.equal(padCountdownUnit(123), '123');
});

test('validateRsvpForm catches missing names and out-of-range guest counts', () => {
  const invalid = validateRsvpForm({
    guestName: 'A',
    guestCount: 0,
    attendance: 'attending',
    message: '',
  });
  assert.equal(invalid.valid, false);
  assert.ok(invalid.errors.guestName);
  assert.ok(invalid.errors.guestCount);

  const decliningValid = validateRsvpForm({
    guestName: 'Priya Sharma',
    guestCount: 0,
    attendance: 'declining',
    message: 'Wishing you both a lifetime of joy!',
  });
  assert.equal(decliningValid.valid, true);
});

test('formatRsvpMessage and buildWhatsAppRsvpUrl encode guest details accurately', () => {
  const input = {
    guestName: 'Meera & Dev Patel',
    guestCount: 3,
    attendance: 'attending' as const,
    message: 'Excited to celebrate with you!',
  };
  const msg = formatRsvpMessage('Akhil & Riya', input);
  assert.match(msg, /Akhil & Riya/);
  assert.match(msg, /3 guests/);
  assert.match(msg, /Excited to celebrate/);

  const url = buildWhatsAppRsvpUrl('+91 98765 43210', 'Akhil & Riya', input);
  assert.ok(url.startsWith('https://wa.me/919876543210?text='));
  assert.ok(url.includes(encodeURIComponent('Meera & Dev Patel')));
});

test('computeCoverDrawRect preserves aspect ratio and avoids stretching', () => {
  const desktop = computeCoverDrawRect(1280, 720, 1440, 900, 0.5, 0.5);
  assert.ok(Math.abs(desktop.dw / desktop.dh - 16 / 9) < 0.001);
  assert.ok(desktop.dw >= 1440 && desktop.dh >= 900);

  const mobile = computeCoverDrawRect(1280, 720, 390, 844, 0.5, 0.5);
  assert.ok(Math.abs(mobile.dw / mobile.dh - 16 / 9) < 0.001);
  assert.ok(mobile.dh >= 844 && mobile.dx < 0);
});

test('computeSmartDrawRect uses cover on desktop and uncropped contain on portrait mobile', () => {
  const desktop = computeSmartDrawRect(1280, 720, 1440, 900);
  assert.equal(desktop.mode, 'cover');
  assert.ok(desktop.dw >= 1440 && desktop.dh >= 900);

  const mobile = computeSmartDrawRect(1280, 720, 390, 844);
  assert.equal(mobile.mode, 'contain');
  assert.equal(mobile.dx, 0);
  assert.equal(mobile.dw, 390);
  assert.ok(mobile.dy > 0);
});
