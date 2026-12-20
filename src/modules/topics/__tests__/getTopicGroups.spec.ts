import { describe, expect, it } from 'vitest'
import type { Topic } from '../types/types'
import { getTopicGroups } from '../utils/getTopicGroups'

describe('getTopicGroups', () => {
  const topics: Topic[] = [
    {
      slug: 'past-simple',
      title: 'Past Simple',
      level: 'elementary',
    },
    {
      slug: 'present-simple',
      title: 'Present Simple',
      level: 'beginner',
    },
    {
      slug: 'present-continuous',
      title: 'Present Continuous',
      level: 'beginner',
    },
  ]

  it('returns groups in level order', () => {
    const result = getTopicGroups(topics)

    const levels = result.map((group) => group.level)

    expect(levels).toEqual(['beginner', 'elementary'])
  })

  it('puts topics of the same level into one group', () => {
    const result = getTopicGroups(topics)

    const beginnerTopics = result[0]?.topics

    expect(beginnerTopics).toHaveLength(2)
  })

  it('skips levels without topics', () => {
    const result = getTopicGroups([
      {
        slug: 'past-simple',
        title: 'Past Simple',
        level: 'elementary',
      },
    ])

    const elementaryData = result[0]

    expect(elementaryData).toEqual({
      level: 'elementary',
      topics: [
        {
          slug: 'past-simple',
          title: 'Past Simple',
          level: 'elementary',
        },
      ],
    })
  })
})
