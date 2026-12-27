import type { Lesson } from '../types/lesson.types'

export function createLesson(overrides: Partial<Lesson> = {}): Lesson {
  return {
    topicSlug: 'present-simple',
    intro: 'Test intro',
    timeExpressions: ['always'],
    rules: ['Test rule.'],
    sections: [{ title: 'Section title', examples: [{ kind: 'positive', text: 'I go to work.' }] }],
    ...overrides,
  }
}
