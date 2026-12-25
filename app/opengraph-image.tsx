import { ImageResponse } from 'next/og';

export const alt = 'Fluxient — Continuous Learning & Native On-Device Multimodal AI';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

const NAVY = '#0B1B2B';
const TEAL = '#12B5A6';
const TEAL_STRONG = '#0C857A';

/** Official wordmark paths (same geometry as FluxientWordmark.tsx). */
function Wordmark({ height }: { height: number }) {
  const width = Math.round((565 / 73) * height);
  return (
    <svg width={width} height={height} viewBox="76 69 565 73">
      <path fill={NAVY} d="M76.9 140.0V70.0H120.5V80.9H89.0V99.4H118.0V110.4H89.0V140.0Z" />
      <path fill={NAVY} d="M148.4 140.0V70.0H160.5V129.1H193.3V140.0Z" />
      <path
        fill={NAVY}
        d="M247.3 141.4Q238.9 141.4 232.85 138.35Q226.8 135.3 223.55 129.5Q220.3 123.7 220.3 115.7V70.0H232.3V116.0Q232.3 123.0 236.2 126.8Q240.1 130.6 247.3 130.6Q254.6 130.6 258.45 126.8Q262.3 123.0 262.3 116.0V70.0H274.3V115.7Q274.3 123.7 271.1 129.5Q267.9 135.3 261.8 138.35Q255.7 141.4 247.3 141.4Z"
      />
      <path
        fill={TEAL}
        d="M301.3 140.0 322.4 104.7 301.6 70.0H315.3L330.2 96.2H331.9L346.7 70.0H360.5L339.7 104.7L360.7 140.0H347.0L331.9 113.2H330.2L315.1 140.0Z"
      />
      <path fill={TEAL} d="M388.0 140.0V70.0H400.1V140.0Z" />
      <path
        fill={NAVY}
        d="M431.9 140.0V70.0H476.5V80.9H444.0V99.3H473.7V110.2H444.0V129.1H477.0V140.0Z"
      />
      <path
        fill={NAVY}
        d="M505.5 140.0V70.0H528.5L545.0 131.9H546.6V70.0H558.5V140.0H535.6L519.1 78.1H517.4V140.0Z"
      />
      <path fill={NAVY} d="M606.8 140.0V80.9H585.9V70.0H639.7V80.9H618.8V140.0Z" />
    </svg>
  );
}

export default function OpenGraphImage() {
  const metrics = [
    { value: '< 0.55 ms', label: 'CPU memory write' },
    { value: '0.37 s', label: 'AI PC first audio' },
    { value: '0', label: 'Weight updates' },
  ];

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          background: '#FFFFFF',
          color: NAVY,
          fontFamily: 'sans-serif',
          position: 'relative',
        }}
      >
        {/* Grid texture */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            backgroundImage:
              'linear-gradient(to right, rgba(11,27,43,0.045) 1px, transparent 1px), linear-gradient(to bottom, rgba(11,27,43,0.045) 1px, transparent 1px)',
            backgroundSize: '40px 40px',
          }}
        />
        <div
          style={{
            position: 'absolute',
            top: -220,
            right: -160,
            width: 640,
            height: 640,
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(18,181,166,0.20) 0%, rgba(18,181,166,0) 68%)',
          }}
        />

        {/* Left accent rail */}
        <div style={{ width: 14, height: '100%', background: NAVY, display: 'flex' }}>
          <div style={{ width: 14, height: 180, background: TEAL, marginTop: 72 }} />
        </div>

        <div
          style={{
            flex: 1,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            padding: '64px 76px 60px 70px',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <Wordmark height={34} />
            <div
              style={{
                display: 'flex',
                fontSize: 17,
                fontWeight: 600,
                letterSpacing: '0.14em',
                textTransform: 'uppercase',
                color: TEAL_STRONG,
              }}
            >
              Continuous Learning AI
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                fontSize: 66,
                fontWeight: 700,
                lineHeight: 1.06,
                letterSpacing: '-0.035em',
              }}
            >
              <span>Intelligence that learns</span>
              <div style={{ display: 'flex' }}>
                <span>continuously and runs&nbsp;</span>
                <span style={{ color: TEAL_STRONG }}>locally.</span>
              </div>
            </div>
            <div style={{ display: 'flex', fontSize: 26, lineHeight: 1.4, color: '#4A5563', maxWidth: 880 }}>
              Model-agnostic continual memory for any cloud or local LLM, with native on-device
              text, vision, and speech inference.
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', gap: 48 }}>
              {metrics.map((m) => (
                <div key={m.label} style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                  <div style={{ display: 'flex', fontSize: 30, fontWeight: 700, letterSpacing: '-0.02em' }}>
                    {m.value}
                  </div>
                  <div style={{ display: 'flex', fontSize: 17, color: '#5C6C7D' }}>{m.label}</div>
                </div>
              ))}
            </div>
            <div style={{ display: 'flex', fontSize: 20, fontWeight: 600, color: TEAL_STRONG }}>
              fluxient.us
            </div>
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
