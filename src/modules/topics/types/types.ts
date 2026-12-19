import type { LEVELS } from '../constant'

export type TopicLevel = (typeof LEVELS)[number]

export interface Topic {
  slug: string
  title: string
  level: TopicLevel
}

export interface TopicGroup {
  level: TopicLevel
  topics: Topic[]
}
