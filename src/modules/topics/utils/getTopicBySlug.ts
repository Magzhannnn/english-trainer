import type { Topic } from '../types/types'

export function getTopicBySlug(slug: string, topics: Topic[]): Topic | undefined {
  return topics.find((topic) => topic.slug === slug)
}
