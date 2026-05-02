import { useRef, useState } from 'react'
import { Edit3, PaintBucket, Eraser, CloudUpload, Plus } from 'lucide-react'
import { searchBeadColors } from '../data/beadPalette'
import { useI18n } from '../i18n'
import { PaletteDropdown } from './PaletteDropdown'
import { ColorPickerPopover } from './ColorPickerPopover'
import type { BeadColor, Palette } from '../types'
import type { ToolType } from '../stores/editorStore'

interface EditorToolbarProps {
  pixelSize: number
  brushColor: string
  hasPixels: boolean
  canUndo: boolean
  isProcessing: boolean
  activeTool: ToolType
  paletteColors?: BeadColor[]
  palettes?: Palette[]
  activePaletteId?: string
  cursorInfo?: { x: number; y: number; color: string } | null
  onImageLoad: (img: HTMLImageElement, src: string) => void
  onPixelSizeChange: (size: number) => void
  onBrushColorChange: (color: string) => void
  onToolChange: (tool: ToolType) => void
  onPaletteChange?: (paletteId: string) => void
  onAddCustomColor?: (hex: string) => void
  onReset: () => void
  onUndo: () => void
  onExport: () => void
}

export function EditorToolbar({
  pixelSize,
  brushColor,
  isProcessing,
  activeTool,
  paletteColors,
  palettes,
  activePaletteId,
  cursorInfo,
  onImageLoad,
  onPixelSizeChange,
  onBrushColorChange,
  onToolChange,
  onPaletteChange,
  onAddCustomColor,
}: EditorToolbarProps) {
  const { t } = useI18n()
  const [error, setError] = useState<string | null>(null)
  const [showColorPicker, setShowColorPicker] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)

  const activePalette = palettes?.find((p) => p.id === activePaletteId) ?? palettes?.[0]
  const filteredColors = activePalette && activePalette.colors.length > 0
    ? activePalette.colors
    : paletteColors && paletteColors.length > 0
      ? paletteColors
      : searchBeadColors('')

  const processFile = (file: File) => {
    setError(null)
    if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) {
      setError(t('error.uploadFormat'))
      return
    }
    if (file.size > 10 * 1024 * 1024) {
      setError(t('error.uploadSize'))
      return
    }
    const reader = new FileReader()
    reader.onload = (e) => {
      const src = e.target?.result as string
      const img = new Image()
      img.onload = () => onImageLoad(img, src)
      img.onerror = () => setError(t('error.uploadFailed'))
      img.src = src
    }
    reader.readAsDataURL(file)
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    const file = e.dataTransfer.files[0]
    if (file) processFile(file)
  }

  return (
    <aside className="w-80 shrink-0 bg-white border-l-4 border-[#ECEEF1] shadow-[-4px_0_0_0_rgba(0,0,0,0.02)] flex flex-col p-6 overflow-y-auto">
      {/* Cursor Info */}
      <div className="mb-6 bg-[#E6E8EB] rounded-xl p-4 border-2 border-[#E0E3E6] flex items-center gap-4">
        <div
          className="w-10 h-10 rounded-full inner-glow shadow-sm border-2 border-white"
          style={{ backgroundColor: cursorInfo?.color ?? '#E0E3E6' }}
        />
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-[#5A403F]" style={{ fontFamily: "'Lexend', sans-serif" }}>
              {t('editor.cursorPosition')}
            </span>
            <span className="text-xs text-[#191C1E] font-mono">
              {cursorInfo ? `(${cursorInfo.x}, ${cursorInfo.y})` : t('editor.noSelection')}
            </span>
          </div>
          <div className="flex items-center justify-between mt-1">
            <span className="text-xs font-semibold text-[#5A403F]" style={{ fontFamily: "'Lexend', sans-serif" }}>
              {t('editor.cursorColor')}
            </span>
            <span className="text-xs text-[#191C1E] font-mono">
              {cursorInfo?.color?.toUpperCase() ?? t('editor.noSelection')}
            </span>
          </div>
        </div>
      </div>

      {/* Tools Section */}
      <div className="mb-8">
        <h3 className="text-xs font-semibold text-[#5A403F] mb-3 uppercase tracking-wider" style={{ fontFamily: "'Lexend', sans-serif" }}>
          {t('editor.tools')}
        </h3>
        <div className="flex gap-2">
          {[
            { id: 'draw', label: t('editor.draw'), icon: Edit3, active: true },
            { id: 'fill', label: t('editor.fill'), icon: PaintBucket, active: false },
            { id: 'erase', label: t('editor.erase'), icon: Eraser, active: false },
          ].map((tool) => {
            const Icon = tool.icon
            const isActive = activeTool === tool.id
            return (
              <button
                key={tool.id}
                onClick={() => onToolChange(tool.id as ToolType)}
                className={`flex-1 aspect-square rounded-xl flex flex-col items-center justify-center transition-all ${
                  isActive
                    ? 'bg-[#FF5C5C] text-white bead-shadow inner-glow active:translate-y-[2px] active:shadow-none'
                    : 'bg-[#E6E8EB] text-[#5A403F] border-2 border-[#E0E3E6] bead-shadow active:translate-y-[2px] active:shadow-none hover:bg-[#E0E3E6]'
                }`}
              >
                <Icon className="w-5 h-5 mb-1" />
                <span className="text-xs font-medium" style={{ fontFamily: "'Lexend', sans-serif" }}>{tool.label}</span>
              </button>
            )
          })}
        </div>
      </div>

      {/* Upload Zone */}
      <div className="mb-8">
        <h3 className="text-xs font-semibold text-[#5A403F] mb-3 uppercase tracking-wider" style={{ fontFamily: "'Lexend', sans-serif" }}>
          {t('editor.upload')}
        </h3>
        <div
          onDrop={handleDrop}
          onDragOver={(e) => e.preventDefault()}
          onClick={() => inputRef.current?.click()}
          className="border-2 border-dashed border-[#E2BEBC] bg-[#F7F9FC] rounded-xl p-6 flex flex-col items-center justify-center text-center cursor-pointer hover:bg-[#F2F4F7] transition-colors"
        >
          <div className="w-12 h-12 rounded-full bg-[#E6E8EB] flex items-center justify-center mb-2 text-[#5A403F]">
            <CloudUpload className="w-6 h-6" />
          </div>
          <span className="text-sm font-semibold text-[#FF5C5C]" style={{ fontFamily: "'Lexend', sans-serif" }}>
            {isProcessing ? t('editor.processing') : t('editor.uploadHint')}
          </span>
          <span className="text-xs text-[#5A403F] mt-1" style={{ fontFamily: "'Lexend', sans-serif" }}>
            {t('editor.uploadDrag')}
          </span>
        </div>
        {error && <p className="text-xs text-red-500 mt-2">{error}</p>}
        <input
          ref={inputRef}
          type="file"
          accept="image/jpeg,image/png,image/webp"
          className="hidden"
          onChange={(e) => {
            const file = e.target.files?.[0]
            if (file) processFile(file)
            e.target.value = ''
          }}
        />
      </div>

      {/* Grid Size */}
      <div className="mb-8">
        <div className="flex justify-between items-center mb-3">
          <h3 className="text-xs font-semibold text-[#5A403F] uppercase tracking-wider" style={{ fontFamily: "'Lexend', sans-serif" }}>
            {t('editor.brushSize')}
          </h3>
          <span className="text-xs bg-[#E6E8EB] px-2 py-1 rounded-md text-[#191C1E] font-medium" style={{ fontFamily: "'Lexend', sans-serif" }}>
            {pixelSize}px
          </span>
        </div>
        <input
          type="range"
          min="5"
          max="30"
          value={pixelSize}
          onChange={(e) => onPixelSizeChange(Number(e.target.value))}
          className="w-full h-2 bg-[#E6E8EB] rounded-lg appearance-none cursor-pointer accent-[#FF5C5C]"
        />
      </div>

      {/* Active Color & Palette */}
      <div className="flex-1 flex flex-col">
        <h3 className="text-xs font-semibold text-[#5A403F] mb-3 uppercase tracking-wider" style={{ fontFamily: "'Lexend', sans-serif" }}>
          {t('editor.palette')}
        </h3>

        {/* Palette Dropdown */}
        {palettes && palettes.length > 0 && activePaletteId && onPaletteChange && (
          <div className="mb-3">
            <PaletteDropdown
              palettes={palettes}
              activePaletteId={activePaletteId}
              onSelect={onPaletteChange}
            />
          </div>
        )}

        {/* Active Color Display */}
        <div className="bg-[#E6E8EB] rounded-xl p-4 mb-4 border-2 border-[#E0E3E6] flex items-center gap-4">
          <div
            className="w-12 h-12 rounded-full inner-glow shadow-sm border-2 border-white ring-2 ring-[#FF5C5C]/30"
            style={{ backgroundColor: brushColor }}
          />
          <div>
            <span className="text-sm font-semibold text-[#191C1E] block" style={{ fontFamily: "'Lexend', sans-serif" }}>
              {t('editor.activeColor')}
            </span>
            <span className="text-xs text-[#5A403F] font-mono">{brushColor.toUpperCase()}</span>
          </div>
        </div>

        {/* Color Swatch Grid */}
        <div className="grid grid-cols-5 gap-3 bg-[#F7F9FC] rounded-xl p-4 border-2 border-[#ECEEF1]">
          {filteredColors.map((color) => (
            <button
              key={color.id}
              title={`${color.name} (${color.hex})`}
              onClick={() => onBrushColorChange(color.hex)}
              className={`aspect-square rounded-full inner-glow shadow-sm hover:scale-110 transition-transform ${
                brushColor.toUpperCase() === color.hex.toUpperCase()
                  ? 'border-2 border-white ring-2 ring-[#FF5C5C]/30'
                  : 'border border-black/10'
              }`}
              style={{ backgroundColor: color.hex }}
            />
          ))}
          <button
            onClick={() => setShowColorPicker(true)}
            className="aspect-square rounded-full bg-[#ECEEF1] border-2 border-dashed border-[#E2BEBC] hover:bg-[#E0E3E6] transition-colors flex items-center justify-center text-[#5A403F]"
          >
            <Plus className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Color Picker Popover */}
      {showColorPicker && (
        <ColorPickerPopover
          onAdd={(hex) => {
            onAddCustomColor?.(hex)
            setShowColorPicker(false)
          }}
          onClose={() => setShowColorPicker(false)}
        />
      )}
    </aside>
  )
}
