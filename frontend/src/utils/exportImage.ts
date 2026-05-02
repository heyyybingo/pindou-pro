import type { PixelData } from '../types'
import { BEAD_PALETTE } from '../data/beadPalette'

interface ExportOptions {
  scale: 1 | 2 | 4
  includeStats: boolean
}

/**
 * 导出拼豆像素图为 PNG
 */
export function exportPixelImage(
  pixels: PixelData[][],
  pixelSize: number,
  options: ExportOptions
): Promise<void> {
  return new Promise((resolve) => {
    const gridWidth = pixels[0]?.length ?? 0
    const gridHeight = pixels.length

    const statsHeight = options.includeStats ? 200 * options.scale : 0
    const canvasWidth = gridWidth * pixelSize * options.scale
    const canvasHeight = gridHeight * pixelSize * options.scale + statsHeight

    const canvas = document.createElement('canvas')
    canvas.width = canvasWidth
    canvas.height = canvasHeight
    const ctx = canvas.getContext('2d')!

    // Background
    ctx.fillStyle = '#f5f5f5'
    ctx.fillRect(0, 0, canvasWidth, canvasHeight)

    // Draw pixels
    for (let y = 0; y < gridHeight; y++) {
      for (let x = 0; x < gridWidth; x++) {
        const pixel = pixels[y][x]
        const px = x * pixelSize * options.scale
        const py = y * pixelSize * options.scale
        const size = pixelSize * options.scale

        ctx.fillStyle = pixel.color
        ctx.beginPath()
        ctx.roundRect(px + 1, py + 1, size - 2, size - 2, size * 0.15)
        ctx.fill()

        // Bead hole
        if (size >= 8) {
          const holeRadius = size * 0.12
          ctx.fillStyle = 'rgba(255,255,255,0.3)'
          ctx.beginPath()
          ctx.arc(px + size / 2, py + size / 2, holeRadius, 0, Math.PI * 2)
          ctx.fill()
        }
      }
    }

    // Draw stats if requested
    if (options.includeStats) {
      const colorMap = new Map<string, number>()
      for (const row of pixels) {
        for (const pixel of row) {
          const key = pixel.color.toUpperCase()
          colorMap.set(key, (colorMap.get(key) ?? 0) + 1)
        }
      }

      const stats: { hex: string; name: string; count: number }[] = []
      for (const [hex, count] of colorMap) {
        const bead = BEAD_PALETTE.find((b) => b.hex.toUpperCase() === hex)
        stats.push({ hex, name: bead?.name ?? hex, count })
      }
      stats.sort((a, b) => b.count - a.count)

      const totalCount = stats.reduce((sum, s) => sum + s.count, 0)
      const startY = gridHeight * pixelSize * options.scale + 20 * options.scale
      const fontSize = 14 * options.scale

      ctx.fillStyle = '#ffffff'
      ctx.fillRect(0, gridHeight * pixelSize * options.scale, canvasWidth, statsHeight)

      ctx.fillStyle = '#333333'
      ctx.font = `bold ${fontSize * 1.2}px "Plus Jakarta Sans", system-ui, sans-serif`
      ctx.fillText(
        `共 ${totalCount.toLocaleString()} 个拼豆 · ${stats.length} 种颜色`,
        20 * options.scale,
        startY
      )

      const cols = Math.min(3, Math.ceil(stats.length / 10))
      const colWidth = (canvasWidth - 40 * options.scale) / cols

      stats.forEach((stat, i) => {
        const col = Math.floor(i / Math.ceil(stats.length / cols))
        const row = i % Math.ceil(stats.length / cols)
        const x = 20 * options.scale + col * colWidth
        const y = startY + 30 * options.scale + row * 22 * options.scale

        ctx.fillStyle = stat.hex
        ctx.beginPath()
        ctx.arc(x + 6 * options.scale, y - 4 * options.scale, 6 * options.scale, 0, Math.PI * 2)
        ctx.fill()

        ctx.fillStyle = '#555555'
        ctx.font = `${fontSize}px "Plus Jakarta Sans", system-ui, sans-serif`
        ctx.fillText(
          `${stat.name} (${stat.hex}) ×${stat.count.toLocaleString()}`,
          x + 20 * options.scale,
          y
        )
      })
    }

    // Download
    canvas.toBlob((blob) => {
      if (blob) {
        const url = URL.createObjectURL(blob)
        const a = document.createElement('a')
        a.href = url
        a.download = `beadcraft_${gridWidth}x${gridHeight}_${options.scale}x.png`
        document.body.appendChild(a)
        a.click()
        document.body.removeChild(a)
        URL.revokeObjectURL(url)
      }
      resolve()
    }, 'image/png')
  })
}
