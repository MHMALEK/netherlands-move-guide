import { useEffect, useLayoutEffect, useRef } from 'react'
import { useLocation, useNavigationType } from 'react-router-dom'
import { openingPlace, readVisit, writeVisit } from '../content/visitMemory'

const GIVE_UP_MS = 4000

/** New pages open at the top, Back and the tabs open where the page was left, `#entry` opens at that entry. */
function PagePlace() {
  const { key, pathname, hash, state } = useLocation()
  const isReturn = useNavigationType() === 'POP' || state?.keepPlace === true
  const settling = useRef(false)
  const isSheet = Boolean(state?.sheet)
  const before = useRef(null)

  useEffect(() => {
    window.history.scrollRestoration = 'manual'
  }, [])

  useLayoutEffect(() => {
    // A sheet opens and closes over the page, so the page stays where it is.
    const stays = before.current?.pathname === pathname && (isSheet || before.current.isSheet)
    before.current = { pathname, isSheet }
    const place = openingPlace({ isReturn, savedTop: readVisit(pathname, 'top'), hash })
    const started = Date.now()
    let timer = 0
    let calm = 0
    settling.current = true
    // What opens on arrival opens at once, so the place does not move away again.
    document.documentElement.dataset.settling = ''
    const rest = () => {
      settling.current = false
      window.clearTimeout(calm)
      calm = window.setTimeout(() => delete document.documentElement.dataset.settling, 300)
    }

    // Steps come from the network, so the page can be too short at first.
    const settle = () => {
      let there
      if (place.id) {
        const element = document.getElementById(place.id)
        // Inside a part that is still closed: that part opens first.
        there = Boolean(element) && getComputedStyle(element).visibility !== 'hidden'
        if (there) element.scrollIntoView({ block: 'start' })
      } else {
        window.scrollTo(0, place.top)
        there = Math.abs(window.scrollY - place.top) < 2
      }
      if (there || Date.now() - started > GIVE_UP_MS) rest()
      else timer = window.setTimeout(settle, 50)
    }
    const stop = () => {
      window.clearTimeout(timer)
      rest()
    }
    if (stays) rest()
    else settle()

    const remember = () => {
      if (!settling.current) writeVisit(pathname, 'top', Math.round(window.scrollY))
    }
    // The reader's own scroll wins over ours.
    window.addEventListener('wheel', stop, { passive: true })
    window.addEventListener('touchmove', stop, { passive: true })
    window.addEventListener('keydown', stop)
    window.addEventListener('scroll', remember, { passive: true })
    return () => {
      stop()
      window.clearTimeout(calm)
      window.removeEventListener('wheel', stop)
      window.removeEventListener('touchmove', stop)
      window.removeEventListener('keydown', stop)
      window.removeEventListener('scroll', remember)
    }
  }, [key, pathname, hash, isReturn, isSheet])

  return null
}

export default PagePlace
