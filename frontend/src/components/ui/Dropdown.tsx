import { useState, useRef, useEffect, useCallback, type ReactNode } from 'react'
import { ChevronDown } from 'lucide-react'

interface DropdownProps<T> {
  items: T[]
  selectedId: string
  onSelect: (id: string) => void
  triggerContent: ReactNode
  renderItem: (item: T, isSelected: boolean) => ReactNode
  label?: ReactNode
  className?: string
  menuClassName?: string
  triggerClassName?: string
  chevronClassName?: string
  openOnHover?: boolean
  getId?: (item: T) => string
}

export function Dropdown<T>({
  items,
  selectedId,
  onSelect,
  triggerContent,
  renderItem,
  label,
  className = '',
  menuClassName = '',
  triggerClassName,
  chevronClassName,
  openOnHover = false,
  getId = (item: T) => (item as unknown as { id: string }).id,
}: DropdownProps<T>) {
  const [isOpen, setIsOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setIsOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const handleMouseEnter = useCallback(() => {
    if (!openOnHover) return
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current)
    setIsOpen(true)
  }, [openOnHover])

  const handleMouseLeave = useCallback(() => {
    if (!openOnHover) return
    closeTimerRef.current = setTimeout(() => setIsOpen(false), 150)
  }, [openOnHover])

  const defaultTriggerClass =
    'w-full flex items-center justify-between gap-2 px-4 py-3 rounded-[12px] border-[3px] border-[#D4CACA] text-left transition-all duration-150 hover:-translate-y-0.5 hover:shadow-[0_6px_20px_rgba(0,0,0,0.12)] active:translate-y-[2px] active:shadow-none'

  return (
    <div
      ref={ref}
      className={`relative ${className}`}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {label && (
        <div className="flex items-center gap-2 mb-0">
          {label}
        </div>
      )}
      {/* Trigger Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={triggerClassName ?? defaultTriggerClass}
        style={{ fontFamily: "'Lexend', sans-serif" }}
      >
        <div className="flex items-center gap-2 min-w-0 flex-1">
          {triggerContent}
        </div>
        <ChevronDown
          className={`w-4 h-4 transition-transform duration-200 shrink-0 ${chevronClassName ?? 'text-[#584E4E]'} ${isOpen ? 'rotate-180' : ''}`}
        />
      </button>

      {/* Menu - Tactile-Playful style */}
      {isOpen && (
        <div
          className={`absolute top-full left-0 right-0 mt-2 bg-white rounded-lg shadow-[0_4px_0_0_rgba(0,0,0,0.08)] border-4 border-[#ECEEF1] py-2 px-2 z-30 max-h-60 overflow-y-auto ${menuClassName}`}
        >
          {items.map((item) => {
            const id = getId(item)
            const isSelected = id === selectedId
            return (
              <button
                key={id}
                onClick={() => {
                  onSelect(id)
                  setIsOpen(false)
                }}
                className={`w-full flex items-center gap-3 px-3 py-2 rounded-[8px] text-left transition-colors duration-150 ${
                  isSelected
                    ? 'bg-[#B4252D]/10 font-semibold'
                    : 'hover:bg-[#F2F4F7]'
                }`}
                style={{ fontFamily: "'Lexend', sans-serif" }}
              >
                {renderItem(item, isSelected)}
              </button>
            )
          })}
        </div>
      )}
    </div>
  )
}
