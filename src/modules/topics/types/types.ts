export type TopicLevel =
  | 'beginner'
  | 'elementary'
  | 'pre-intermediate'
  | 'intermediate'
  | 'upper-intermediate'
  | 'advanced'

export interface Topic {
  slug: string
  title: string
  level: TopicLevel
}
