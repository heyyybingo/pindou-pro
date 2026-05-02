import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useProjectStore } from '../stores/projectStore'
import { useI18n } from '../i18n'
import { Plus, Grid3X3, MoreVertical, Trash2 } from 'lucide-react'
import { PixelSizeDropdown } from '../components/PixelSizeDropdown'

export function Projects() {
  const navigate = useNavigate()
  const { t } = useI18n()
  const { projects, loadProjects, createProject, deleteProject } = useProjectStore()
  const [showCreateDialog, setShowCreateDialog] = useState(false)
  const [newName, setNewName] = useState('')
  const [newPixelSize, setNewPixelSize] = useState(10)
  const [deleteTarget, setDeleteTarget] = useState<string | null>(null)
  const [openMenu, setOpenMenu] = useState<string | null>(null)

  useEffect(() => {
    loadProjects()
  }, [loadProjects])

  const handleCreate = async () => {
    if (!newName.trim()) return
    const project = await createProject(newName.trim(), newPixelSize)
    setNewName('')
    setNewPixelSize(10)
    setShowCreateDialog(false)
    navigate(`/project/${project.id}`)
  }

  const handleDelete = async (id: string) => {
    await deleteProject(id)
    setDeleteTarget(null)
    setOpenMenu(null)
  }

  const formatTime = (timestamp: number) => {
    const diff = Date.now() - timestamp
    const minutes = Math.floor(diff / 60000)
    if (minutes < 1) return t('time.justNow')
    if (minutes < 60) return `${minutes} ${t('time.minutesAgo')}`
    const hours = Math.floor(minutes / 60)
    if (hours < 24) return `${hours} ${t('time.hoursAgo')}`
    const days = Math.floor(hours / 24)
    return `${days} ${t('time.daysAgo')}`
  }

  return (
    <div className="flex-1 w-full max-w-[1440px] mx-auto px-6 md:px-10 py-10 space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
        <div>
          <h1
            className="text-[40px] font-extrabold leading-[1.2] tracking-[-0.02em] text-[#191C1E]"
            style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
          >
            {t('projects.title')}
          </h1>
          <p
            className="text-lg font-medium text-[#5A403F] mt-1"
            style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
          >
            {t('projects.subtitle')}
          </p>
        </div>
        <div className="flex gap-2">
          <button className="tactile-button bg-[#E0E3E6] border-[#E0E3E6] text-[#191C1E] font-semibold text-sm px-6 py-2 rounded-xl flex items-center gap-1">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
            </svg>
            {t('projects.filter')}
          </button>
        </div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {/* New Project Card */}
        <button
          onClick={() => setShowCreateDialog(true)}
          className="tactile-card group flex flex-col items-center justify-center bg-[#F7F9FC] border-2 border-dashed border-[#E2BEBC] hover:border-[#B4252D] hover:bg-[#FFDAD7] rounded-xl min-h-[300px] w-full text-center p-6 transition-colors"
        >
          <div className="w-16 h-16 rounded-full bg-[#E0E3E6] group-hover:bg-[#FF5C5C] flex items-center justify-center mb-4 transition-colors duration-200">
            <Plus className="w-8 h-8 text-[#191C1E] group-hover:text-white transition-colors" />
          </div>
          <span
            className="text-2xl font-bold text-[#191C1E] group-hover:text-[#B4252D] transition-colors"
            style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
          >
            {t('projects.newProject')}
          </span>
          <span
            className="text-base text-[#5A403F] mt-1"
            style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
          >
            {t('projects.newProjectDesc')}
          </span>
        </button>

        {/* Project Cards */}
        {projects.map((project) => (
          <div
            key={project.id}
            onClick={() => navigate(`/project/${project.id}`)}
            className="tactile-card flex flex-col bg-white border-2 border-[#E0E3E6] rounded-xl overflow-hidden cursor-pointer group"
          >
            {/* Cover Image Area */}
            <div className="h-[180px] w-full relative overflow-hidden bg-[#F2F4F7] border-b-2 border-[#E0E3E6] flex items-center justify-center">
              <Grid3X3 className="w-12 h-12 text-[#E0E3E6] group-hover:scale-110 transition-transform" />
            </div>

            {/* Info */}
            <div className="p-4 flex-1 flex flex-col">
              <div className="flex justify-between items-start mb-1">
                <h3
                  className="text-2xl font-bold text-[#191C1E] leading-tight truncate"
                  style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                >
                  {project.name}
                </h3>
                <div className="relative">
                  <button
                    onClick={(e) => {
                      e.stopPropagation()
                      setOpenMenu(openMenu === project.id ? null : project.id)
                    }}
                    className="text-[#5A403F] hover:text-[#B4252D] transition-colors p-1"
                  >
                    <MoreVertical className="w-5 h-5" />
                  </button>
                  {openMenu === project.id && (
                    <div className="absolute right-0 top-8 bg-white rounded-lg shadow-lg border-2 border-[#E0E3E6] py-1 z-20 min-w-[120px]">
                      <button
                        onClick={(e) => {
                          e.stopPropagation()
                          setDeleteTarget(project.id)
                          setOpenMenu(null)
                        }}
                        className="w-full px-4 py-2 text-left text-sm text-[#BA1A1A] hover:bg-[#FFDAD6] flex items-center gap-2"
                      >
                        <Trash2 className="w-4 h-4" />
                        {t('common.delete')}
                      </button>
                    </div>
                  )}
                </div>
              </div>
              <div className="mt-auto pt-4 flex items-center justify-between">
                <div className="flex items-center gap-1 bg-[#ECEEF1] px-2 py-1 rounded-lg">
                  <Grid3X3 className="w-4 h-4 text-[#5A403F]" />
                  <span className="text-xs font-semibold text-[#5A403F]" style={{ fontFamily: "'Lexend', sans-serif" }}>
                    {project.palettes?.length ?? 0} {t('projects.palettes')}
                  </span>
                </div>
                <span className="text-xs text-[#8E706E]" style={{ fontFamily: "'Lexend', sans-serif" }}>
                  {t('projects.updated')} {formatTime(project.updatedAt)}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Empty State */}
      {projects.length === 0 && (
        <div className="text-center py-20">
          <Grid3X3 className="w-16 h-16 text-[#E0E3E6] mx-auto mb-4" />
          <p className="text-lg text-[#5A403F]" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
            {t('projects.empty')}
          </p>
        </div>
      )}

      {/* Create Project Dialog */}
      {showCreateDialog && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50" onClick={() => setShowCreateDialog(false)}>
          <div className="bg-white rounded-2xl p-8 w-full max-w-md shadow-xl" onClick={(e) => e.stopPropagation()}>
            <h2 className="text-2xl font-bold text-[#191C1E] mb-6" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
              {t('projects.create.title')}
            </h2>
            <div className="space-y-4">
              <div>
                <label className="text-sm font-semibold text-[#5A403F] block mb-2" style={{ fontFamily: "'Lexend', sans-serif" }}>
                  {t('projects.create.name')}
                </label>
                <input
                  type="text"
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  placeholder={t('projects.create.namePlaceholder')}
                  className="w-full px-4 py-3 rounded-xl border-2 border-[#E0E3E6] focus:border-[#B4252D] focus:outline-none text-base"
                  style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                  autoFocus
                  onKeyDown={(e) => e.key === 'Enter' && handleCreate()}
                />
              </div>
              <div>
                <label className="text-sm font-semibold text-[#5A403F] block mb-2" style={{ fontFamily: "'Lexend', sans-serif" }}>
                  {t('projects.create.pixelSize')}
                </label>
                <PixelSizeDropdown
                  value={newPixelSize}
                  onChange={setNewPixelSize}
                />
              </div>
            </div>
            <div className="flex gap-3 mt-8 justify-end">
              <button
                onClick={() => setShowCreateDialog(false)}
                className="px-6 py-2 rounded-xl text-[#5A403F] font-semibold hover:bg-[#ECEEF1] transition-colors"
              >
                {t('projects.create.cancel')}
              </button>
              <button
                onClick={handleCreate}
                disabled={!newName.trim()}
                className="px-6 py-2 rounded-xl bg-[#FF5C5C] text-white font-semibold bead-shadow inner-glow hover:brightness-110 active:translate-y-[2px] active:shadow-none transition-all disabled:opacity-40 disabled:cursor-not-allowed"
              >
                {t('projects.create.confirm')}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirmation Dialog */}
      {deleteTarget && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50" onClick={() => setDeleteTarget(null)}>
          <div className="bg-white rounded-2xl p-8 w-full max-w-sm shadow-xl" onClick={(e) => e.stopPropagation()}>
            <h2 className="text-xl font-bold text-[#191C1E] mb-3" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
              {t('projects.delete.title')}
            </h2>
            <p className="text-base text-[#5A403F] mb-6" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
              {t('projects.delete.message')}
            </p>
            <div className="flex gap-3 justify-end">
              <button
                onClick={() => setDeleteTarget(null)}
                className="px-6 py-2 rounded-xl text-[#5A403F] font-semibold hover:bg-[#ECEEF1] transition-colors"
              >
                {t('projects.delete.cancel')}
              </button>
              <button
                onClick={() => handleDelete(deleteTarget)}
                className="px-6 py-2 rounded-xl bg-[#BA1A1A] text-white font-semibold hover:brightness-110 transition-all"
              >
                {t('projects.delete.confirm')}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
