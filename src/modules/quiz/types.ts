import type { QUESTION_TYPES } from './constant'

export type QuestionType = (typeof QUESTION_TYPES)[number]

interface BaseQuestion {
  id: string
  text: string
}

export interface ChoiceOption {
  id: string
  text: string
  isCorrect: boolean
}

export interface ChoiceQuestion extends BaseQuestion {
  type: 'choice'
  options: ChoiceOption[]
}

export interface InputQuestion extends BaseQuestion {
  type: 'input'
  answers: string[]
}

export type Question = ChoiceQuestion | InputQuestion
