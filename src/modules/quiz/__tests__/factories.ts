import type { ChoiceQuestion, InputQuestion } from '../index'

export function createChoiceQuestion(overrides: Partial<ChoiceQuestion> = {}): ChoiceQuestion {
  return {
    id: 'choice_question',
    text: 'She ___ to work every day.',
    type: 'choice',
    options: [
      {
        id: 'a',
        text: 'go',
        isCorrect: false,
      },
      {
        id: 'b',
        text: 'goes',
        isCorrect: true,
      },
      {
        id: 'c',
        text: 'going',
        isCorrect: false,
      },
    ],
    ...overrides,
  }
}

export function createInputQuestion(overrides: Partial<InputQuestion> = {}): InputQuestion {
  return {
    id: 'input_question',
    text: 'I ___ (watch) a movie yesterday.',
    type: 'input',
    answers: ['watched'],
    ...overrides,
  }
}
