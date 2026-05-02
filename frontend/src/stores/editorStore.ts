import { create } from 'zustand'
import type { PixelData } from '../types'
import * as imageDB from '../db/images'

export type ToolType = 'draw' | 'fill' | 'erase'

interface EditorState {
  // Project context
  currentProjectId: string | null
  currentImageId: string | null

  // Image state
  originalImageSrc: string | null
  originalImage: HTMLImageElement | null

  // Pixel data
  pixels: PixelData[][]
  pixelSize: number

  // Edit state
  selectedPixel: { x: number; y: number } | null
  brushColor: string
  activeTool: ToolType
  history: PixelData[][][]
  historyIndex: number

  // UI state
  isProcessing: boolean
  zoom: number
  isDirty: boolean

  // Actions
  setOriginalImage: (img: HTMLImageElement, src: string) => void
  setPixels: (pixels: PixelData[][]) => void
  setPixelSize: (size: number) => void
  setSelectedPixel: (x: number, y: number | null) => void
  setBrushColor: (color: string) => void
  setActiveTool: (tool: ToolType) => void
  updatePixel: (x: number, y: number, color: string) => void
  setZoom: (zoom: number) => void
  setIsProcessing: (processing: boolean) => void
  pushHistory: () => void
  undo: () => void
  reset: () => void
  clearAll: () => void

  // Project mode actions
  loadFromProject: (imageId: string) => Promise<void>
  saveToProject: () => Promise<void>
  setProjectContext: (projectId: string, imageId: string) => void
}

let saveTimer: ReturnType<typeof setTimeout> | null = null

function debounceSave(fn: () => void, delay: number = 1000) {
  if (saveTimer) clearTimeout(saveTimer)
  saveTimer = setTimeout(fn, delay)
}

export const useEditorStore = create<EditorState>((set, get) => ({
  currentProjectId: null,
  currentImageId: null,
  originalImageSrc: null,
  originalImage: null,
  pixels: [],
  pixelSize: 10,
  selectedPixel: null,
  brushColor: '#FF0000',
  activeTool: 'draw',
  history: [],
  historyIndex: -1,
  isProcessing: false,
  zoom: 1,
  isDirty: false,

  setOriginalImage: (img, src) => set({ originalImage: img, originalImageSrc: src }),

  setPixels: (pixels) => {
    set({ pixels, isDirty: true })
    const state = get()
    if (state.currentImageId) {
      debounceSave(() => get().saveToProject())
    }
  },

  setPixelSize: (size) => set({ pixelSize: Math.max(5, Math.min(30, size)) }),

  setSelectedPixel: (x, y) => set({ selectedPixel: y === null ? null : { x, y } }),

  setBrushColor: (color) => set({ brushColor: color }),

  setActiveTool: (tool) => set({ activeTool: tool }),

  updatePixel: (x, y, color) => {
    const state = get()
    const newPixels = state.pixels.map((row) => row.map((p) => ({ ...p })))
    if (newPixels[y] && newPixels[y][x]) {
      newPixels[y][x].color = color
      set({ pixels: newPixels, isDirty: true })
      if (state.currentImageId) {
        debounceSave(() => get().saveToProject())
      }
    }
  },

  setZoom: (zoom) => set({ zoom: Math.max(0.25, Math.min(4, zoom)) }),

  setIsProcessing: (processing) => set({ isProcessing: processing }),

  pushHistory: () => {
    const state = get()
    const snapshot = state.pixels.map((row) => row.map((p) => ({ ...p })))
    const newHistory = state.history.slice(0, state.historyIndex + 1)
    newHistory.push(snapshot)
    set({ history: newHistory, historyIndex: newHistory.length - 1 })
  },

  undo: () => {
    const state = get()
    if (state.historyIndex > 0) {
      const prev = state.history[state.historyIndex - 1]
      set({ pixels: prev, historyIndex: state.historyIndex - 1, isDirty: true })
      if (state.currentImageId) {
        debounceSave(() => get().saveToProject())
      }
    }
  },

  reset: () => {
    const state = get()
    if (state.history.length > 0 && state.historyIndex > 0) {
      const original = state.history[0]
      set({ pixels: original, historyIndex: 0, selectedPixel: null, isDirty: true })
      if (state.currentImageId) {
        debounceSave(() => get().saveToProject())
      }
    }
  },

  clearAll: () =>
    set({
      currentProjectId: null,
      currentImageId: null,
      originalImageSrc: null,
      originalImage: null,
      pixels: [],
      pixelSize: 10,
      selectedPixel: null,
      brushColor: '#FF0000',
      activeTool: 'draw',
      history: [],
      historyIndex: -1,
      isProcessing: false,
      zoom: 1,
      isDirty: false,
    }),

  setProjectContext: (projectId, imageId) => {
    set({ currentProjectId: projectId, currentImageId: imageId })
  },

  loadFromProject: async (imageId: string) => {
    set({ isProcessing: true })
    try {
      const image = await imageDB.getImage(imageId)
      if (!image) {
        set({ isProcessing: false })
        return
      }

      const img = new Image()
      await new Promise<void>((resolve, reject) => {
        img.onload = () => resolve()
        img.onerror = reject
        img.src = image.originalSrc
      })

      set({
        originalImage: img,
        originalImageSrc: image.originalSrc,
        pixels: image.pixels,
        pixelSize: image.pixelSize,
        currentImageId: imageId,
        currentProjectId: image.projectId,
        history: [image.pixels.map((row) => row.map((p) => ({ ...p })))],
        historyIndex: 0,
        selectedPixel: null,
        isProcessing: false,
        isDirty: false,
        zoom: 1,
      })
    } catch {
      set({ isProcessing: false })
    }
  },

  saveToProject: async () => {
    const state = get()
    if (!state.currentImageId) return

    try {
      const image = await imageDB.getImage(state.currentImageId)
      if (!image) return

      await imageDB.updateImage({
        ...image,
        pixels: state.pixels,
        pixelSize: state.pixelSize,
      })
      set({ isDirty: false })
    } catch {
      // Save failed silently
    }
  },
}))
