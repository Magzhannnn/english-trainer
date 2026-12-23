import type { Lesson } from '../types/lesson.types'

export async function loadLesson(slug: string): Promise<Lesson | undefined> {
  try {
    const result = await import(`../content/${slug}.json`)

    return result.default as Lesson //TODO: validate
  } catch {
    return undefined
  }
}
