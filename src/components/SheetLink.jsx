import { Link, useLocation, useNavigate } from 'react-router-dom'
import { sheetFor } from '../content/sheets'

/**
 * A link that opens a short answer over the page instead of leaving it (see AnswerSheet.jsx). Any other address is a plain link.
 * It is a real link too, for a new tab and for search engines. Back closes the sheet.
 */
function SheetLink({ to, onClick, children, ...props }) {
  const navigate = useNavigate()
  const { pathname, search, hash, state } = useLocation()
  const opens = Boolean(sheetFor(to))
  return (
    <Link
      to={to}
      {...props}
      aria-haspopup={opens ? 'dialog' : undefined}
      onClick={(event) => {
        onClick?.(event)
        if (!opens || event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
        event.preventDefault()
        navigate({ pathname, search, hash }, { state: { sheet: to, sheets: (state?.sheets ?? 0) + 1 } })
      }}
    >
      {children}
    </Link>
  )
}

export default SheetLink
