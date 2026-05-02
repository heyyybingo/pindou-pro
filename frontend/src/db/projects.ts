import { getDB } from './index'
import type { Project, Palette } from '../types'

function generateId(): string {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 8)
}

function createDefaultPalette(): Palette {
  return {
    id: generateId(),
    name: 'Default',
    colors: [],
  }
}

export async function getAllProjects(): Promise<Project[]> {
  const db = await getDB()
  const projects = await db.getAll('projects')
  return projects.sort((a, b) => b.updatedAt - a.updatedAt)
}

export async function getProject(id: string): Promise<Project | undefined> {
  const db = await getDB()
  return db.get('projects', id)
}

export async function createProject(name: string, defaultPixelSize: number = 10): Promise<Project> {
  const db = await getDB()
  const now = Date.now()
  const project: Project = {
    id: generateId(),
    name,
    defaultPixelSize,
    palettes: [createDefaultPalette()],
    createdAt: now,
    updatedAt: now,
  }
  await db.put('projects', project)
  return project
}

export async function updateProject(project: Project): Promise<void> {
  const db = await getDB()
  await db.put('projects', { ...project, updatedAt: Date.now() })
}

export async function deleteProject(id: string): Promise<void> {
  const db = await getDB()
  const tx = db.transaction(['projects', 'images'], 'readwrite')
  await tx.objectStore('projects').delete(id)
  const images = await tx.objectStore('images').index('by-project').getAllKeys(id)
  for (const imageId of images) {
    await tx.objectStore('images').delete(imageId)
  }
  await tx.done
}
