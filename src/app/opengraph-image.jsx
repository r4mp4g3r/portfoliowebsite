import { ImageResponse } from 'next/og';

// The picture shown when the site is shared on LinkedIn, Slack and similar.
export const alt = 'Pachigulla Ramtej, AI/ML Engineer, Agentic AI';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          padding: 90,
          color: 'white',
          background: 'linear-gradient(135deg, #111827 0%, #0b1a3a 100%)',
        }}
      >
        <div style={{ fontSize: 84 }}>Pachigulla Ramtej</div>
        <div style={{ fontSize: 46, color: '#60a5fa', marginTop: 18 }}>AI/ML Engineer, Agentic AI</div>
        <div style={{ fontSize: 32, color: '#d1d5db', marginTop: 48 }}>
          MSc Computer Science, Linköping University
        </div>
        <div style={{ fontSize: 32, color: '#d1d5db', marginTop: 12 }}>
          Thesis with Ericsson on the safety of on-premises AI agents
        </div>
      </div>
    ),
    size
  );
}
