import type { CSSProperties } from 'react';

interface AtmosphereLayerProps {
  variant?: 'hero' | 'subtle' | 'finale';
  className?: string;
}

const PETAL_PRESETS = [
  { left: '6%', size: 16, delay: '0s', duration: '15s', drift: '48px', hideMobile: false },
  { left: '19%', size: 13, delay: '4.5s', duration: '17s', drift: '-32px', hideMobile: true },
  { left: '34%', size: 18, delay: '2s', duration: '13.5s', drift: '62px', hideMobile: false },
  { left: '52%', size: 14, delay: '6.8s', duration: '16s', drift: '-46px', hideMobile: true },
  { left: '68%', size: 17, delay: '1.2s', duration: '14.5s', drift: '42px', hideMobile: false },
  { left: '83%', size: 15, delay: '5.2s', duration: '18s', drift: '-55px', hideMobile: false },
  { left: '93%', size: 12, delay: '8.5s', duration: '15.5s', drift: '-38px', hideMobile: true },
];

const MOTE_PRESETS = [
  { left: '12%', top: '22%', size: 3, delay: '0s', duration: '6.5s', mx: '14px', my: '-26px', hideMobile: false },
  { left: '24%', top: '68%', size: 2, delay: '1.8s', duration: '7.5s', mx: '-10px', my: '-22px', hideMobile: false },
  { left: '41%', top: '31%', size: 3, delay: '0.9s', duration: '8s', mx: '18px', my: '-30px', hideMobile: true },
  { left: '59%', top: '18%', size: 2, delay: '2.6s', duration: '6.8s', mx: '-14px', my: '-20px', hideMobile: false },
  { left: '76%', top: '54%', size: 3, delay: '1.2s', duration: '7.8s', mx: '12px', my: '-28px', hideMobile: false },
  { left: '88%', top: '28%', size: 2, delay: '3.4s', duration: '7.2s', mx: '-16px', my: '-24px', hideMobile: true },
  { left: '30%', top: '82%', size: 2, delay: '2.2s', duration: '8.2s', mx: '16px', my: '-22px', hideMobile: true },
  { left: '71%', top: '79%', size: 3, delay: '0.5s', duration: '6.4s', mx: '-12px', my: '-26px', hideMobile: false },
];

export function AtmosphereLayer({ variant = 'subtle', className = '' }: AtmosphereLayerProps) {
  const petalSlice = variant === 'subtle' ? PETAL_PRESETS.slice(0, 4) : PETAL_PRESETS;
  const moteSlice = variant === 'subtle' ? MOTE_PRESETS.slice(0, 5) : MOTE_PRESETS;

  return (
    <div
      className={`pointer-events-none overflow-hidden ${className}`}
      aria-hidden="true"
    >
      {/* Floating antique gold particles */}
      {moteSlice.map((m, idx) => (
        <span
          key={`mote-${idx}`}
          className={`animate-mote absolute rounded-full ${m.hideMobile ? 'hidden md:block' : 'block'}`}
          style={
            {
              left: m.left,
              top: m.top,
              width: `${m.size}px`,
              height: `${m.size}px`,
              background: 'radial-gradient(circle, #E8D6A3 0%, rgba(201,164,92,0.2) 70%, transparent 100%)',
              boxShadow: '0 0 8px rgba(232, 214, 163, 0.55)',
              '--mote-delay': m.delay,
              '--mote-duration': m.duration,
              '--mote-x': m.mx,
              '--mote-y': m.my,
            } as CSSProperties
          }
        />
      ))}

      {/* Gently falling crimson velvet rose petals */}
      {petalSlice.map((p, idx) => (
        <span
          key={`petal-${idx}`}
          className={`animate-petal absolute -top-8 ${p.hideMobile ? 'hidden md:block' : 'block'}`}
          style={
            {
              left: p.left,
              width: `${p.size}px`,
              height: `${Math.round(p.size * 1.25)}px`,
              borderRadius: '68% 32% 62% 38% / 64% 48% 52% 36%',
              background:
                'radial-gradient(circle at 32% 30%, #9b2239 0%, #6d1426 55%, #3a0812 100%)',
              boxShadow: '0 4px 12px rgba(20, 6, 9, 0.45)',
              '--petal-delay': p.delay,
              '--petal-duration': p.duration,
              '--petal-drift': p.drift,
            } as CSSProperties
          }
        />
      ))}
    </div>
  );
}
