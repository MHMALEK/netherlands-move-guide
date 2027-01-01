import SheetLink from './SheetLink'

/** A question with its answer in one line. The rest opens over the page. */
function QuestionRow({ to, title, text }) {
  return (
    <li className="border-b border-gray-300 last:border-b-0">
      <SheetLink to={to} className="group block touch-manipulation py-3.5">
        <span className="block text-lg font-semibold leading-snug text-sign underline-offset-4 group-hover:underline">{title}</span>
        <span className="mt-0.5 block leading-relaxed text-gray-700">{text}</span>
      </SheetLink>
    </li>
  )
}

export default QuestionRow
