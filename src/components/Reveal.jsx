import { useState } from 'react'

/** Content that opens and closes in place. It is always in the page, hidden while closed, so that search engines read it too. */
function Reveal({ id, open, children }) {
  const [atRest, setAtRest] = useState(open)
  if (!open && atRest) setAtRest(false)

  return (
    <div
      id={id}
      className="reveal"
      data-open={open}
      data-rest={atRest}
      onTransitionEnd={(event) => {
        if (event.target !== event.currentTarget || event.propertyName !== 'grid-template-rows') return
        if (open) setAtRest(true)
      }}
    >
      <div>{children}</div>
    </div>
  )
}

export default Reveal
