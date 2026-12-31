import { useState } from 'react'

/** Content that opens and closes in place. It stays in the page until it is closed, so closing can be seen too. */
function Reveal({ id, open, children }) {
  const [shown, setShown] = useState(open)
  const [atRest, setAtRest] = useState(open)
  if (open && !shown) setShown(true)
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
        else setShown(false)
      }}
    >
      <div>{shown ? children : null}</div>
    </div>
  )
}

export default Reveal
