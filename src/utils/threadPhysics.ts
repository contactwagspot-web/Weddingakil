import { clamp01 } from './scrollMath';

export interface CardTransformState {
  envelopeSlideY: number;
  cardLiftY: number;
  cardScale: number;
  coverRotateY: number;
  ribbonScaleX: number;
  ribbonOpacity: number;
  sealOpacity: number;
  sealScale: number;
  innerContentOpacity: number;
  innerContentTranslateY: number;
  sparkBurstActive: boolean;
}

/**
 * Normalizes a pointer drag displacement in pixels into pull progress [0..1],
 * with a gentle ease-out feel near the limit so pulling feels tactile.
 */
export function dragDistanceToProgress(
  dragDeltaPx: number,
  maxPullPx: number = 150,
): number {
  if (maxPullPx <= 0) return 0;
  return clamp01(dragDeltaPx / maxPullPx);
}

/**
 * Decides whether a released pull should snap open or spring back closed.
 */
export function shouldLockOpenOnRelease(progress: number, threshold: number = 0.42): boolean {
  return clamp01(progress) >= threshold;
}

/**
 * Computes all synchronized 3D animation parameters for the interactive
 * pull-thread luxury wedding invitation card from normalized pull progress [0..1].
 *
 * Timeline:
 *  0.00 - 0.30 : Ribbon parts & wax seal releases while card begins emerging
 *  0.20 - 0.65 : Velvet card rises from pocket and scales forward in 3D space
 *  0.42 - 0.92 : Heavy embossed front cover swings open leftwards (0 -> -168deg)
 *  0.66 - 1.00 : Engraved inner wedding details reveal smoothly with shimmer
 */
export function computePullCardTransforms(rawProgress: number): CardTransformState {
  const p = clamp01(rawProgress);

  const ribbonPhase = clamp01(p / 0.35);
  const liftPhase = clamp01((p - 0.12) / 0.52);
  const flipPhase = clamp01((p - 0.38) / 0.52);
  const detailPhase = clamp01((p - 0.64) / 0.34);

  // Smooth cubic easing out for physical elegance
  const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);

  const easedLift = easeOut(liftPhase);
  const easedFlip = easeOut(flipPhase);
  const easedDetail = easeOut(detailPhase);

  return {
    envelopeSlideY: easedLift * 28,
    cardLiftY: (1 - easedLift) * 26 - easedLift * 6,
    cardScale: 0.93 + easedLift * 0.07,
    coverRotateY: easedFlip === 0 ? 0 : -easedFlip * 168,
    ribbonScaleX: 1 - ribbonPhase * 0.85,
    ribbonOpacity: 1 - ribbonPhase,
    sealOpacity: Math.max(0, 1 - ribbonPhase * 1.15),
    sealScale: 1 + ribbonPhase * 0.18,
    innerContentOpacity: easedDetail,
    innerContentTranslateY: (1 - easedDetail) * 16,
    sparkBurstActive: p >= 0.78,
  };
}
