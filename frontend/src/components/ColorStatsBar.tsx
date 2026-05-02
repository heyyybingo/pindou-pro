import { useMemo } from 'react'
import type { PixelData } from '../types'
import { BEAD_PALETTE } from '../data/beadPalette'
import { useI18n } from '../i18n'

interface ColorStatsBarProps {
  pixels: PixelData[][]
}

export function ColorStatsBar({ pixels }: ColorStatsBarProps) {
  const { t } = useI18n()
  const stats = useMemo(() => {
    const colorMap = new Map<string, number>()
    for (const row of pixels) {
      for (const pixel of row) {
        const key = pixel.color.toUpperCase()
        colorMap.set(key, (colorMap.get(key) ?? 0) + 1)
      }
    }

    const result: { hex: string; name: string; count: number }[] = []
    for (const [hex, count] of colorMap) {
      const bead = BEAD_PALETTE.find((b) => b.hex.toUpperCase() === hex)
      result.push({ hex, name: bead?.name ?? hex, count })
    }

    result.sort((a, b) => b.count - a.count)
    return result
  }, [pixels])

  if (pixels.length === 0) return null

  return (
    <div className="bg-white rounded-xl border-4 border-[#ECEEF1] shadow-[0_4px_0_0_rgba(0,0,0,0.05)] p-4">
      <h3 className="text-xs font-semibold text-[#5A403F] mb-3 uppercase tracking-wider" style={{ fontFamily: "'Lexend', sans-serif" }}>
        {t('editor.colorStats')}
      </h3>
      <div className="flex gap-3 overflow-x-auto pb-1">
        {stats.map((stat) => (
          <div
            key={stat.hex}
            className="flex items-center gap-2 bg-[#ECEEF1] px-3 py-1.5 rounded-lg border-2 border-[#E0E3E6] shrink-0"
          >
            <div
              className="w-4 h-4 rounded-full inner-glow shadow-sm border border-black/10"
              style={{ backgroundColor: stat.hex }}
            />
            <span className="text-xs font-medium text-[#191C1E]" style={{ fontFamily: "'Lexend', sans-serif" }}>
              {stat.name}: {stat.count}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}
