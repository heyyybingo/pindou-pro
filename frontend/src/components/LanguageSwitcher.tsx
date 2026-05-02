import { Check } from 'lucide-react'
import { Dropdown } from './ui/Dropdown'
import { useI18n } from '../i18n'
import type { Lang } from '../i18n'

const LANGUAGES: { id: Lang; label: string }[] = [
  { id: 'zh', label: '中文' },
  { id: 'en', label: 'English' },
]

export function LanguageSwitcher() {
  const { lang, setLang } = useI18n()

  const activeLang = LANGUAGES.find((l) => l.id === lang) ?? LANGUAGES[0]

  return (
    <div className="flex items-center gap-2">
      <span
        className="text-sm text-[#382F2F]"
        style={{ fontFamily: "'Lexend', sans-serif" }}
      >
        语言
      </span>
      <Dropdown
        items={LANGUAGES}
        selectedId={lang}
        onSelect={(id) => setLang(id as Lang)}
        getId={(item) => item.id}
        openOnHover
        triggerClassName="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[#382F2F] text-sm font-medium transition-colors duration-150 hover:text-[#B4252D]"
        chevronClassName="text-[#584E4E] hover:text-[#B4252D]"
        triggerContent={
          <span className="text-[15px] font-medium">
            {activeLang.label}
          </span>
        }
        renderItem={(language, isSelected) => (
          <>
            <span className={`text-[15px] ${isSelected ? 'text-[#B4252D] font-semibold' : 'text-[#382F2F] font-normal'}`}>
              {language.label}
            </span>
            {isSelected && (
              <Check className="w-4 h-4 text-[#B4252D] ml-auto shrink-0" />
            )}
          </>
        )}
        menuClassName="min-w-[140px]"
      />
    </div>
  )
}
