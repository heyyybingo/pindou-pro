import { useRef, useEffect, useCallback, useState } from 'react'
import type { PixelData } from '../types'
import type { ToolType } from '../stores/editorStore'

interface PixelCanvasProps {
  pixels: PixelData[][]
  pixelSize: number
  zoom: number
  selectedPixel: { x: number; y: number } | null
  brushColor: string
  activeTool: ToolType
  onPixelClick: (x: number, y: number) => void
  onPixelHover: (x: number, y: number) => void
  onHoverLeave: () => void
  onDrawPixels: (points: { x: number; y: number }[], color: string) => void
  onErasePixels: (points: { x: number; y: number }[]) => void
  onFillRect: (x1: number, y1: number, x2: number, y2: number, color: string) => void
  onDrawEnd: () => void
}

function bresenhamLine(x0: number, y0: number, x1: number, y1: number): { x: number; y: number }[] {
  const points: { x: number; y: number }[] = []
  const dx = Math.abs(x1 - x0)
  const dy = Math.abs(y1 - y0)
  const sx = x0 < x1 ? 1 : -1
  const sy = y0 < y1 ? 1 : -1
  let err = dx - dy

  while (true) {
    points.push({ x: x0, y: y0 })
    if (x0 === x1 && y0 === y1) break
    const e2 = 2 * err
    if (e2 > -dy) { err -= dy; x0 += sx }
    if (e2 < dx) { err += dx; y0 += sy }
  }
  return points
}

