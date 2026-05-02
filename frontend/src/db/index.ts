import { openDB, type IDBPDatabase } from 'idb'
import type { Project, ProjectImage } from '../types'

const DB_NAME = 'beadcraft'
const DB_VERSION = 1

interface BeadCraftDB {
  projects: {
    key: string
    value: Project
  }
  images: {
    key: string
    value: ProjectImage
    indexes: { 'by-project': string }
  }
}

let dbPromise: Promise<IDBPDatabase<BeadCraftDB>> | null = null

function getDB() {
  if (!dbPromise) {
    dbPromise = openDB<BeadCraftDB>(DB_NAME, DB_VERSION, {
      upgrade(db) {
        if (!db.objectStoreNames.contains('projects')) {
          db.createObjectStore('projects', { keyPath: 'id' })
        }
        if (!db.objectStoreNames.contains('images')) {
          const imageStore = db.createObjectStore('images', { keyPath: 'id' })
          imageStore.createIndex('by-project', 'projectId')
        }
      },
    })
  }
  return dbPromise
}

export { getDB }
