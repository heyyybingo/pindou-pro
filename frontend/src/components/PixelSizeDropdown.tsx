import { Dropdown } from './ui/Dropdown'

const PIXEL_SIZES = [
  { id: '5', label: '5px (Mini)' },
  { id: '10', label: '10px (Standard)' },
  { id: '15', label: '15px (Large)' },
  { id: '20', label: '20px (Extra Large)' },
]

interface PixelSizeDropdownProps {
  value: number
  onChange: (size: number) => void
}

export function PixelSizeDropdown({ value, onChange }: PixelSizeDropdownProps) {
  const selectedId = String(value)
  const activeItem = PIXEL_SIZES.find((s) => s.id === selectedId) ?? PIXEL_SIZES[1]

  return (
    <Dropdown
      items={PIXEL_SIZES}
      selectedId={selectedId}
      onSelect={(id) => onChange(Number(id))}
      getId={(item) => item.id}
      triggerContent={
        <span className="text-[15px] font-medium text-[#382F2F]">
          {activeItem.label}
        </span>
      }
      renderItem={(size, isSelected) => (
        <span className={`text-[15px] ${isSelected ? 'text-[#1C1B1F] font-semibold' : 'text-[#382F2F] font-normal'}`}>
          {size.label}
        </span>
      )}
    />
  )
}
