import { describe, expect, it } from 'vitest'
import { createChoiceQuestion, createInputQuestion } from './factories'
import { checkAnswer } from '../utils/checkAnswer'

describe('check answer with choice question', () => {
  const choiceQuestion = createChoiceQuestion()

  it('returns true for the correct option', () => {
    expect(checkAnswer(choiceQuestion, 'b')).toBe(true)
  })

  it('returns false for a wrong option id', () => {
    expect(checkAnswer(choiceQuestion, 'a')).toBe(false)
  })

  it('returns false for an unknown option id', () => {
    expect(checkAnswer(choiceQuestion, 'z')).toBe(false)
  })
})

describe('check answer with input question', () => {
  const inputQuestion = createInputQuestion()

  it('returns true for an accepted answer', () => {
    expect(checkAnswer(inputQuestion, 'watched')).toBe(true)
  })

  it('ignores spaces and letter case', () => {
    expect(checkAnswer(inputQuestion, ' Watched ')).toBe(true)
  })

  it('returns false for a wrong answer', () => {
    expect(checkAnswer(inputQuestion, 'watch')).toBe(false)
  })

  it('ignores letter case in accepted answers', () => {
    const question = createInputQuestion({ answers: ['Watched'] })
    expect(checkAnswer(question, 'watched')).toBe(true)
  })
})

describe('check answer with second input question', () => {
  const inputQuestion = createInputQuestion({
    text: 'I ___ (not / go) to the gym yesterday.',
    answers: ["didn't go", 'did not go'],
  })

  it('accepts any of the answers', () => {
    expect(checkAnswer(inputQuestion, 'did not go')).toBe(true)
  })
})