export function PixelCanvas({
  pixels,
  pixelSize,
  zoom,
  selectedPixel,
  brushColor,
  activeTool,
  onPixelClick,
  onPixelHover,
  onHoverLeave,
  onDrawPixels,
  onErasePixels,
  onFillRect,
  onDrawEnd,
}: PixelCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const [hoveredPixel, setHoveredPixel] = useState<{ x: number; y: number } | null>(null)
  const [pan, setPan] = useState({ x: 0, y: 0 })
  const [isPanning, setIsPanning] = useState(false)
  const [isDrawing, setIsDrawing] = useState(false)
  const [fillStart, setFillStart] = useState<{ x: number; y: number } | null>(null)
  const [fillEnd, setFillEnd] = useState<{ x: number; y: number } | null>(null)
  const lastDrawnPixel = useRef<{ x: number; y: number } | null>(null)
  const panStart = useRef({ x: 0, y: 0, panX: 0, panY: 0 })

  const gridWidth = pixels[0]?.length ?? 0
  const gridHeight = pixels.length
  const canvasWidth = gridWidth * pixelSize
  const canvasHeight = gridHeight * pixelSize

  const draw = useCallback(() => {
    const canvas = canvasRef.current
    if (!canvas || pixels.length === 0) return

    canvas.width = canvasWidth
    canvas.height = canvasHeight
    const ctx = canvas.getContext('2d')!

    ctx.clearRect(0, 0, canvasWidth, canvasHeight)

    for (let y = 0; y < gridHeight; y++) {
      for (let x = 0; x < gridWidth; x++) {
        const pixel = pixels[y][x]
        const cx = x * pixelSize + pixelSize / 2
        const cy = y * pixelSize + pixelSize / 2
        const radius = (pixelSize - 2) / 2

        // Draw bead circle
        ctx.fillStyle = pixel.color
        ctx.beginPath()
        ctx.arc(cx, cy, radius, 0, Math.PI * 2)
        ctx.fill()

        // Draw bead hole (donut effect) for larger sizes
        if (pixelSize >= 10) {
          const holeRadius = radius * 0.25
          ctx.fillStyle = 'rgba(255,255,255,0.35)'
          ctx.beginPath()
          ctx.arc(cx, cy, holeRadius, 0, Math.PI * 2)
          ctx.fill()
        }

        // Subtle top highlight
        if (pixelSize >= 10) {
          const gradient = ctx.createRadialGradient(
            cx - radius * 0.3, cy - radius * 0.3, 0,
            cx, cy, radius
          )
          gradient.addColorStop(0, 'rgba(255,255,255,0.2)')
          gradient.addColorStop(1, 'rgba(255,255,255,0)')
          ctx.fillStyle = gradient
          ctx.beginPath()
          ctx.arc(cx, cy, radius, 0, Math.PI * 2)
          ctx.fill()
        }
      }
    }

    // Draw selection highlight
    if (selectedPixel) {
      const sx = selectedPixel.x * pixelSize + pixelSize / 2
      const sy = selectedPixel.y * pixelSize + pixelSize / 2
      const sr = (pixelSize - 2) / 2 + 2
      ctx.strokeStyle = '#ffffff'
      ctx.lineWidth = 3
      ctx.beginPath()
      ctx.arc(sx, sy, sr, 0, Math.PI * 2)
      ctx.stroke()
      ctx.strokeStyle = '#B4252D'
      ctx.lineWidth = 1.5
      ctx.beginPath()
      ctx.arc(sx, sy, sr, 0, Math.PI * 2)
      ctx.stroke()
    }

    // Draw hover preview
    if (hoveredPixel) {
      const hx = hoveredPixel.x * pixelSize + pixelSize / 2
      const hy = hoveredPixel.y * pixelSize + pixelSize / 2
      const hr = (pixelSize - 2) / 2 + 1
      ctx.strokeStyle = brushColor
      ctx.lineWidth = 1.5
      ctx.setLineDash([4, 4])
      ctx.beginPath()
      ctx.arc(hx, hy, hr, 0, Math.PI * 2)
      ctx.stroke()
      ctx.setLineDash([])
    }

    // Draw fill selection rectangle
    if (fillStart && fillEnd) {
      const minX = Math.min(fillStart.x, fillEnd.x)
      const minY = Math.min(fillStart.y, fillEnd.y)
      const maxX = Math.max(fillStart.x, fillEnd.x)
      const maxY = Math.max(fillStart.y, fillEnd.y)
      const rx = minX * pixelSize
      const ry = minY * pixelSize
      const rw = (maxX - minX + 1) * pixelSize
      const rh = (maxY - minY + 1) * pixelSize

      ctx.fillStyle = 'rgba(180, 37, 45, 0.15)'
      ctx.fillRect(rx, ry, rw, rh)
      ctx.strokeStyle = '#B4252D'
      ctx.lineWidth = 2
      ctx.setLineDash([6, 4])
      ctx.strokeRect(rx, ry, rw, rh)
      ctx.setLineDash([])
    }
  }, [pixels, pixelSize, canvasWidth, canvasHeight, gridWidth, gridHeight, selectedPixel, hoveredPixel, brushColor, fillStart, fillEnd])

  useEffect(() => {
    draw()
  }, [draw])

  const getPixelCoords = useCallback(
    (e: React.MouseEvent) => {
      const canvas = canvasRef.current
      if (!canvas) return null
      const rect = canvas.getBoundingClientRect()
      const scaleX = canvasWidth / rect.width
      const scaleY = canvasHeight / rect.height
      const x = Math.floor((e.clientX - rect.left) * scaleX / pixelSize)
      const y = Math.floor((e.clientY - rect.top) * scaleY / pixelSize)
      if (x >= 0 && x < gridWidth && y >= 0 && y < gridHeight) {
        return { x, y }
      }
      return null
    },
    [canvasWidth, canvasHeight, pixelSize, gridWidth, gridHeight]
  )

  const handleMouseDown = useCallback(
    (e: React.MouseEvent) => {
      if (e.button === 1 || (e.button === 0 && e.altKey)) {
        setIsPanning(true)
        panStart.current = { x: e.clientX, y: e.clientY, panX: pan.x, panY: pan.y }
        return
      }
      const coords = getPixelCoords(e)
      if (!coords) return

      if (activeTool === 'draw' || activeTool === 'erase') {
        setIsDrawing(true)
        lastDrawnPixel.current = coords
        if (activeTool === 'draw') {
          onDrawPixels([coords], brushColor)
        } else {
          onErasePixels([coords])
        }
      } else if (activeTool === 'fill') {
        setFillStart(coords)
        setFillEnd(coords)
      } else {
        onPixelClick(coords.x, coords.y)
      }
    },
    [getPixelCoords, onPixelClick, pan, activeTool, brushColor, onDrawPixels, onErasePixels]
  )

  const handleMouseMove = useCallback(
    (e: React.MouseEvent) => {
      if (isPanning) {
        setPan({
          x: panStart.current.panX + (e.clientX - panStart.current.x),
          y: panStart.current.panY + (e.clientY - panStart.current.y),
        })
        return
      }
      const coords = getPixelCoords(e)
      if (coords) {
        setHoveredPixel(coords)
        onPixelHover(coords.x, coords.y)

        if (fillStart) {
          setFillEnd(coords)
        } else if (isDrawing && lastDrawnPixel.current) {
          const points = bresenhamLine(lastDrawnPixel.current.x, lastDrawnPixel.current.y, coords.x, coords.y)
          if (activeTool === 'draw') {
            onDrawPixels(points, brushColor)
          } else if (activeTool === 'erase') {
            onErasePixels(points)
          }
          lastDrawnPixel.current = coords
        }
      } else {
        setHoveredPixel(null)
        onHoverLeave()
      }
    },
    [isPanning, isDrawing, fillStart, getPixelCoords, onPixelHover, onHoverLeave, activeTool, brushColor, onDrawPixels, onErasePixels]
  )

  const handleMouseUp = useCallback(() => {
    if (fillStart && fillEnd) {
      const minX = Math.min(fillStart.x, fillEnd.x)
      const minY = Math.min(fillStart.y, fillEnd.y)
      const maxX = Math.max(fillStart.x, fillEnd.x)
      const maxY = Math.max(fillStart.y, fillEnd.y)
      onFillRect(minX, minY, maxX, maxY, brushColor)
      setFillStart(null)
      setFillEnd(null)
      onDrawEnd()
    }
    if (isDrawing) {
      setIsDrawing(false)
      lastDrawnPixel.current = null
      onDrawEnd()
    }
    setIsPanning(false)
  }, [isDrawing, fillStart, fillEnd, brushColor, onFillRect, onDrawEnd])

  const handleMouseLeave = useCallback(() => {
    if (fillStart && fillEnd) {
      setFillStart(null)
      setFillEnd(null)
    }
    if (isDrawing) {
      setIsDrawing(false)
      lastDrawnPixel.current = null
      onDrawEnd()
    }
    setHoveredPixel(null)
    setIsPanning(false)
    onHoverLeave()
  }, [isDrawing, onDrawEnd, onHoverLeave])

  if (pixels.length === 0) return null

  return (
    <div
      ref={containerRef}
      className="w-full h-full overflow-hidden cursor-crosshair"
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseLeave}
    >
      <canvas
        ref={canvasRef}
        style={{
          transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`,
          transformOrigin: 'top left',
          imageRendering: 'pixelated',
        }}
      />
    </div>
  )
}
