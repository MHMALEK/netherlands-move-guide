import { SUBJECTS, subjectPath } from '../content/subjects'
import { inLanguage } from '../content/usefulPages'
import { useLocale } from '../contexts/LocaleContext'
import Pictogram from './Pictogram'
import PictureLink from './PictureLink'

/** The six subjects as large buttons, two next to each other on a phone. */
function SubjectTiles() {
  const { language } = useLocale()
  return (
    <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
      {SUBJECTS.map(({ id, picture, short }) => (
        <li key={id}>
          <PictureLink
            to={subjectPath(id)}
            className="press panel group flex h-full min-h-28 touch-manipulation flex-col items-start justify-between gap-3 !p-4 font-semibold leading-snug hover:text-sign"
          >
            <Pictogram name={picture} className="size-10" />
            {inLanguage(short, language)}
          </PictureLink>
        </li>
      ))}
    </ul>
  )
}

export default SubjectTiles
