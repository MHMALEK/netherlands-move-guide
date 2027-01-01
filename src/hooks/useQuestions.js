import { useEffect, useRef, useState } from 'react'
import { useVisitState } from './useVisitState'

/**
 * The answers of a check. They stay in this tab and are never sent: put `ph-no-capture` around the page,
 * and its path in `withoutAnswers` of analyticsOptions.js.
 * Returns `[check, heading]`: `heading` is the ref for the heading of the question and of the answer, `change` opens a question again, `restart` starts from the beginning.
 */
export function useQuestions({ questionsFor, nextQuestion, withAnswer = (answers, id, value) => ({ ...answers, [id]: value }) }) {
  const [answers, setAnswers] = useVisitState('answers', {})
  const [editing, setEditing] = useState('')
  const heading = useRef(null)
  const moved = useRef(false)

  const questions = questionsFor(answers)
  const question = questions.find(({ id }) => id === editing) ?? nextQuestion(answers)
  const index = questions.findIndex(({ id }) => id === question?.id)
  const place = question?.id ?? 'result'

  // A new question or the answer: start reading there. Not on the first visit, that starts at the top of the page.
  useEffect(() => {
    if (!moved.current) return
    heading.current?.focus({ preventScroll: true })
    if (place === 'result' || heading.current?.getBoundingClientRect().top < 0) heading.current?.scrollIntoView({ block: 'start' })
  }, [place])

  const go = (id, next = answers) => {
    moved.current = true
    setAnswers(next)
    setEditing(id)
  }

  const check = {
    answers,
    questions,
    question,
    number: index + 1,
    answer: (value) => go('', withAnswer(answers, question.id, value)),
    back: index > 0 ? () => go(questions[index - 1].id) : null,
    change: (id) => go(id),
    restart: () => go('', {}),
  }
  return [check, heading]
}
