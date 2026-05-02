import type { PixelData, BeadColor } from '../types'

const MAX_IMAGE_SIZE = 2000

/**
 * 加载图片并返回 HTMLImageElement
 */
export function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image()
    img.onload = () => resolve(img)
    img.onerror = reject
    img.src = src
  })
}

/**
 * 自动缩放图片到最大尺寸限制
 */
export function scaleImage(img: HTMLImageElement, maxSize: number = MAX_IMAGE_SIZE): Promise<HTMLImageElement> {
  if (img.width <= maxSize && img.height <= maxSize) {
    return Promise.resolve(img)
  }

  const canvas = document.createElement('canvas')
  const ctx = canvas.getContext('2d')!

  const ratio = Math.min(maxSize / img.width, maxSize / img.height)
  canvas.width = Math.floor(img.width * ratio)
  canvas.height = Math.floor(img.height * ratio)

  ctx.drawImage(img, 0, 0, canvas.width, canvas.height)

  const scaledImg = new Image()
  scaledImg.src = canvas.toDataURL()
  return new Promise((resolve, reject) => {
    scaledImg.onload = () => resolve(scaledImg)
    scaledImg.onerror = reject
  })
}

/**
 * 将图片像素化为拼豆风格
 */
export function pixelateImage(
  img: HTMLImageElement,
  pixelSize: number,
  beadPalette: BeadColor[]
): PixelData[][] {
  const canvas = document.createElement('canvas')
  const ctx = canvas.getContext('2d')!

  canvas.width = img.width
  canvas.height = img.height
  ctx.drawImage(img, 0, 0)

  const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height)
  const pixels = imageData.data

  const gridWidth = Math.ceil(canvas.width / pixelSize)
  const gridHeight = Math.ceil(canvas.height / pixelSize)

  const result: PixelData[][] = []

  for (let gy = 0; gy < gridHeight; gy++) {
    const row: PixelData[] = []
    for (let gx = 0; gx < gridWidth; gx++) {
      const avgColor = getAverageColor(pixels, canvas.width, gx, gy, pixelSize)
      const beadColor = findNearestBeadColor(avgColor.r, avgColor.g, avgColor.b, beadPalette)

      row.push({
        x: gx,
        y: gy,
        color: beadColor.hex,
        originalColor: rgbToHex(avgColor.r, avgColor.g, avgColor.b)
      })
    }
    result.push(row)
  }

  return result
}

/**
 * 计算区域内平均颜色
 */
function getAverageColor(
  pixels: Uint8ClampedArray,
  width: number,
  gridX: number,
  gridY: number,
  pixelSize: number
): { r: number; g: number; b: number } {
  let totalR = 0
  let totalG = 0
  let totalB = 0
  let count = 0

  const startX = gridX * pixelSize
  const startY = gridY * pixelSize
  const endX = Math.min(startX + pixelSize, width)
  const endY = Math.min(startY + pixelSize, pixels.length / 4 / width)

  for (let y = startY; y < endY; y++) {
    for (let x = startX; x < endX; x++) {
      const idx = (y * width + x) * 4
      totalR += pixels[idx]
      totalG += pixels[idx + 1]
      totalB += pixels[idx + 2]
      count++
    }
  }

  return {
    r: Math.round(totalR / count),
    g: Math.round(totalG / count),
    b: Math.round(totalB / count)
  }
}

/**
 * 查找最近的拼豆颜色
 */
export function findNearestBeadColor(
  r: number,
  g: number,
  b: number,
  palette: BeadColor[]
): BeadColor {
  let minDistance = Infinity
  let nearest = palette[0]

  for (const beadColor of palette) {
    const distance = Math.sqrt(
      Math.pow(r - beadColor.r, 2) +
      Math.pow(g - beadColor.g, 2) +
      Math.pow(b - beadColor.b, 2)
    )
    if (distance < minDistance) {
      minDistance = distance
      nearest = beadColor
    }
  }

  return nearest
}

/**
 * RGB 转 HEX
 */
export function rgbToHex(r: number, g: number, b: number): string {
  return '#' + [r, g, b].map(x => x.toString(16).padStart(2, '0')).join('')
}

/**
 * HEX 转 RGB
 */
export function hexToRgb(hex: string): { r: number; g: number; b: number } {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex)
  return result ? {
    r: parseInt(result[1], 16),
    g: parseInt(result[2], 16),
    b: parseInt(result[3], 16)
  } : { r: 0, g: 0, b: 0 }
}