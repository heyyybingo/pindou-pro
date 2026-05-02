import { Grid3X3, Palette, BarChart3, Upload } from 'lucide-react'

interface EditorNavRailProps {
  activeSection: string
  onSectionChange: (section: string) => void
}

const sections = [
  { id: 'editor', label: 'Editor', icon: Grid3X3 },
  { id: 'palette', label: 'Palette', icon: Palette },
  { id: 'stats', label: 'Stats', icon: BarChart3 },
  { id: 'upload', label: 'Upload', icon: Upload },
]

export function EditorNavRail({ activeSection, onSectionChange }: EditorNavRailProps) {
  return (
    <nav className="w-24 shrink-0 flex flex-col items-center py-6 gap-4 bg-slate-50 border-r-4 border-slate-200 shadow-[4px_0_0_0_rgba(0,0,0,0.05)]">
      <div className="flex flex-col gap-3 w-full px-3">
        {sections.map((section) => {
          const Icon = section.icon
          const isActive = activeSection === section.id
          return (
            <button
              key={section.id}
              onClick={() => onSectionChange(section.id)}
              className={`flex flex-col items-center justify-center w-full aspect-square rounded-xl transition-all duration-150 ${
                isActive
                  ? 'bg-[#FF5C5C] text-white shadow-[0_4px_0_0_#D44A4A] scale-95'
                  : 'text-slate-400 hover:bg-slate-200 hover:scale-105'
              }`}
            >
              <Icon className="w-5 h-5" strokeWidth={isActive ? 2.5 : 2} />
              <span className="text-xs font-bold mt-1" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                {section.label}
              </span>
            </button>
          )
        })}
      </div>
      <div className="mt-auto px-3 w-full">
        <button className="w-full bg-slate-200 border-2 border-slate-300 text-[#FF5C5C] text-xs font-bold py-2 rounded-xl bead-shadow active:translate-y-[2px] active:shadow-none transition-all text-center"
          style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
        >
          New Canvas
        </button>
      </div>
    </nav>
  )
}
