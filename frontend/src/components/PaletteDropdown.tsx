import { Dropdown } from './ui/Dropdown'
import { useI18n } from '../i18n'
import type { Palette } from '../types'

interface PaletteDropdownProps {
  palettes: Palette[]
  activePaletteId: string
  onSelect: (paletteId: string) => void
}

export function PaletteDropdown({ palettes, activePaletteId, onSelect }: PaletteDropdownProps) {
  const { t } = useI18n()

  const activePalette = palettes.find((p) => p.id === activePaletteId) ?? palettes[0]

  return (
    <Dropdown<Palette>
      items={palettes}
      selectedId={activePaletteId}
      onSelect={onSelect}
      getId={(p) => p.id}
      triggerContent={
        <>
          <div className="flex -space-x-1">
            {activePalette?.colors.slice(0, 4).map((color) => (
              <div
                key={color.id}
                className="w-4 h-4 rounded-full border-2 border-white shadow-sm"
                style={{ backgroundColor: color.hex }}
              />
            ))}
          </div>
          <span className="text-[15px] font-medium text-[#382F2F] truncate">
            {activePalette?.name ?? t('palette.select')}
          </span>
        </>
      }
      renderItem={(palette, isSelected) => (
        <>
          <div className="flex -space-x-1 shrink-0">
            {palette.colors.slice(0, 4).map((color) => (
              <div
                key={color.id}
                className="w-3.5 h-3.5 rounded-full border-2 border-white shadow-sm"
                style={{ backgroundColor: color.hex }}
              />
            ))}
          </div>
          <span className={`text-[15px] truncate ${isSelected ? 'text-[#1C1B1F] font-semibold' : 'text-[#382F2F] font-normal'}`}>
            {palette.name}
          </span>
          <span className="text-xs text-[#584E4E] ml-auto shrink-0 font-mono">
            {palette.colors.length}
          </span>
        </>
      )}
    />
  )
}
