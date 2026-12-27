import type { SENTENCE_KINDS } from '../constant'

export type SentenceKind = (typeof SENTENCE_KINDS)[number]

export interface Example {
  kind: SentenceKind
  text: string
}

export interface Section {
  title: string
  examples: Example[]
}

export interface Lesson {
  topicSlug: string
  intro: string
  timeExpressions: string[]
  rules: string[]
  sections: Section[]
}
