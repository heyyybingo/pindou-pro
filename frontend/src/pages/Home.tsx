import { Link } from 'react-router-dom'
import { Sparkles, Upload, Grid3X3 } from 'lucide-react'
import { useI18n } from '../i18n'

// Pixel art dog face from Stitch design (8x8 grid)
const PIXEL_ART: string[][] = [
  ['#C85A30', '#C85A30', '#E8E8E8', '#E8E8E8', '#E8E8E8', '#E8E8E8', '#C85A30', '#C85A30'],
  ['#D4763A', '#C85A30', '#E8E8E8', '#E8E8E8', '#E8E8E8', '#E8E8E8', '#C85A30', '#D4763A'],
  ['#E89040', '#D4763A', '#D4763A', '#C85A30', '#C85A30', '#D4763A', '#D4763A', '#E89040'],
  ['#2D2D2D', '#F0A850', '#E89040', '#C85A30', '#C85A30', '#E89040', '#F0A850', '#2D2D2D'],
  ['#E8E8E8', '#F0A850', '#F0A850', '#2D2D2D', '#2D2D2D', '#F0A850', '#F0A850', '#E8E8E8'],
  ['#E8E8E8', '#E8E8E8', '#F0A850', '#F0A850', '#F0A850', '#F0A850', '#E8E8E8', '#E8E8E8'],
  ['#B0B8C0', '#E8E8E8', '#E8E8E8', '#F0A850', '#F0A850', '#E8E8E8', '#E8E8E8', '#B0B8C0'],
  ['#8A9098', '#B0B8C0', '#E8E8E8', '#E8E8E8', '#E8E8E8', '#E8E8E8', '#B0B8C0', '#8A9098'],
]

export function Home() {
  const { t } = useI18n()

  return (
    <div className="flex flex-col min-h-[calc(100vh-160px)]">
      {/* Hero Section */}
      <section className="container mx-auto px-10 pt-20 pb-16">
        <div className="flex items-center gap-16">
          {/* Left: Text */}
          <div className="flex-1 space-y-6">
            <h1
              className="text-[56px] font-extrabold leading-[1.1] tracking-tight"
              style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
            >
              <span className="text-[#191C1E]">{t('home.hero.title1')}</span>
              <br />
              <span className="text-[#FF8C00]">{t('home.hero.title2')}</span>
            </h1>
            <p
              className="text-lg text-[#5A403F] max-w-lg leading-relaxed"
              style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
            >
              {t('home.hero.desc')}
            </p>
            <div className="pt-4">
              <Link
                to="/editor"
                className="inline-flex items-center gap-2.5 bg-[#B4252D] text-white font-bold px-8 py-3.5 rounded-full text-base hover:bg-[#9A1F26] transition-colors shadow-lg shadow-[#B4252D]/20 no-underline"
                style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
              >
                <Sparkles className="w-5 h-5" />
                {t('home.hero.cta')}
              </Link>
            </div>
          </div>

          {/* Right: Pixel Art Grid */}
          <div className="flex-1 flex justify-center">
            <div className="relative">
              <div className="bg-white rounded-2xl border-4 border-[#E0E3E6] p-6 shadow-lg">
                <div className="grid grid-cols-8 gap-[6px]">
                  {PIXEL_ART.flat().map((color, i) => (
                    <div key={i} className="w-10 h-10 rounded-full inner-glow" style={{ backgroundColor: color }} />
                  ))}
                </div>
              </div>
              <div className="absolute -top-4 -left-4 w-12 h-12 bg-[#B4252D] rounded-full bead-shadow inner-glow border-4 border-white flex items-center justify-center z-10">
                <div className="w-4 h-4 bg-white rounded-full opacity-50" />
              </div>
              <div className="absolute -bottom-3 -right-3 w-10 h-10 bg-[#FDD73B] rounded-full bead-shadow inner-glow border-4 border-white flex items-center justify-center z-10">
                <div className="w-3 h-3 bg-white rounded-full opacity-50" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-[#ECEEF1] py-16">
        <div className="container mx-auto px-10">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-[#191C1E] mb-4" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
              {t('home.howItWorks.title')}
            </h2>
            <p className="text-lg text-[#5A403F] max-w-2xl mx-auto" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
              {t('home.howItWorks.desc')}
            </p>
          </div>
          <div className="grid grid-cols-3 gap-8">
            <div className="bg-white rounded-xl p-8 gallery-card-shadow border-4 border-[#E0E3E6] flex flex-col items-center text-center">
              <div className="w-20 h-20 bg-[#FF5C5C] rounded-full flex items-center justify-center mb-6 bead-shadow inner-glow border-4 border-white">
                <Upload className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-[#191C1E] mb-3" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                {t('home.step.upload.title')}
              </h3>
              <p className="text-base text-[#5A403F]" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                {t('home.step.upload.desc')}
              </p>
            </div>

            <div className="bg-white rounded-xl p-8 gallery-card-shadow border-4 border-[#E0E3E6] flex flex-col items-center text-center transform -translate-y-4">
              <div className="w-20 h-20 bg-[#349ED0] rounded-full flex items-center justify-center mb-6 bead-shadow inner-glow border-4 border-white">
                <Sparkles className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-[#191C1E] mb-3" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                {t('home.step.edit.title')}
              </h3>
              <p className="text-base text-[#5A403F]" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                {t('home.step.edit.desc')}
              </p>
            </div>

            <div className="bg-white rounded-xl p-8 gallery-card-shadow border-4 border-[#E0E3E6] flex flex-col items-center text-center">
              <div className="w-20 h-20 bg-[#FDD73B] rounded-full flex items-center justify-center mb-6 bead-shadow inner-glow border-4 border-white">
                <Grid3X3 className="w-8 h-8 text-[#705D00]" />
              </div>
              <h3 className="text-xl font-bold text-[#191C1E] mb-3" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                {t('home.step.export.title')}
              </h3>
              <p className="text-base text-[#5A403F]" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                {t('home.step.export.desc')}
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
