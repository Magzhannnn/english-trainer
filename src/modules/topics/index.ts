import type { Topic, TopicLevel } from './types/types'
import { getTopics } from './utils/getTopics'
import { getTopicGroups } from './utils/getTopicGroups'
import { getTopicBySlug } from './utils/getTopicBySlug'
import { loadLesson } from './utils/loadLesson'
import type { Lesson } from './types/lesson.types'
import LessonView from './components/LessonView.vue'

export {
  type Topic,
  type TopicLevel,
  type Lesson,
  getTopics,
  getTopicGroups,
  getTopicBySlug,
  loadLesson,
  LessonView,
}
