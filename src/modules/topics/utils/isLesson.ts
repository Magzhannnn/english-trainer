import { SENTENCE_KINDS } from '../constant'
import type { Example, Lesson, Section, SentenceKind } from '../types/lesson.types'

function isObject(value: unknown): value is object {
  return typeof value === 'object' && value !== null
}

function isStringArray(value: unknown): value is string[] {
  return Array.isArray(value) && value.every((item) => typeof item === 'string')
}

function isSentenceKind(value: unknown): value is SentenceKind {
  return typeof value === 'string' && (SENTENCE_KINDS as readonly string[]).includes(value)
}

function isExample(value: unknown): value is Example {
  return (
    isObject(value) &&
    'text' in value &&
    typeof value.text === 'string' &&
    'kind' in value &&
    isSentenceKind(value.kind)
  )
}

function isSection(value: unknown): value is Section {
  return (
    isObject(value) &&
    'title' in value &&
    typeof value.title === 'string' &&
    'examples' in value &&
    Array.isArray(value.examples) &&
    value.examples.every(isExample)
  )
}

export function isLesson(value: unknown): value is Lesson {
  return (
    isObject(value) &&
    'topicSlug' in value &&
    typeof value.topicSlug === 'string' &&
    'intro' in value &&
    typeof value.intro === 'string' &&
    'timeExpressions' in value &&
    isStringArray(value.timeExpressions) &&
    'rules' in value &&
    isStringArray(value.rules) &&
    'sections' in value &&
    Array.isArray(value.sections) &&
    value.sections.every(isSection)
  )
}
