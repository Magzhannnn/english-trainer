import { describe, expect, it } from 'vitest'
import { createLesson } from './factories'
import { isLesson } from '../utils/isLesson'

describe('isLesson', () => {
  it('returns true for a valid lesson', () => {
    const lesson = createLesson()

    expect(isLesson(lesson)).toBe(true)
  })

  it('returns false for an unknown kind', () => {
    const lesson = {
      ...createLesson(),
      sections: [
        {
          title: 'Section title 1',
          examples: [
            {
              kind: 'positiv',
              text: 'I go to work every day.',
            },
          ],
        },
      ],
    }

    expect(isLesson(lesson)).toBe(false)
  })

  it('returns false without rules', () => {
    const { rules: _rules, ...restLesson } = createLesson()

    expect(isLesson(restLesson)).toBe(false)
  })

  it('returns false for non-objects', () => {
    expect(isLesson(null)).toBe(false)

    expect(isLesson('lesson')).toBe(false)
  })
})
