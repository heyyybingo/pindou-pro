import { getDB } from './index'
import type { ProjectImage, PixelData } from '../types'

function generateId(): string {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 8)
}

export async function getImagesByProject(projectId: string): Promise<ProjectImage[]> {
  const db = await getDB()
  const images = await db.getAllFromIndex('images', 'by-project', projectId)
  return images.sort((a, b) => b.updatedAt - a.updatedAt)
}

export async function getImage(id: string): Promise<ProjectImage | undefined> {
  const db = await getDB()
  return db.get('images', id)
}

export async function createImage(
  projectId: string,
  name: string,
  description: string,
  originalSrc: string,
  pixelSize: number,
  pixels: PixelData[][],
): Promise<ProjectImage> {
  const db = await getDB()
  const now = Date.now()
  const image: ProjectImage = {
    id: generateId(),
    projectId,
    name,
    description,
    originalSrc,
    pixelSize,
    pixels,
    createdAt: now,
    updatedAt: now,
  }
  await db.put('images', image)
  return image
}

export async function updateImage(image: ProjectImage): Promise<void> {
  const db = await getDB()
  await db.put('images', { ...image, updatedAt: Date.now() })
}

export async function deleteImage(id: string): Promise<void> {
  const db = await getDB()
  await db.delete('images', id)
}
