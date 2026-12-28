import { describe, expect, it } from 'vitest'
import { loadLesson } from '../utils/loadLesson'

describe('loadLesson', () => {
  it('returns present-simple lesson for existing slug', async () => {
    const slug = 'present-simple'

    const result = await loadLesson(slug)

    expect(result).toMatchObject({ topicSlug: 'present-simple' })
  })

  it('returns past-simple lesson for existing slug', async () => {
    const slug = 'past-simple'

    const result = await loadLesson(slug)

    expect(result).toMatchObject({ topicSlug: 'past-simple' })
  })

  it('returns undefined for unknown slug', async () => {
    const slug = 'abracadabra'

    const result = await loadLesson(slug)

    expect(result).toBeUndefined()
  })
})
