import { flushSync } from 'react-dom'
import { Link, useNavigate } from 'react-router-dom'

const wantsNewTab = (event) => event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey
const wantsCalm = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

/**
 * A link with a picture in it. The picture moves to its place on the page that opens, so it is clear what was opened.
 * Without a picture, in a browser that cannot do this, or for a reader who wants no motion, it is a plain link.
 */
function PictureLink({ to, state, onClick, children, ...props }) {
  const navigate = useNavigate()
  const open = (event) => {
    onClick?.(event)
    const picture = event.currentTarget.querySelector('.pictogram')
    if (event.defaultPrevented || wantsNewTab(event) || !picture || !document.startViewTransition || wantsCalm()) return
    // The search panel lies over the page and closes by itself.
    if (event.currentTarget.closest('dialog')) return
    event.preventDefault()
    // One picture can move at a time: the one that was tapped, not the one of this page.
    document.querySelectorAll('.page-picture').forEach((other) => other.style.setProperty('view-transition-name', 'none'))
    picture.style.setProperty('view-transition-name', 'page-picture')
    const transition = document.startViewTransition(() => {
      flushSync(() => navigate(to, { state }))
      picture.style.removeProperty('view-transition-name')
    })
    // A second tap skips the motion. The page still opens.
    transition.ready.catch(() => {})
  }
  return (
    <Link to={to} state={state} onClick={open} {...props}>
      {children}
    </Link>
  )
}

export default PictureLink
