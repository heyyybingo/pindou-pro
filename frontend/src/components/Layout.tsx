import type { ReactNode } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useI18n } from '../i18n'
import { LanguageSwitcher } from './LanguageSwitcher'

interface LayoutProps {
  children: ReactNode
}

export function Layout({ children }: LayoutProps) {
  const location = useLocation()
  const { t } = useI18n()
  const isEditor = location.pathname.startsWith('/project/') && location.pathname.includes('/image/')
  const isQuickEditor = location.pathname === '/editor'
  const isProjectPage = location.pathname.startsWith('/project') || location.pathname === '/projects'
  const isInEditor = isEditor || isQuickEditor

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F9FC]">
      {/* Header */}
      <header className="bg-white border-b-4 border-slate-200 shadow-[0_4px_0_0_rgba(0,0,0,0.05)] flex justify-between items-center px-10 h-20 w-full sticky top-0 z-50">
        <div className="flex items-center gap-8">
          <Link to="/" className="flex items-center gap-2 no-underline">
            <span className="text-2xl font-black text-[#FF5C5C] tracking-tight drop-shadow-[0_2px_0_rgba(0,0,0,0.1)]" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
              BeadCraft
            </span>
          </Link>
          <nav className="hidden md:flex gap-6 h-full items-end">
            <Link
              to="/projects"
              className={`font-bold transition-colors no-underline py-4 ${
                isProjectPage
                  ? 'text-[#FF5C5C] border-b-4 border-[#FF5C5C] -mb-[4px]'
                  : 'text-slate-500 hover:text-[#FF5C5C]'
              }`}
              style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
            >
              {t('nav.myProjects')}
            </Link>
          </nav>
        </div>
        <div className="flex gap-3 items-center">
          {/* Language Switcher */}
          <LanguageSwitcher />

          {!isInEditor && !isProjectPage && (
            <Link
              to="/editor"
              className="bg-[#FF5C5C] text-white font-bold px-6 py-2 rounded-xl bead-shadow inner-glow hover:brightness-110 hover:scale-[1.02] active:translate-y-[2px] active:shadow-none transition-all no-underline"
              style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '14px', lineHeight: '1.2' }}
            >
              {t('nav.quickCreate')}
            </Link>
          )}
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex flex-col">
        {children}
      </main>

      {/* Footer */}
      {!isInEditor && !isProjectPage && (
        <footer className="bg-white border-t border-[#E0E3E6] py-6 w-full">
          <p className="text-sm text-[#8E706E] text-center" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
            {t('footer.copyright')}
          </p>
        </footer>
      )}
    </div>
  )
}
