export interface CountdownParts {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isComplete: boolean;
}

export type AttendanceStatus = 'attending' | 'declining';

export interface RsvpInput {
  guestName: string;
  guestCount: number;
  attendance: AttendanceStatus;
  message: string;
}

export interface RsvpValidationResult {
  valid: boolean;
  errors: Partial<Record<keyof RsvpInput, string>>;
}

/**
 * Clamps a numeric value into the normalized [0, 1] range.
 */
export function clamp01(value: number): number {
  if (!Number.isFinite(value)) return 0;
  if (value <= 0) return 0;
  if (value >= 1) return 1;
  return value;
}

/**
 * Maps normalized scroll progress [0..1] to an integer frame index [0..totalFrames-1].
 */
export function progressToFrameIndex(progress: number, totalFrames: number): number {
  if (totalFrames <= 1) return 0;
  const clamped = clamp01(progress);
  return Math.round(clamped * (totalFrames - 1));
}

/**
 * Builds the zero-padded frame URL path for a given index.
 */
export function getFrameUrl(index: number, totalFrames: number): string {
  const safeIndex = Math.max(0, Math.min(totalFrames - 1, Math.floor(index)));
  return `/frames/frame_${String(safeIndex).padStart(3, '0')}.webp`;
}

/**
 * Produces a progressive preload order that prioritizes:
 * 1. First frame and final frame
 * 2. Coarse keyframes across the full timeline (stride 16, 8, 4, 2)
 * 3. Remaining intermediate infill frames
 * This ensures smooth scrubbing at any scroll position with zero dead zones.
 */
export function buildPreloadOrder(totalFrames: number): number[] {
  if (totalFrames <= 0) return [];
  const added = new Set<number>();
  const order: number[] = [];

  const push = (idx: number) => {
    if (idx >= 0 && idx < totalFrames && !added.has(idx)) {
      added.add(idx);
      order.push(idx);
    }
  };

  push(0);
  push(totalFrames - 1);

  for (const stride of [16, 8, 4, 2, 1]) {
    for (let i = 0; i < totalFrames; i += stride) {
      push(i);
    }
  }

  return order;
}

/**
 * Finds the nearest already-loaded frame index to prevent blank frames or flicker
 * during rapid scrolling while remaining frames finish decoding.
 */
export function findNearestLoadedFrame(targetIndex: number, loadedFlags: readonly boolean[]): number {
  const len = loadedFlags.length;
  if (len === 0) return -1;
  const clamped = Math.max(0, Math.min(len - 1, Math.floor(targetIndex)));
  if (loadedFlags[clamped]) return clamped;

  for (let offset = 1; offset < len; offset++) {
    const prev = clamped - offset;
    const next = clamped + offset;
    if (prev >= 0 && loadedFlags[prev]) return prev;
    if (next < len && loadedFlags[next]) return next;
  }

  return -1;
}

/**
 * Computes live countdown units from the current timestamp to the wedding ISO date.
 */
export function getCountdownParts(targetIsoDate: string, nowMs: number = Date.now()): CountdownParts {
  const targetMs = Date.parse(targetIsoDate);
  if (!Number.isFinite(targetMs)) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isComplete: true };
  }

  const diffMs = targetMs - nowMs;
  if (diffMs <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isComplete: true };
  }

  const totalSeconds = Math.floor(diffMs / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return { days, hours, minutes, seconds, isComplete: false };
}

/**
 * Formats a countdown unit as a 2-digit (or wider for days) string.
 */
export function padCountdownUnit(value: number): string {
  const safe = Math.max(0, Math.floor(value));
  return String(safe).padStart(2, '0');
}

/**
 * Validates guest RSVP fields before generating a WhatsApp RSVP message.
 */
