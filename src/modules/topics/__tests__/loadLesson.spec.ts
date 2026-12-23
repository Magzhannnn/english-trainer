import { describe, expect, it } from 'vitest'
import { loadLesson } from '../utils/loadLesson'

describe('loadLesson', () => {
  it('returns lesson for existing slug', async () => {
    const slug = 'present-simple'

    const result = await loadLesson(slug)

    // expect(result.topicSlug).toEqual('present-simple') // это я сделал
    expect(result).toMatchObject({ topicSlug: 'present-simple' }) // это твое
  })

  it('returns undefined for unknown slug', async () => {
    const slug = 'abracadabra'

    const result = await loadLesson(slug)

    expect(result).toBeUndefined()
  })
})
