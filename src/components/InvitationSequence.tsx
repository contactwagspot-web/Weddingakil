import { useCallback, useEffect, useRef, useState } from 'react';
import { TOTAL_INVITATION_FRAMES } from '../data/weddingConfig';
import {
  buildPreloadOrder,
  clamp01,
  computeSmartDrawRect,
  findNearestLoadedFrame,
  getFrameUrl,
  progressToFrameIndex,
} from '../utils/scrollMath';

const CONCURRENT_LOADS = 8;

/**
 * Pure, distraction-free full-screen scroll-driven animation sequence.
 * Renders the 240 lossless 1280x720 WebP frames with maximum visual clarity,
 * zero overlay text, zero buttons, and zero dimming vignettes.
 */
export function InvitationSequence() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const framesRef = useRef<(HTMLImageElement | null)[]>(
    Array.from({ length: TOTAL_INVITATION_FRAMES }, () => null),
  );
  const loadedFlagsRef = useRef<boolean[]>(
    Array.from({ length: TOTAL_INVITATION_FRAMES }, () => false),
  );
  const targetProgressRef = useRef(0);
  const smoothProgressRef = useRef(0);
  const lastRenderedFrameRef = useRef(-1);
  const rafRef = useRef<number | null>(null);
  const [firstFrameReady, setFirstFrameReady] = useState(false);

  const drawFrame = useCallback((desiredIndex: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) return;

    const resolvedIdx = findNearestLoadedFrame(desiredIndex, loadedFlagsRef.current);
    if (resolvedIdx < 0) return;

    const img = framesRef.current[resolvedIdx];
    if (!img || !img.complete || img.naturalWidth === 0) return;

    const width = canvas.clientWidth;
    const height = canvas.clientHeight;
    if (width === 0 || height === 0) return;

    // Allow up to 3x DPR for maximum crispness on Retina and flagship mobile displays
    const dpr = Math.min(window.devicePixelRatio || 1, 3);
    const targetW = Math.round(width * dpr);
    const targetH = Math.round(height * dpr);

    if (canvas.width !== targetW || canvas.height !== targetH) {
      canvas.width = targetW;
      canvas.height = targetH;
    }

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';

    const { dx, dy, dw, dh, mode } = computeSmartDrawRect(
      img.naturalWidth,
      img.naturalHeight,
      width,
      height,
    );

    if (mode === 'contain') {
      // Seamless full-bleed ambient velvet blur strictly behind the crisp uncropped card
      ctx.save();
      ctx.fillStyle = '#140609';
      ctx.fillRect(0, 0, width, height);
      const scaleCover = Math.max(width / img.naturalWidth, height / img.naturalHeight) * 1.08;
      const bw = img.naturalWidth * scaleCover;
      const bh = img.naturalHeight * scaleCover;
      const bx = (width - bw) * 0.5;
      const by = (height - bh) * 0.5;
      try {
        ctx.filter = 'blur(26px) brightness(0.45) saturate(1.15)';
        ctx.drawImage(img, bx, by, bw, bh);
      } catch {
        // Fallback if canvas filter is unavailable
        ctx.globalAlpha = 0.25;
        ctx.drawImage(img, bx, by, bw, bh);
      }
      ctx.restore();

      // Razor-sharp uncropped foreground frame with zero borders or dimming
      ctx.filter = 'none';
      ctx.drawImage(img, dx, dy, dw, dh);
    } else {
      // Pure full-screen edge-to-edge clarity on landscape / desktop
      ctx.filter = 'none';
      ctx.fillStyle = '#140609';
      ctx.fillRect(0, 0, width, height);
      ctx.drawImage(img, dx, dy, dw, dh);
    }

    lastRenderedFrameRef.current = resolvedIdx;
    canvas.dataset.frame = String(resolvedIdx);
    canvas.dataset.progress = smoothProgressRef.current.toFixed(3);
  }, []);

  // Prioritized progressive preload (0, 239, keyframes, then infill)
  useEffect(() => {
    let cancelled = false;
    const order = buildPreloadOrder(TOTAL_INVITATION_FRAMES);
    let cursor = 0;

    const loadNext = () => {
      if (cancelled || cursor >= order.length) return;
      const frameIndex = order[cursor++];
      const img = new Image();
      img.decoding = 'async';
      img.src = getFrameUrl(frameIndex, TOTAL_INVITATION_FRAMES);

      const handleFinish = (success: boolean) => {
        if (cancelled) return;
        if (success) {
          framesRef.current[frameIndex] = img;
          loadedFlagsRef.current[frameIndex] = true;
          if (frameIndex === 0) {
            setFirstFrameReady(true);
            drawFrame(0);
          } else {
            const currentDesired = progressToFrameIndex(
              smoothProgressRef.current,
              TOTAL_INVITATION_FRAMES,
            );
            if (Math.abs(frameIndex - currentDesired) <= 3) {
              drawFrame(currentDesired);
            }
          }
        }
        loadNext();
      };

      img.onload = () => handleFinish(true);
      img.onerror = () => handleFinish(false);
    };

    for (let i = 0; i < CONCURRENT_LOADS; i++) {
      loadNext();
    }

    return () => {
      cancelled = true;
    };
  }, [drawFrame]);

  // Smooth bidirectional scroll scrubbing (forward & reverse)
  useEffect(() => {
    const updateTargetFromScroll = () => {
      const section = sectionRef.current;
      if (!section) return;
      const rect = section.getBoundingClientRect();
      const scrollableDistance = Math.max(1, section.offsetHeight - window.innerHeight);
      const rawProgress = -rect.top / scrollableDistance;
      targetProgressRef.current = clamp01(rawProgress);
    };

    const tick = () => {
      const target = targetProgressRef.current;
      const current = smoothProgressRef.current;
      const delta = target - current;

      if (Math.abs(delta) > 0.0003) {
        smoothProgressRef.current = current + delta * 0.28;
      } else {
        smoothProgressRef.current = target;
      }

      const desiredFrame = progressToFrameIndex(
        smoothProgressRef.current,
        TOTAL_INVITATION_FRAMES,
      );

      if (desiredFrame !== lastRenderedFrameRef.current) {
        drawFrame(desiredFrame);
      }

      rafRef.current = window.requestAnimationFrame(tick);
    };

    const onResize = () => {
      lastRenderedFrameRef.current = -1;
      const desired = progressToFrameIndex(smoothProgressRef.current, TOTAL_INVITATION_FRAMES);
      drawFrame(desired);
    };

    updateTargetFromScroll();
    window.addEventListener('scroll', updateTargetFromScroll, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });
    rafRef.current = window.requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('scroll', updateTargetFromScroll);
      window.removeEventListener('resize', onResize);
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
      }
    };
  }, [drawFrame]);

  return (
    <section
      id="invitation"
      ref={sectionRef}
      aria-label="Full-screen opening wedding invitation animation"
      className="relative h-[320vh] bg-[#140609]"
    >
      <div className="sticky top-0 h-[100svh] w-full overflow-hidden bg-[#140609]">
        <canvas
          ref={canvasRef}
          data-testid="invitation-canvas"
          data-frame="0"
          data-progress="0.000"
          aria-label="Full-screen scroll-controlled burgundy velvet wedding invitation opening sequence"
          className="block h-full w-full"
        />

        {!firstFrameReady && (
          <img
            src="/frames/frame_000.webp"
            alt="Closed burgundy velvet wedding invitation"
            referrerPolicy="no-referrer"
            className="absolute inset-0 h-full w-full object-contain md:object-cover object-center"
          />
        )}
      </div>
    </section>
  );
}
