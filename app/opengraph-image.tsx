import { ImageResponse } from 'next/og';
import portfolio from '@/data/portfolio-default.json';

const { firstName, lastName, title } = portfolio.profile;

export const alt = `${firstName} ${lastName} — ${title}`;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function Image() {
  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        padding: 90,
        background: '#f8f8f8',
        borderLeft: '24px solid #0d7651',
      }}
    >
      <div style={{ fontSize: 120, color: '#121212', letterSpacing: -4 }}>
        {`${firstName} ${lastName}`}
      </div>
      <div style={{ fontSize: 48, color: '#0d7651', marginTop: 20 }}>{title}</div>
    </div>,
    size,
  );
}
