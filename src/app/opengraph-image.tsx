import { ImageResponse } from 'next/og'
import { readFile } from 'node:fs/promises'
import { join } from 'node:path'

export const alt = 'Vindoe – Software Developer & Beat Producer'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default async function OpengraphImage() {
  const logo = await readFile(join(process.cwd(), 'public', 'vindoe-logo-crop.png'))
  const logoSrc = `data:image/png;base64,${logo.toString('base64')}`

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          background: 'linear-gradient(135deg, #1f2937 0%, #030712 70%)',
          color: 'white',
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={logoSrc} width={330} height={224} alt="" />
        <div style={{ marginTop: 36, fontSize: 64, fontWeight: 700 }}>
          Software Developer & Beat Producer
        </div>
        <div style={{ marginTop: 20, fontSize: 34, color: '#ef4444' }}>
          Karan · vindoe.nl
        </div>
      </div>
    ),
    size,
  )
}
