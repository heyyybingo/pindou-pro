import { useCallback, useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { Undo2, ChevronRight, Save, Plus } from 'lucide-react'
import { useI18n } from '../i18n'
import { useEditorStore } from '../stores/editorStore'
import { useProjectStore } from '../stores/projectStore'
import { EditorToolbar } from '../components/EditorToolbar'
import { PixelCanvas } from '../components/PixelCanvas'
import { ColorStatsBar } from '../components/ColorStatsBar'
import { scaleImage, pixelateImage } from '../utils/imageProcessing'
import { BEAD_PALETTE } from '../data/beadPalette'
import { exportPixelImage } from '../utils/exportImage'
import type { PixelData, BeadColor } from '../types'

export function Editor() {
  const { projectId, imageId } = useParams<{ projectId: string; imageId: string }>()
  const { t } = useI18n()

  const {
    originalImage,
    originalImageSrc,
    pixels,
    pixelSize,
    selectedPixel,
    brushColor,
    activeTool,
    historyIndex,
    isProcessing,
    zoom,
    isDirty,
    setOriginalImage,
    setPixels,
    setPixelSize,
    setSelectedPixel,
    setBrushColor,
    setActiveTool,
    updatePixel,
    setIsProcessing,
    pushHistory,
    undo,
    reset,
    loadFromProject,
    saveToProject,
    clearAll,
  } = useEditorStore()

  const { currentProject, currentImage, loadProject, loadImage, updatePalette } = useProjectStore()

  const [hoverInfo, setHoverInfo] = useState<{ x: number; y: number; color: string } | null>(null)
  const [showExportMenu, setShowExportMenu] = useState(false)
  const [isLoadingProject, setIsLoadingProject] = useState(false)
  const [activePaletteId, setActivePaletteId] = useState<string>('')

  // Load project context on mount
  useEffect(() => {
    if (projectId && imageId) {
      setIsLoadingProject(true)
      Promise.all([
        loadProject(projectId),
        loadImage(imageId),
        loadFromProject(imageId),
      ]).finally(() => setIsLoadingProject(false))
    }
    return () => {
      clearAll()
    }
  }, [projectId, imageId, loadProject, loadImage, loadFromProject, clearAll])

  // Set active palette when project loads
  useEffect(() => {
    if (currentProject?.palettes?.length && !activePaletteId) {
      setActivePaletteId(currentProject.palettes[0].id)
    }
  }, [currentProject, activePaletteId])

  // Quick create: restore draft from localStorage on mount
  useEffect(() => {
    if (projectId && imageId) return // skip in project mode
    try {
      const saved = localStorage.getItem('beadcraft-quick-draft')
      if (saved) {
        const draft = JSON.parse(saved)
        if (draft.pixels?.length > 0) {
          setPixels(draft.pixels)
          if (draft.pixelSize) setPixelSize(draft.pixelSize)
          if (draft.originalImageSrc) {
            const img = new Image()
            img.onload = () => setOriginalImage(img, draft.originalImageSrc)
            img.src = draft.originalImageSrc
          }
          pushHistory()
        }
      }
    } catch {
      // ignore corrupt draft
    }
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  // Quick create: debounce save to localStorage
  useEffect(() => {
    if (projectId && imageId) return // skip in project mode
    if (pixels.length === 0) return
    const timer = setTimeout(() => {
      try {
        localStorage.setItem('beadcraft-quick-draft', JSON.stringify({
          pixels,
          pixelSize,
          originalImageSrc,
        }))
      } catch {
        // localStorage full or unavailable
      }
    }, 2000)
    return () => clearTimeout(timer)
  }, [pixels, pixelSize, originalImageSrc, projectId, imageId])

  const processImage = useCallback(
    async (img: HTMLImageElement, pixelSz: number) => {
      setIsProcessing(true)
      try {
        const scaled = await scaleImage(img)
        const result: PixelData[][] = pixelateImage(scaled, pixelSz, BEAD_PALETTE)
        setPixels(result)
        pushHistory()
      } finally {
        setIsProcessing(false)
      }
    },
    [setIsProcessing, setPixels, pushHistory]
  )

  const handleImageLoad = useCallback(
    async (img: HTMLImageElement, src: string) => {
      setOriginalImage(img, src)
      await processImage(img, pixelSize)
    },
    [setOriginalImage, processImage, pixelSize]
  )

  const handlePixelSizeChange = useCallback(
    async (size: number) => {
      setPixelSize(size)
      if (originalImage) {
        await processImage(originalImage, size)
      }
    },
    [setPixelSize, originalImage, processImage]
  )

  const handlePixelClick = useCallback(
    (x: number, y: number) => {
      if (selectedPixel?.x === x && selectedPixel?.y === y) {
        setSelectedPixel(x, null)
      } else {
        setSelectedPixel(x, y)
        pushHistory()
        updatePixel(x, y, brushColor)
      }
    },
    [selectedPixel, brushColor, setSelectedPixel, pushHistory, updatePixel]
  )

  const handlePixelHover = useCallback(
    (x: number, y: number) => {
      if (pixels[y]?.[x]) {
        setHoverInfo({ x, y, color: pixels[y][x].color })
      }
    },
    [pixels]
  )

  const handleHoverLeave = useCallback(() => {
    setHoverInfo(null)
  }, [])

  const handleExport = useCallback(
    async (scale: 1 | 2 | 4, includeStats: boolean) => {
      if (pixels.length === 0) return
      setShowExportMenu(false)
      await exportPixelImage(pixels, pixelSize, { scale, includeStats })
    },
    [pixels, pixelSize]
  )

  const handleSave = useCallback(async () => {
    await saveToProject()
  }, [saveToProject])

  const handleNewCanvas = useCallback(() => {
    clearAll()
    setActivePaletteId('')
    try {
      localStorage.removeItem('beadcraft-quick-draft')
    } catch {
      // ignore
    }
  }, [clearAll])

  const handleAddCustomColor = useCallback(
    async (hex: string) => {
      if (!currentProject || !activePaletteId) return
      const palette = currentProject.palettes.find((p) => p.id === activePaletteId)
      if (!palette) return
      const newColor: BeadColor = {
        id: Date.now().toString(36) + Math.random().toString(36).slice(2, 8),
        name: hex,
        hex,
        r: parseInt(hex.slice(1, 3), 16),
        g: parseInt(hex.slice(3, 5), 16),
        b: parseInt(hex.slice(5, 7), 16),
      }
      const updated = { ...palette, colors: [...palette.colors, newColor] }
      await updatePalette(currentProject.id, updated)
    },
    [currentProject, activePaletteId, updatePalette]
  )

  const handleDrawPixels = useCallback(
    (points: { x: number; y: number }[], color: string) => {
      const state = useEditorStore.getState()
      const newPixels = state.pixels.map((row) => row.map((p) => ({ ...p })))
      for (const { x, y } of points) {
        if (newPixels[y]?.[x]) {
          newPixels[y][x].color = color
        }
      }
      setPixels(newPixels)
    },
    [setPixels]
  )

  const handleErasePixels = useCallback(
    (points: { x: number; y: number }[]) => {
      const state = useEditorStore.getState()
      const newPixels = state.pixels.map((row) => row.map((p) => ({ ...p })))
      for (const { x, y } of points) {
        if (newPixels[y]?.[x]) {
          newPixels[y][x].color = newPixels[y][x].originalColor
        }
      }
      setPixels(newPixels)
    },
    [setPixels]
  )

  const handleDrawEnd = useCallback(() => {
    pushHistory()
  }, [pushHistory])

  const handleFillRect = useCallback(
    (x1: number, y1: number, x2: number, y2: number, color: string) => {
      const state = useEditorStore.getState()
      const newPixels = state.pixels.map((row) => row.map((p) => ({ ...p })))
      for (let y = y1; y <= y2; y++) {
        for (let x = x1; x <= x2; x++) {
          if (newPixels[y]?.[x]) {
            newPixels[y][x].color = color
          }
        }
      }
      setPixels(newPixels)
    },
    [setPixels]
  )

  const isProjectMode = Boolean(projectId && imageId)

  return (
    <div className="flex flex-1 overflow-hidden relative">
      {/* Main Canvas Area */}
      <main className="flex-1 flex flex-col overflow-y-auto ml-0">
        {/* Breadcrumb & Actions Bar */}
        {isProjectMode && (
          <div className="w-full px-8 py-4 flex justify-between items-center bg-[#F7F9FC]/80 backdrop-blur-sm z-10 border-b-2 border-[#ECEEF1] shadow-sm">
            <nav className="flex items-center gap-2 text-sm font-semibold text-[#8E706E]" style={{ fontFamily: "'Lexend', sans-serif" }}>
              <Link to="/projects" className="hover:text-[#B4252D] transition-colors no-underline text-[#8E706E]">
                {t('nav.myProjects')}
              </Link>
              <ChevronRight className="w-4 h-4" />
              <Link to={`/project/${projectId}`} className="hover:text-[#B4252D] transition-colors no-underline text-[#8E706E]">
                {currentProject?.name ?? '...'}
              </Link>
              <ChevronRight className="w-4 h-4" />
              <span className="text-[#191C1E]">{currentImage?.name ?? '...'}</span>
            </nav>
            <div className="flex items-center gap-4">
              <button
                onClick={undo}
                disabled={historyIndex <= 0}
                className="w-10 h-10 rounded-full bg-[#E0E3E6] text-[#191C1E] flex items-center justify-center border-b-4 border-[#8E706E] hover:brightness-105 active:border-b-0 active:translate-y-1 transition-all disabled:opacity-30"
              >
                <Undo2 className="w-4 h-4" />
              </button>
              <button
                onClick={handleSave}
                disabled={!isDirty}
                className="px-6 py-2 rounded-xl bg-[#B4252D] text-white font-semibold flex items-center gap-2 border-b-4 border-[#920418] shadow-[inset_0_2px_0_rgba(255,255,255,0.3)] hover:brightness-110 active:border-b-0 active:translate-y-1 transition-all disabled:opacity-40 disabled:cursor-not-allowed"
              >
                <Save className="w-4 h-4" />
                {t('editor.save')}
              </button>
            </div>
          </div>
        )}

        <div className="flex-1 p-6 flex flex-col">
          <div className="flex-1 bg-white rounded-xl border-4 border-[#ECEEF1] shadow-[0_4px_0_0_rgba(0,0,0,0.05)] p-6 flex flex-col mb-6 relative">
            {/* Top bar: title + undo + new canvas (standalone mode) */}
            {!isProjectMode && (
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-bold text-[#191C1E]" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                  {pixels.length > 0 ? t('editor.tools') : 'BeadCraft'}
                </h2>
                <div className="flex items-center gap-2">
                  <button
                    onClick={undo}
                    disabled={historyIndex <= 0}
                    className="w-10 h-10 rounded-full bg-[#E6E8EB] flex items-center justify-center bead-shadow active:translate-y-[2px] active:shadow-none transition-all text-[#5A403F] hover:text-[#FF5C5C] disabled:opacity-30"
                  >
                    <Undo2 className="w-4 h-4" />
                  </button>
                  <button
                    onClick={handleNewCanvas}
                    className="h-10 px-4 rounded-xl bg-[#E6E8EB] border-2 border-[#E0E3E6] flex items-center gap-1.5 text-sm font-semibold text-[#5A403F] hover:text-[#B4252D] hover:bg-[#E0E3E6] transition-colors"
                    style={{ fontFamily: "'Lexend', sans-serif" }}
                  >
                    <Plus className="w-4 h-4" />
                    {t('editor.newCanvas')}
                  </button>
                </div>
              </div>
            )}

            {/* Pegboard Canvas */}
            <div className="flex-1 dot-pattern rounded-lg border-2 border-[#E6E8EB] relative overflow-hidden flex items-center justify-center min-h-[400px]">
              {isProcessing && (
                <div className="absolute inset-0 bg-white/80 flex items-center justify-center z-10">
                  <div className="flex flex-col items-center gap-3">
                    <div className="w-8 h-8 border-[3px] border-[#E0E3E6] border-t-[#FF5C5C] rounded-full animate-spin" />
                    <span className="text-sm text-[#5A403F]">{t('editor.processing')}</span>
                  </div>
                </div>
              )}

              {isLoadingProject && (
                <div className="absolute inset-0 bg-white/80 flex items-center justify-center z-10">
                  <div className="flex flex-col items-center gap-3">
                    <div className="w-8 h-8 border-[3px] border-[#E0E3E6] border-t-[#FF5C5C] rounded-full animate-spin" />
                    <span className="text-sm text-[#5A403F]">{t('editor.loading')}</span>
                  </div>
                </div>
              )}

              {pixels.length > 0 ? (
                <PixelCanvas
                  pixels={pixels}
                  pixelSize={pixelSize}
                  zoom={zoom}
                  selectedPixel={selectedPixel}
                  brushColor={brushColor}
                  activeTool={activeTool}
                  onPixelClick={handlePixelClick}
                  onPixelHover={handlePixelHover}
                  onHoverLeave={handleHoverLeave}
                  onDrawPixels={handleDrawPixels}
                  onErasePixels={handleErasePixels}
                  onFillRect={handleFillRect}
                  onDrawEnd={handleDrawEnd}
                />
              ) : (
                !isProcessing && !isLoadingProject && (
                  <div className="text-center text-[#8E706E]">
                    <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-[#E6E8EB] flex items-center justify-center">
                      <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                    </div>
                    <p className="text-sm font-medium mb-1">{t('editor.emptyState')}</p>
                    <p className="text-xs">{t('editor.emptyFormats')}</p>
                  </div>
                )
              )}
            </div>
          </div>

          {/* Color Statistics Bar */}
          <ColorStatsBar pixels={pixels} />

          {/* Export menu */}
          {showExportMenu && (
            <div className="fixed bottom-24 right-96 bg-white border-4 border-[#ECEEF1] rounded-xl shadow-lg p-4 z-30 min-w-[200px]"
              onClick={(e) => e.stopPropagation()}
            >
              <p className="text-sm font-bold text-[#191C1E] mb-3">{t('editor.export')}</p>
              <div className="space-y-1">
                {([1, 2, 4] as const).map((scale) => (
                  <button
                    key={scale}
                    onClick={() => handleExport(scale, false)}
                    className="w-full text-left text-sm px-3 py-2 rounded-lg hover:bg-[#F7F9FC] transition-colors text-[#191C1E]"
                  >
                    {scale}x {t('editor.exportScale')}
                  </button>
                ))}
                <hr className="my-2 border-[#ECEEF1]" />
                <button
                  onClick={() => handleExport(2, true)}
                  className="w-full text-left text-sm px-3 py-2 rounded-lg hover:bg-[#F7F9FC] transition-colors text-[#191C1E]"
                >
                  2x + {t('editor.exportWithStats')}
                </button>
              </div>
            </div>
          )}
        </div>
      </main>

      {/* Right Sidebar (Tools) */}
      <EditorToolbar
        pixelSize={pixelSize}
        brushColor={brushColor}
        hasPixels={pixels.length > 0}
        canUndo={historyIndex > 0}
        isProcessing={isProcessing}
        activeTool={activeTool}
        palettes={currentProject?.palettes}
        activePaletteId={activePaletteId}
        cursorInfo={hoverInfo}
        onImageLoad={handleImageLoad}
        onPixelSizeChange={handlePixelSizeChange}
        onBrushColorChange={setBrushColor}
        onToolChange={setActiveTool}
        onPaletteChange={setActivePaletteId}
        onAddCustomColor={handleAddCustomColor}
        onReset={reset}
        onUndo={undo}
        onExport={() => setShowExportMenu(!showExportMenu)}
      />
    </div>
  )
}
