import { LEVELS } from '../constant'
import type { Topic, TopicGroup } from '../types/types'

export function getTopicGroups(topics: Topic[]): TopicGroup[] {
  return LEVELS.map((level) => ({
    level,
    topics: topics.filter((topic) => topic.level === level),
  })).filter((group) => group.topics.length > 0)
}
