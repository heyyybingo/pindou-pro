import { create } from 'zustand'
import type { Project, ProjectImage, Palette } from '../types'
import * as projectDB from '../db/projects'
import * as imageDB from '../db/images'

interface ProjectState {
  projects: Project[]
  currentProject: Project | null
  currentImage: ProjectImage | null
  images: ProjectImage[]
  isLoading: boolean

  // Project actions
  loadProjects: () => Promise<void>
  loadProject: (id: string) => Promise<void>
  createProject: (name: string, defaultPixelSize?: number) => Promise<Project>
  updateProject: (project: Project) => Promise<void>
  deleteProject: (id: string) => Promise<void>

  // Image actions
  loadImages: (projectId: string) => Promise<void>
  loadImage: (id: string) => Promise<void>
  createImage: (projectId: string, name: string, description: string, originalSrc: string, pixelSize: number, pixels: import('../types').PixelData[][]) => Promise<ProjectImage>
  updateImage: (image: ProjectImage) => Promise<void>
  deleteImage: (id: string) => Promise<void>

  // Palette actions
  addPalette: (projectId: string, palette: Palette) => Promise<void>
  updatePalette: (projectId: string, palette: Palette) => Promise<void>
  deletePalette: (projectId: string, paletteId: string) => Promise<void>

  // Utility
  setCurrentProject: (project: Project | null) => void
  setCurrentImage: (image: ProjectImage | null) => void
}

export const useProjectStore = create<ProjectState>((set, get) => ({
  projects: [],
  currentProject: null,
  currentImage: null,
  images: [],
  isLoading: false,

  loadProjects: async () => {
    set({ isLoading: true })
    try {
      const projects = await projectDB.getAllProjects()
      set({ projects, isLoading: false })
    } catch {
      set({ isLoading: false })
    }
  },

  loadProject: async (id: string) => {
    set({ isLoading: true })
    try {
      const project = await projectDB.getProject(id)
      set({ currentProject: project ?? null, isLoading: false })
    } catch {
      set({ isLoading: false })
    }
  },

  createProject: async (name, defaultPixelSize = 10) => {
    const project = await projectDB.createProject(name, defaultPixelSize)
    set((state) => ({ projects: [project, ...state.projects] }))
    return project
  },

  updateProject: async (project) => {
    await projectDB.updateProject(project)
    set((state) => ({
      projects: state.projects.map((p) => (p.id === project.id ? { ...project, updatedAt: Date.now() } : p)),
      currentProject: state.currentProject?.id === project.id ? { ...project, updatedAt: Date.now() } : state.currentProject,
    }))
  },

  deleteProject: async (id) => {
    await projectDB.deleteProject(id)
    set((state) => ({
      projects: state.projects.filter((p) => p.id !== id),
      currentProject: state.currentProject?.id === id ? null : state.currentProject,
    }))
  },

  loadImages: async (projectId) => {
    const images = await imageDB.getImagesByProject(projectId)
    set({ images })
  },

  loadImage: async (id) => {
    const image = await imageDB.getImage(id)
    set({ currentImage: image ?? null })
  },

  createImage: async (projectId, name, description, originalSrc, pixelSize, pixels) => {
    const image = await imageDB.createImage(projectId, name, description, originalSrc, pixelSize, pixels)
    set((state) => ({ images: [image, ...state.images] }))
    return image
  },

  updateImage: async (image) => {
    await imageDB.updateImage(image)
    set((state) => ({
      images: state.images.map((i) => (i.id === image.id ? { ...image, updatedAt: Date.now() } : i)),
      currentImage: state.currentImage?.id === image.id ? { ...image, updatedAt: Date.now() } : state.currentImage,
    }))
  },

  deleteImage: async (id) => {
    await imageDB.deleteImage(id)
    set((state) => ({
      images: state.images.filter((i) => i.id !== id),
      currentImage: state.currentImage?.id === id ? null : state.currentImage,
    }))
  },

  addPalette: async (projectId, palette) => {
    const project = get().currentProject
    if (!project || project.id !== projectId) return
    const updated = { ...project, palettes: [...project.palettes, palette] }
    await get().updateProject(updated)
  },

  updatePalette: async (projectId, palette) => {
    const project = get().currentProject
    if (!project || project.id !== projectId) return
    const updated = {
      ...project,
      palettes: project.palettes.map((p) => (p.id === palette.id ? palette : p)),
    }
    await get().updateProject(updated)
  },

  deletePalette: async (projectId, paletteId) => {
    const project = get().currentProject
    if (!project || project.id !== projectId) return
    if (project.palettes.length <= 1) return
    const updated = {
      ...project,
      palettes: project.palettes.filter((p) => p.id !== paletteId),
    }
    await get().updateProject(updated)
  },

  setCurrentProject: (project) => set({ currentProject: project }),
  setCurrentImage: (image) => set({ currentImage: image }),
}))
