import { ImageResponse } from 'next/og';

export const alt =
  'Fluxient — Continuous Learning & Native On-Device Multimodal AI';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '68px 80px',
          background: 'linear-gradient(160deg, #FFFFFF 0%, #F2F6FA 100%)',
          color: '#0B1B2B',
          position: 'relative',
          fontFamily: 'sans-serif',
        }}
      >
        {/* Subtle Teal Accent Glow */}
        <div
          style={{
            position: 'absolute',
            top: -120,
            right: -100,
            width: 520,
            height: 520,
            borderRadius: '50%',
            background:
              'radial-gradient(circle, rgba(18,181,166,0.16) 0%, rgba(18,181,166,0) 70%)',
          }}
        />

        {/* Top Row: XI Emblem + FLUXIENT Wordmark */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
            <div
              style={{
                width: 52,
                height: 52,
                borderRadius: 13,
                background: '#0B1B2B',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <svg width="32" height="32" viewBox="0 0 64 64">
                <path
                  fill="#12B5A6"
                  d="M17.712 43.2 24.464 31.904 17.808 20.8H22.192L26.96 29.184H27.504L32.24 20.8H36.656L30.0 31.904L36.72 43.2H32.336L27.504 34.624H26.96L22.128 43.2Z"
                />
                <path fill="#12B5A6" d="M40.976 43.2V20.8H44.848V43.2Z" />
              </svg>
            </div>

            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                fontSize: 30,
                fontWeight: 700,
                letterSpacing: '0.18em',
              }}
            >
              <span style={{ color: '#0B1B2B' }}>FLU</span>
              <span style={{ color: '#12B5A6' }}>XI</span>
              <span style={{ color: '#0B1B2B' }}>ENT</span>
            </div>
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              padding: '8px 18px',
              borderRadius: 999,
              background: '#E7F8F6',
              border: '1px solid rgba(18,181,166,0.35)',
              color: '#0C857A',
              fontSize: 16,
              fontWeight: 600,
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
            }}
          >
            Continuous Learning AI
          </div>
        </div>

        {/* Center Headline */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: 20,
            maxWidth: 960,
          }}
        >
          <div
            style={{
              fontSize: 60,
              fontWeight: 700,
              lineHeight: 1.08,
              letterSpacing: '-0.03em',
              color: '#0B1B2B',
            }}
          >
            Intelligence That Learns Continuously and Runs Locally.
          </div>
          <div
            style={{
              fontSize: 25,
              lineHeight: 1.42,
              color: '#4A5563',
              maxWidth: 860,
            }}
          >
            Model-agnostic continual memory for any cloud or local LLM, paired
            with native on-device text, vision, and streaming speech inference.
          </div>
        </div>

        {/* Bottom Telemetry Strip */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            paddingTop: 26,
            borderTop: '1px solid #CBD5E1',
            fontSize: 18,
            color: '#2B3C4E',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 28 }}>
            <span style={{ fontWeight: 600 }}>&lt; 0.55 ms CPU Memory Write</span>
            <span style={{ color: '#94A3B8' }}>•</span>
            <span style={{ fontWeight: 600 }}>0.37 s AI PC First Audio</span>
            <span style={{ color: '#94A3B8' }}>•</span>
            <span style={{ fontWeight: 600 }}>Zero Weight Updates</span>
          </div>
          <span style={{ color: '#0C857A', fontWeight: 600 }}>fluxient.us</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
