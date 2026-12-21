export type SentenceKind = 'positive' | 'negative' | 'question'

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
