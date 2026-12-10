import { ImageResponse } from 'next/og'

export const alt = 'His E.D.G.E. — a New Jersey 501(c)(3) nonprofit. Educate · Guide · Empower.'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '72px 80px',
          background: '#ffffff',
          color: '#0f172a',
          fontFamily: 'Georgia, serif',
        }}
      >
        <div style={{ display: 'flex', fontSize: 28, letterSpacing: 6, color: '#64748b' }}>
          EDUCATE · GUIDE · EMPOWER
        </div>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ display: 'flex', fontSize: 104, fontWeight: 700, letterSpacing: -2 }}>
            His E.D.G.E.
          </div>
          <div style={{ display: 'flex', marginTop: 20, fontSize: 40, color: '#334155', lineHeight: 1.3 }}>
            Testicular cancer awareness and health education for young men and their families.
          </div>
        </div>
        <div style={{ display: 'flex', fontSize: 26, color: '#64748b' }}>
          A New Jersey 501(c)(3) nonprofit · hisedge.org
        </div>
      </div>
    ),
    size,
  )
}
