export interface PixelData {
  x: number
  y: number
  color: string
  originalColor: string
}

export interface BeadColor {
  id: string
  name: string
  hex: string
  r: number
  g: number
  b: number
}

export interface Palette {
  id: string
  name: string
  colors: BeadColor[]
}

export interface Project {
  id: string
  name: string
  defaultPixelSize: number
  palettes: Palette[]
  createdAt: number
  updatedAt: number
}

export interface ProjectImage {
  id: string
  projectId: string
  name: string
  description: string
  originalSrc: string
  pixelSize: number
  pixels: PixelData[][]
  createdAt: number
  updatedAt: number
}
