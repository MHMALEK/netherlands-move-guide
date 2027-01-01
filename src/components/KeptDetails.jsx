import { useVisitState } from '../hooks/useVisitState'
import Fold from './Fold'

/** A closed part that is still open when the reader comes back to the page. */
function KeptDetails({ name, ...fold }) {
  const [open, setOpen] = useVisitState(`details.${name}`, false)
  return <Fold open={open} onToggle={(event) => setOpen(event.currentTarget.open)} {...fold} />
}

export default KeptDetails
