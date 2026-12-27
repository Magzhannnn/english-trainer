import type { Lesson } from '../types/lesson.types'
import { isLesson } from './isLesson'

export async function loadLesson(slug: string): Promise<Lesson | undefined> {
  let data: unknown

  try {
    const module = await import(`../content/${slug}.json`)
    data = module.default
  } catch {
    return undefined
  }

  if (!isLesson(data)) {
    console.error(`Invalid lesson data: ${slug}`, data)
    return undefined
  }

  return data
}
