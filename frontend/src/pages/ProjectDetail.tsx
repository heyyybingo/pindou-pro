import { useEffect, useState, useCallback, useRef } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { useProjectStore } from '../stores/projectStore'
import { useI18n } from '../i18n'
import { Plus, Trash2, ChevronRight, Palette, Settings, Upload, Edit2, Check, X } from 'lucide-react'
import { PixelSizeDropdown } from '../components/PixelSizeDropdown'
import { scaleImage, pixelateImage } from '../utils/imageProcessing'
import { BEAD_PALETTE, searchBeadColors } from '../data/beadPalette'
import type { PixelData, BeadColor, Palette as PaletteType } from '../types'

export function ProjectDetail() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const { t } = useI18n()
  const {
    currentProject,
    images,
    loadProject,
    loadImages,
    createImage,
    deleteImage,
    updateImage,
    updateProject,
    addPalette,
    updatePalette,
    deletePalette,
  } = useProjectStore()

  const [isProcessing, setIsProcessing] = useState(false)
  const [deleteTarget, setDeleteTarget] = useState<string | null>(null)
  const [editingImage, setEditingImage] = useState<{ id: string; name: string; description: string } | null>(null)
  const [defaultPixelSize, setDefaultPixelSize] = useState(10)
  const [autoSave, setAutoSave] = useState(true)
  const fileInputRef = useRef<HTMLInputElement>(null)

  // Palette management state
  const [showNewPaletteDialog, setShowNewPaletteDialog] = useState(false)
  const [newPaletteName, setNewPaletteName] = useState('')
  const [editingPalette, setEditingPalette] = useState<PaletteType | null>(null)
  const [deletePaletteTarget, setDeletePaletteTarget] = useState<string | null>(null)

  useEffect(() => {
    if (id) {
      loadProject(id)
      loadImages(id)
    }
  }, [id, loadProject, loadImages])

  useEffect(() => {
    if (currentProject) {
      setDefaultPixelSize(currentProject.defaultPixelSize)
    }
  }, [currentProject])

  const handleFileUpload = useCallback(
    async (file: File) => {
      if (!currentProject) return

      const validTypes = ['image/jpeg', 'image/png', 'image/webp']
      if (!validTypes.includes(file.type)) {
        alert(t('error.uploadFormat'))
        return
      }

      setIsProcessing(true)
      try {
        const reader = new FileReader()
        const src = await new Promise<string>((resolve, reject) => {
          reader.onload = () => resolve(reader.result as string)
          reader.onerror = reject
          reader.readAsDataURL(file)
        })

        const img = new Image()
        await new Promise<void>((resolve, reject) => {
          img.onload = () => resolve()
          img.onerror = reject
          img.src = src
        })

        const scaled = await scaleImage(img)
        const pixels: PixelData[][] = pixelateImage(scaled, currentProject.defaultPixelSize, BEAD_PALETTE)

        await createImage(
          currentProject.id,
          file.name.replace(/\.[^.]+$/, ''),
          '',
          src,
          currentProject.defaultPixelSize,
          pixels,
        )

        await loadImages(currentProject.id)
      } catch (err) {
        console.error('Upload failed:', err)
      } finally {
        setIsProcessing(false)
      }
    },
    [currentProject, createImage, loadImages],
  )

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault()
      const file = e.dataTransfer.files[0]
      if (file) handleFileUpload(file)
    },
    [handleFileUpload],
  )

  const handleFileChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0]
      if (file) handleFileUpload(file)
      if (fileInputRef.current) fileInputRef.current.value = ''
    },
    [handleFileUpload],
  )

  const handleDeleteImage = async (imageId: string) => {
    await deleteImage(imageId)
    setDeleteTarget(null)
  }

  const handleSaveEdit = async () => {
    if (!editingImage) return
    const image = images.find((i) => i.id === editingImage.id)
    if (!image) return
    await updateImage({ ...image, name: editingImage.name, description: editingImage.description })
    setEditingImage(null)
  }

  const handlePixelSizeChange = async (size: number) => {
    setDefaultPixelSize(size)
    if (currentProject) {
      await updateProject({ ...currentProject, defaultPixelSize: size })
    }
  }

  const handleAddPalette = async () => {
    if (!newPaletteName.trim() || !currentProject) return
    const palette: PaletteType = {
      id: Date.now().toString(36) + Math.random().toString(36).slice(2, 8),
      name: newPaletteName.trim(),
      colors: [],
    }
    await addPalette(currentProject.id, palette)
    setNewPaletteName('')
    setShowNewPaletteDialog(false)
  }

  const handleDeletePalette = async (paletteId: string) => {
    if (!currentProject) return
    if (currentProject.palettes.length <= 1) return
    await deletePalette(currentProject.id, paletteId)
    setDeletePaletteTarget(null)
  }

  const handleAddColorToPalette = async (color: BeadColor) => {
    if (!currentProject || !editingPalette) return
    const updated = { ...editingPalette, colors: [...editingPalette.colors, color] }
    await updatePalette(currentProject.id, updated)
    setEditingPalette(updated)
  }

  const handleRemoveColorFromPalette = async (colorId: string) => {
    if (!currentProject || !editingPalette) return
    const updated = { ...editingPalette, colors: editingPalette.colors.filter((c) => c.id !== colorId) }
    await updatePalette(currentProject.id, updated)
    setEditingPalette(updated)
  }

  const getBeadCount = (pixels: PixelData[][]) => {
    let count = 0
    for (const row of pixels) {
      for (const p of row) {
        if (p.color !== '#FFFFFF') count++
      }
    }
    return count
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

  if (!currentProject && !useProjectStore.getState().isLoading) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center gap-4">
        <p className="text-lg text-[#5A403F]" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
          {t('project.notFound')}
        </p>
        <Link to="/projects" className="text-[#B4252D] hover:underline font-semibold">
          {t('project.backToList')}
        </Link>
      </div>
    )
  }

  if (!currentProject) {
    return (
      <div className="flex-1 flex items-center justify-center">
        <div className="w-8 h-8 border-[3px] border-[#E0E3E6] border-t-[#FF5C5C] rounded-full animate-spin" />
      </div>
    )
  }

  return (
    <div className="flex flex-1 overflow-hidden">
      {/* Main Content */}
      <div className="flex-1 overflow-y-auto">
        <div className="max-w-[1200px] mx-auto px-6 md:px-10 py-8">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-1 text-sm font-semibold text-[#8E706E] mb-4" style={{ fontFamily: "'Lexend', sans-serif" }}>
            <Link to="/projects" className="hover:text-[#B4252D] transition-colors no-underline text-[#8E706E]">
              {t('nav.myProjects')}
            </Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-[#191C1E]">{currentProject.name}</span>
          </nav>

          {/* Title Row */}
          <div className="flex justify-between items-end mb-6">
            <h1
              className="text-[40px] font-extrabold leading-[1.2] tracking-[-0.02em] text-[#191C1E]"
              style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
            >
              {currentProject.name}
            </h1>
            <button
              onClick={() => fileInputRef.current?.click()}
              className="btn-bead bg-[#B4252D] text-white font-semibold text-sm px-6 py-2 rounded-xl border-b-[4px] border-[#920418] flex items-center gap-2 hover:brightness-110 active:border-b-0 active:translate-y-1 transition-all"
            >
              <Plus className="w-5 h-5" />
              {t('project.addImage')}
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/jpeg,image/png,image/webp"
              className="hidden"
              onChange={handleFileChange}
            />
          </div>

          {/* Processing Indicator */}
          {isProcessing && (
            <div className="mb-6 bg-[#FF5C5C]/10 border-2 border-[#FF5C5C] rounded-xl p-4 flex items-center gap-3">
              <div className="w-5 h-5 border-[2px] border-[#FF5C5C]/30 border-t-[#FF5C5C] rounded-full animate-spin" />
              <span className="text-sm text-[#B4252D] font-medium">{t('project.processing')}</span>
            </div>
          )}

          {/* Image Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6 mt-4">
            {/* Upload Dropzone Card */}
            <div
              onDragOver={(e) => e.preventDefault()}
              onDrop={handleDrop}
              onClick={() => fileInputRef.current?.click()}
              className="bg-[#F7F9FC] border-4 border-dashed border-[#E0E3E6] hover:border-[#B4252D] rounded-xl aspect-square flex flex-col items-center justify-center cursor-pointer transition-colors group"
            >
              <Upload className="w-12 h-12 text-[#E0E3E6] group-hover:text-[#B4252D] transition-colors mb-3" />
              <span className="text-base font-medium text-[#8E706E] group-hover:text-[#B4252D] transition-colors">
                {t('project.uploadHint')}
              </span>
              <span className="text-xs text-[#8E706E] mt-1">{t('project.uploadFormats')}</span>
            </div>

            {/* Image Cards */}
            {images.map((image) => (
              <article
                key={image.id}
                className="bg-white p-2 rounded-xl border-4 border-white shadow-[0_6px_16px_rgba(180,37,45,0.08)] flex flex-col gap-2 group cursor-pointer hover:-translate-y-1 transition-transform"
                onClick={() => navigate(`/project/${currentProject.id}/image/${image.id}`)}
              >
                {/* Thumbnail */}
                <div className="w-full aspect-square rounded-lg overflow-hidden bg-[#ECEEF1] flex items-center justify-center relative shadow-inner">
                  <img
                    src={image.originalSrc}
                    alt={image.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>

                {/* Info */}
                <div className="px-1 pb-1 flex justify-between items-center">
                  <div className="flex-1 min-w-0">
                    {editingImage?.id === image.id ? (
                      <div className="flex items-center gap-1" onClick={(e) => e.stopPropagation()}>
                        <input
                          type="text"
                          value={editingImage.name}
                          onChange={(e) => setEditingImage({ ...editingImage, name: e.target.value })}
                          className="flex-1 text-sm font-bold px-2 py-1 rounded border border-[#E0E3E6] focus:border-[#B4252D] focus:outline-none"
                          autoFocus
                          onKeyDown={(e) => e.key === 'Enter' && handleSaveEdit()}
                        />
                        <button onClick={handleSaveEdit} className="p-1 text-[#B4252D] hover:bg-[#FFDAD7] rounded">
                          <Check className="w-4 h-4" />
                        </button>
                        <button onClick={() => setEditingImage(null)} className="p-1 text-[#8E706E] hover:bg-[#ECEEF1] rounded">
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                    ) : (
                      <h3
                        className="text-2xl font-bold text-[#191C1E] truncate"
                        style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                      >
                        {image.name}
                      </h3>
                    )}
                  </div>
                  <div className="flex items-center gap-1" onClick={(e) => e.stopPropagation()}>
                    <button
                      onClick={() => setEditingImage({ id: image.id, name: image.name, description: image.description })}
                      className="p-1 text-[#8E706E] hover:text-[#B4252D] transition-colors opacity-0 group-hover:opacity-100"
                    >
                      <Edit2 className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => setDeleteTarget(image.id)}
                      className="p-1 text-[#8E706E] hover:text-[#BA1A1A] transition-colors opacity-0 group-hover:opacity-100"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
                <div className="px-1 pb-1 flex items-center justify-between">
                  <div className="bg-[#E6E8EB] text-[#5A403F] text-xs font-semibold px-2 py-1 rounded-full flex items-center gap-1 shadow-inner border border-[#E0E3E6]">
                    <span className="w-3 h-3 rounded-full bg-[#E0E3E6]" />
                    {getBeadCount(image.pixels).toLocaleString()} {t('project.beads')}
                  </div>
                  <span className="text-xs text-[#8E706E]" style={{ fontFamily: "'Lexend', sans-serif" }}>
                    {formatTime(image.updatedAt)}
                  </span>
                </div>
              </article>
            ))}
          </div>

          {/* Empty State */}
          {images.length === 0 && !isProcessing && (
            <div className="text-center py-16">
              <Upload className="w-16 h-16 text-[#E0E3E6] mx-auto mb-4" />
              <p className="text-lg text-[#5A403F]" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                {t('project.empty')}
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Right Sidebar */}
      <aside className="w-80 flex-shrink-0 flex flex-col gap-6 border-l-4 border-[#ECEEF1] bg-white overflow-y-auto p-6 hidden lg:flex">
        {/* Project Palettes */}
        <div className="bg-white rounded-xl p-6 shadow-[0_4px_0_0_rgba(224,227,230,1)] border-2 border-[#ECEEF1] flex flex-col gap-4">
          <div className="flex items-center justify-between text-[#191C1E] border-b-2 border-[#ECEEF1] pb-2">
            <div className="flex items-center gap-2">
              <Palette className="w-5 h-5 text-[#B4252D]" />
              <h2 className="text-2xl font-bold" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                {t('settings.paletteTitle')}
              </h2>
            </div>
            <button
              onClick={() => setShowNewPaletteDialog(true)}
              className="text-[#B4252D] hover:text-[#920418] transition-colors"
            >
              <Plus className="w-5 h-5" />
            </button>
          </div>
          {currentProject.palettes.map((palette) => (
            <div key={palette.id} className="flex flex-col gap-1">
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold text-[#5A403F]" style={{ fontFamily: "'Lexend', sans-serif" }}>
                  {palette.name}
                </span>
                <div className="flex items-center gap-1">
                  <button
                    onClick={() => setEditingPalette(palette)}
                    className="p-1 text-[#8E706E] hover:text-[#B4252D] transition-colors"
                  >
                    <Edit2 className="w-3 h-3" />
                  </button>
                  {currentProject.palettes.length > 1 && (
                    <button
                      onClick={() => setDeletePaletteTarget(palette.id)}
                      className="p-1 text-[#8E706E] hover:text-[#BA1A1A] transition-colors"
                    >
                      <Trash2 className="w-3 h-3" />
                    </button>
                  )}
                </div>
              </div>
              <div className="flex gap-2 flex-wrap">
                {palette.colors.length > 0 ? (
                  palette.colors.map((color: BeadColor) => (
                    <div
                      key={color.id}
                      className="w-8 h-8 rounded-full shadow-inner border border-black/10 relative"
                      style={{ backgroundColor: color.hex }}
                    >
                      <div className="absolute inset-[30%] rounded-full bg-black/20 shadow-[inset_0_1px_2px_rgba(0,0,0,0.5)]" />
                    </div>
                  ))
                ) : (
                  <span className="text-xs text-[#8E706E]">{t('settings.noColors')}</span>
                )}
                <button
                  onClick={() => setEditingPalette(palette)}
                  className="w-8 h-8 rounded-full bg-[#E6E8EB] border-2 border-dashed border-[#E0E3E6] flex items-center justify-center text-[#8E706E] hover:text-[#B4252D] hover:border-[#B4252D] transition-colors"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Project Settings */}
        <div className="bg-white rounded-xl p-6 shadow-[0_4px_0_0_rgba(224,227,230,1)] border-2 border-[#ECEEF1] flex flex-col gap-4">
          <div className="flex items-center gap-2 text-[#191C1E] border-b-2 border-[#ECEEF1] pb-2">
            <Settings className="w-5 h-5 text-[#705D00]" />
            <h2 className="text-2xl font-bold" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
              {t('settings.title')}
            </h2>
          </div>
          <div className="flex flex-col gap-1">
            <label className="text-sm font-semibold text-[#5A403F]" style={{ fontFamily: "'Lexend', sans-serif" }}>
              {t('settings.pixelSize')}
            </label>
            <PixelSizeDropdown
              value={defaultPixelSize}
              onChange={handlePixelSizeChange}
            />
          </div>
          <div className="flex items-center justify-between mt-2 bg-[#ECEEF1] px-3 py-2 rounded-lg border border-[#D8DADD] shadow-inner">
            <span className="text-sm font-semibold text-[#5A403F]" style={{ fontFamily: "'Lexend', sans-serif" }}>
              {t('settings.autoSave')}
            </span>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={autoSave}
                onChange={(e) => setAutoSave(e.target.checked)}
                className="sr-only peer"
              />
              <div className="w-11 h-6 bg-[#E0E3E6] peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#B4252D] shadow-inner" />
            </label>
          </div>
        </div>
      </aside>

      {/* Delete Image Confirmation Dialog */}
      {deleteTarget && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50" onClick={() => setDeleteTarget(null)}>
          <div className="bg-white rounded-2xl p-8 w-full max-w-sm shadow-xl" onClick={(e) => e.stopPropagation()}>
            <h2 className="text-xl font-bold text-[#191C1E] mb-3" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
              {t('project.deleteImage.title')}
            </h2>
            <p className="text-base text-[#5A403F] mb-6" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
              {t('project.deleteImage.message')}
            </p>
            <div className="flex gap-3 justify-end">
              <button onClick={() => setDeleteTarget(null)} className="px-6 py-2 rounded-xl text-[#5A403F] font-semibold hover:bg-[#ECEEF1] transition-colors">
                {t('common.cancel')}
              </button>
              <button onClick={() => handleDeleteImage(deleteTarget)} className="px-6 py-2 rounded-xl bg-[#BA1A1A] text-white font-semibold hover:brightness-110 transition-all">
                {t('common.delete')}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* New Palette Dialog */}
      {showNewPaletteDialog && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50" onClick={() => setShowNewPaletteDialog(false)}>
          <div className="bg-white rounded-2xl p-8 w-full max-w-md shadow-xl" onClick={(e) => e.stopPropagation()}>
            <h2 className="text-2xl font-bold text-[#191C1E] mb-6" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
              {t('settings.newPalette')}
            </h2>
            <div>
              <label className="text-sm font-semibold text-[#5A403F] block mb-2" style={{ fontFamily: "'Lexend', sans-serif" }}>
                {t('projects.create.name')}
              </label>
              <input
                type="text"
                value={newPaletteName}
                onChange={(e) => setNewPaletteName(e.target.value)}
                placeholder="Nature Colors"
                className="w-full px-4 py-3 rounded-xl border-2 border-[#E0E3E6] focus:border-[#B4252D] focus:outline-none text-base"
                style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                autoFocus
                onKeyDown={(e) => e.key === 'Enter' && handleAddPalette()}
              />
            </div>
            <div className="flex gap-3 mt-8 justify-end">
              <button onClick={() => setShowNewPaletteDialog(false)} className="px-6 py-2 rounded-xl text-[#5A403F] font-semibold hover:bg-[#ECEEF1] transition-colors">
                {t('common.cancel')}
              </button>
              <button
                onClick={handleAddPalette}
                disabled={!newPaletteName.trim()}
                className="px-6 py-2 rounded-xl bg-[#FF5C5C] text-white font-semibold bead-shadow inner-glow hover:brightness-110 active:translate-y-[2px] active:shadow-none transition-all disabled:opacity-40 disabled:cursor-not-allowed"
              >
                {t('common.confirm')}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Edit Palette Colors Dialog */}
      {editingPalette && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50" onClick={() => setEditingPalette(null)}>
          <div className="bg-white rounded-2xl p-8 w-full max-w-lg shadow-xl max-h-[80vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
            <h2 className="text-2xl font-bold text-[#191C1E] mb-2" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
              {t('settings.editPalette')}: {editingPalette.name}
            </h2>

            {/* Current Colors */}
            <div className="mb-6">
              <h3 className="text-xs font-semibold text-[#5A403F] mb-3 uppercase tracking-wider" style={{ fontFamily: "'Lexend', sans-serif" }}>
                {t('editor.activeColor')} ({editingPalette.colors.length})
              </h3>
              <div className="flex gap-2 flex-wrap">
                {editingPalette.colors.map((color) => (
                  <div key={color.id} className="relative group">
                    <div
                      className="w-10 h-10 rounded-full shadow-inner border border-black/10"
                      style={{ backgroundColor: color.hex }}
                      title={`${color.name} (${color.hex})`}
                    />
                    <button
                      onClick={() => handleRemoveColorFromPalette(color.id)}
                      className="absolute -top-1 -right-1 w-5 h-5 bg-[#BA1A1A] text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </div>
                ))}
                {editingPalette.colors.length === 0 && (
                  <span className="text-xs text-[#8E706E]">{t('settings.noColors')}</span>
                )}
              </div>
            </div>

            {/* Available Colors */}
            <div>
              <h3 className="text-xs font-semibold text-[#5A403F] mb-3 uppercase tracking-wider" style={{ fontFamily: "'Lexend', sans-serif" }}>
                {t('editor.palette')}
              </h3>
              <div className="grid grid-cols-8 gap-2">
                {searchBeadColors('').map((color) => {
                  const isAdded = editingPalette.colors.some((c) => c.hex.toUpperCase() === color.hex.toUpperCase())
                  return (
                    <button
                      key={color.id}
                      onClick={() => !isAdded && handleAddColorToPalette(color)}
                      disabled={isAdded}
                      className={`w-10 h-10 rounded-full shadow-inner border-2 transition-all ${
                        isAdded
                          ? 'border-[#B4252D] opacity-40 cursor-not-allowed'
                          : 'border-transparent hover:border-white/50 hover:scale-110 cursor-pointer'
                      }`}
                      style={{ backgroundColor: color.hex }}
                      title={`${color.name} (${color.hex})`}
                    />
                  )
                })}
              </div>
            </div>

            <div className="flex gap-3 mt-8 justify-end">
              <button onClick={() => setEditingPalette(null)} className="px-6 py-2 rounded-xl bg-[#FF5C5C] text-white font-semibold bead-shadow inner-glow hover:brightness-110 active:translate-y-[2px] active:shadow-none transition-all">
                {t('common.confirm')}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Delete Palette Confirmation Dialog */}
      {deletePaletteTarget && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50" onClick={() => setDeletePaletteTarget(null)}>
          <div className="bg-white rounded-2xl p-8 w-full max-w-sm shadow-xl" onClick={(e) => e.stopPropagation()}>
            <h2 className="text-xl font-bold text-[#191C1E] mb-3" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
              {t('settings.deletePalette.title')}
            </h2>
            <p className="text-base text-[#5A403F] mb-6" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
              {t('settings.deletePalette.message')}
            </p>
            <div className="flex gap-3 justify-end">
              <button onClick={() => setDeletePaletteTarget(null)} className="px-6 py-2 rounded-xl text-[#5A403F] font-semibold hover:bg-[#ECEEF1] transition-colors">
                {t('common.cancel')}
              </button>
              <button onClick={() => handleDeletePalette(deletePaletteTarget)} className="px-6 py-2 rounded-xl bg-[#BA1A1A] text-white font-semibold hover:brightness-110 transition-all">
                {t('common.delete')}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
