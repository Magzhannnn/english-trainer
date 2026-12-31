import type { ChoiceQuestion, InputQuestion, Question, QuestionType } from '../types'

function normalizeText(text: string): string {
  return text.trim().toLowerCase()
}

function checkChoice(question: ChoiceQuestion, answer: string): boolean {
  return question.options.find((item) => item.id === answer)?.isCorrect ?? false
}

function checkInput(question: InputQuestion, answer: string): boolean {
  const normalizedAnswer = normalizeText(answer)
  return question.answers.some((item) => normalizeText(item) === normalizedAnswer)
}

type Checkers = {
  [K in QuestionType]: (question: Extract<Question, { type: K }>, answer: string) => boolean
}

const checkers: Checkers = {
  choice: checkChoice,
  input: checkInput,
}

export function checkAnswer(question: Question, answer: string): boolean {
  const check = checkers[question.type] as (q: Question, a: string) => boolean
  return check(question, answer)
}
