import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import LessonView from '../components/LessonView.vue'
import type { Lesson } from '../types/lesson.types'

function createLesson(overrides: Partial<Lesson> = {}): Lesson {
  return {
    topicSlug: 'present-simple',
    intro: 'Test intro',
    timeExpressions: ['always'],
    rules: ['Test rule.'],
    sections: [{ title: 'Section title', examples: [{ kind: 'positive', text: 'I go to work.' }] }],
    ...overrides,
  }
}

describe('LessonView', () => {
  it('renders lessonView component', () => {
    const lesson = createLesson({
      timeExpressions: ['time exp. 1', 'time exp. 2'],
      sections: [
        {
          title: 'Section title 1',
          examples: [
            {
              kind: 'positive',
              text: 'I go to work every day.',
            },
          ],
        },
        {
          title: 'Section title 2',
          examples: [
            {
              kind: 'positive',
              text: 'I am a software engineer.',
            },
          ],
        },
      ],
    })

    const wrapper = mount(LessonView, { props: { lesson } })

    const text = wrapper.text()

    expect(text).toContain('Test intro')
    expect(text).toContain('Section title 1')
    expect(text).toContain('Section title 2')
  })

  it('renders lessonView if time expressions is empty', () => {
    const lesson = createLesson({
      timeExpressions: [],
      sections: [
        {
          title: 'Section title 1',
          examples: [
            {
              kind: 'positive',
              text: 'I go to work every day.',
            },
          ],
        },
      ],
    })

    const wrapper = mount(LessonView, { props: { lesson } })

    expect(wrapper.text()).not.toContain('Time expressions')
  })
})
