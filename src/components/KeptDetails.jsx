import { useVisitState } from '../hooks/useVisitState'

/** `<details>` that is still open when the reader comes back to the page. */
function KeptDetails({ name, summary, summaryClass, children }) {
  const [open, setOpen] = useVisitState(`details.${name}`, false)
  return (
    <details open={open} onToggle={(event) => setOpen(event.currentTarget.open)}>
      <summary className={summaryClass}>{summary}</summary>
      {children}
    </details>
  )
}

export default KeptDetails
