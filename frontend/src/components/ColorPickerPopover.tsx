import { useState } from 'react'
import { HexColorPicker } from 'react-colorful'
import { useI18n } from '../i18n'

interface ColorPickerPopoverProps {
  onAdd: (hex: string) => void
  onClose: () => void
}

export function ColorPickerPopover({ onAdd, onClose }: ColorPickerPopoverProps) {
  const { t } = useI18n()
  const [color, setColor] = useState('#FF5C5C')
  const [hexInput, setHexInput] = useState('#FF5C5C')

  const handleHexChange = (value: string) => {
    setHexInput(value)
    const clean = value.startsWith('#') ? value : `#${value}`
    if (/^#[0-9A-Fa-f]{6}$/.test(clean)) {
      setColor(clean)
    }
  }

  const handleColorChange = (newColor: string) => {
    setColor(newColor)
    setHexInput(newColor.toUpperCase())
  }

  const handleAdd = () => {
    const clean = hexInput.startsWith('#') ? hexInput : `#${hexInput}`
    if (/^#[0-9A-Fa-f]{6}$/.test(clean)) {
      onAdd(clean.toUpperCase())
    }
  }

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50" onClick={onClose}>
      <div
        className="bg-white rounded-2xl p-6 w-full max-w-xs shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <h3 className="text-lg font-bold text-[#191C1E] mb-4" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
          {t('colorPicker.title')}
        </h3>

        <div className="mb-4 [&_.react-colorful]:w-full [&_.react-colorful]:h-48 [&_.react-colorful]:rounded-lg [&_.react-colorful__saturation]:rounded-t-lg [&_.react-colorful__hue]:h-3 [&_.react-colorful__hue]:rounded-b-lg [&_.react-colorful__pointer]:w-4 [&_.react-colorful__pointer]:h-4 [&_.react-colorful__saturation-pointer]:w-5 [&_.react-colorful__saturation-pointer]:h-5">
          <HexColorPicker color={color} onChange={handleColorChange} />
        </div>

        <div className="flex items-center gap-3 mb-4">
          <div
            className="w-10 h-10 rounded-lg border-2 border-[#E0E3E6] shadow-inner shrink-0"
            style={{ backgroundColor: color }}
          />
          <div className="flex-1">
            <label className="text-xs font-semibold text-[#5A403F] block mb-1" style={{ fontFamily: "'Lexend', sans-serif" }}>
              {t('colorPicker.hex')}
            </label>
            <input
              type="text"
              value={hexInput}
              onChange={(e) => handleHexChange(e.target.value)}
              className="w-full px-3 py-1.5 rounded-lg border-2 border-[#E0E3E6] focus:border-[#B4252D] focus:outline-none text-sm font-mono"
            />
          </div>
        </div>

        <div className="flex gap-2 justify-end">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl text-[#5A403F] font-semibold text-sm hover:bg-[#ECEEF1] transition-colors"
          >
            {t('colorPicker.cancel')}
          </button>
          <button
            onClick={handleAdd}
            className="px-4 py-2 rounded-xl bg-[#FF5C5C] text-white font-semibold text-sm bead-shadow inner-glow hover:brightness-110 active:translate-y-[2px] active:shadow-none transition-all"
          >
            {t('colorPicker.add')}
          </button>
        </div>
      </div>
    </div>
  )
}
