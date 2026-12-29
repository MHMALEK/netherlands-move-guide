import StoredCollection from '../components/StoredCollection'
import { WORDS } from '../content/words'

function Words() {
  return (
    <StoredCollection
      place="words"
      title="Words on Dutch letters"
      intro="Terms that show up on Dutch letters. Each one points at the official page. Amounts and who qualifies stay there."
      items={WORDS}
    />
  )
}

export default Words