export function validateRsvpForm(input: RsvpInput): RsvpValidationResult {
  const errors: Partial<Record<keyof RsvpInput, string>> = {};
  const trimmedName = input.guestName.trim();

  if (trimmedName.length < 2) {
    errors.guestName = 'Please enter your full name (at least 2 characters).';
  }

  if (input.attendance === 'attending') {
    if (!Number.isInteger(input.guestCount) || input.guestCount < 1 || input.guestCount > 12) {
      errors.guestCount = 'Please select between 1 and 12 attending guests.';
    }
  }

  if (input.message.length > 500) {
    errors.message = 'Please keep your note under 500 characters.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

/**
 * Formats the human-readable RSVP message sent via WhatsApp or copied to clipboard.
 */
export function formatRsvpMessage(coupleNames: string, input: RsvpInput): string {
  const name = input.guestName.trim();
  const statusLine =
    input.attendance === 'attending'
      ? `Joyfully attending (${input.guestCount} ${input.guestCount === 1 ? 'guest' : 'guests'})`
      : 'Regretfully unable to attend';
  const note = input.message.trim();

  const lines = [
    `Wedding RSVP — ${coupleNames}`,
    `Name: ${name}`,
    `Response: ${statusLine}`,
  ];

  if (note) {
    lines.push(`Message: ${note}`);
  }

  return lines.join('\n');
}

/**
 * Builds a properly encoded WhatsApp deep link using the configured phone digits.
 */
export function buildWhatsAppRsvpUrl(
  rawPhoneNumber: string,
  coupleNames: string,
  input: RsvpInput,
): string {
  const digits = rawPhoneNumber.replace(/[^\d]/g, '');
  const encodedText = encodeURIComponent(formatRsvpMessage(coupleNames, input));
  return `https://wa.me/${digits}?text=${encodedText}`;
}

/**
 * Computes cover-fit drawing coordinates for a canvas matching CSS object-fit: cover
 * with configurable normalized focal point (fx, fy in [0..1]).
 */
export function computeCoverDrawRect(
  sourceWidth: number,
  sourceHeight: number,
  destWidth: number,
  destHeight: number,
  focalX: number = 0.5,
  focalY: number = 0.5,
): { dx: number; dy: number; dw: number; dh: number } {
  if (sourceWidth <= 0 || sourceHeight <= 0 || destWidth <= 0 || destHeight <= 0) {
    return { dx: 0, dy: 0, dw: destWidth, dh: destHeight };
  }

  const sourceRatio = sourceWidth / sourceHeight;
  const destRatio = destWidth / destHeight;

  let dw = destWidth;
  let dh = destHeight;

  if (sourceRatio > destRatio) {
    dh = destHeight;
    dw = dh * sourceRatio;
  } else {
    dw = destWidth;
    dh = dw / sourceRatio;
  }

  const dx = (destWidth - dw) * clamp01(focalX);
  const dy = (destHeight - dh) * clamp01(focalY);

  return { dx, dy, dw, dh };
}

/**
 * Smart responsive frame placement:
 * - On landscape or near-square viewports, fills edge-to-edge (cover).
 * - On portrait mobile viewports, uses contain so embedded text like
 *   "SAVE THE DATE" and "Akhil & Riya" is never cropped off the sides.
 */
export function computeSmartDrawRect(
  sourceWidth: number,
  sourceHeight: number,
  destWidth: number,
  destHeight: number,
): { dx: number; dy: number; dw: number; dh: number; mode: 'cover' | 'contain' } {
  if (sourceWidth <= 0 || sourceHeight <= 0 || destWidth <= 0 || destHeight <= 0) {
    return { dx: 0, dy: 0, dw: destWidth, dh: destHeight, mode: 'contain' };
  }

  const isPortrait = destHeight > destWidth * 1.05;
  if (!isPortrait) {
    return {
      ...computeCoverDrawRect(sourceWidth, sourceHeight, destWidth, destHeight, 0.5, 0.5),
      mode: 'cover',
    };
  }

  const scale = destWidth / sourceWidth;
  const dw = destWidth;
  const dh = sourceHeight * scale;
  const dx = 0;
  const dy = (destHeight - dh) * 0.46;
  return { dx, dy, dw, dh, mode: 'contain' };
}
