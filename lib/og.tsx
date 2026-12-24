import { readFile } from 'node:fs/promises'
import { join } from 'node:path'
import { ImageResponse } from 'next/og'
import { PALETTE } from './palette'

export const OG_SIZE = { width: 1200, height: 630 }

/**
 * A shared link-preview card for a page: kicker, title, summary, and the
 * owner's name, on the palette's strong colour.
 * Fonts come from disk so the build never depends on a network fetch.
 */
export async function ogCard({
  kicker,
  title,
  summary,
  name,
}: {
  kicker: string
  title: string
  summary: string
  name: string
}) {
  const [regular, bold] = await Promise.all([
    readFile(join(process.cwd(), 'assets', 'fonts', 'SpaceGrotesk-Medium.ttf')),
    readFile(join(process.cwd(), 'assets', 'fonts', 'SpaceGrotesk-Bold.ttf')),
  ])
  // Cut at a word boundary, never mid-word.
  const short =
    summary.length > 170 ? `${summary.slice(0, 167).replace(/[\s,;:—-]+\S*$/, '')}…` : summary

  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        backgroundColor: PALETTE.band,
        fontFamily: 'Space Grotesk',
        padding: '64px 76px',
        position: 'relative',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
        <div style={{ fontSize: 26, color: PALETTE.bandMuted, letterSpacing: 1 }}>{kicker}</div>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column' }}>
        <div style={{ fontSize: title.length > 48 ? 58 : 68, fontWeight: 700, color: '#ffffff', lineHeight: 1.08, letterSpacing: -1.5 }}>
          {title}
        </div>
        <div style={{ marginTop: 28, fontSize: 28, color: PALETTE.bandBody, lineHeight: 1.45 }}>{short}</div>
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 24 }}>
        <div style={{ color: '#ffffff', fontWeight: 700 }}>{name}</div>
        <div style={{ color: PALETTE.bandMuted }}>mohammedalmsitef.me</div>
      </div>
      <div style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: 8, background: PALETTE.button }} />
    </div>,
    {
      ...OG_SIZE,
      fonts: [
        { name: 'Space Grotesk', data: regular, weight: 500, style: 'normal' },
        { name: 'Space Grotesk', data: bold, weight: 700, style: 'normal' },
      ],
    },
  )
}
