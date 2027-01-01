import { inLanguage } from '../content/usefulPages'
import { ARRIVAL_DEADLINES, datesForArrival, formatDate, localToday, readArrival } from '../content/personalDeadlines'
import { useLocale } from '../contexts/LocaleContext'
import { useDevice } from '../hooks/useDevice'
import { useTranslations } from '../utils/translations'
import { OutsideLink } from './Entry'
import LinkedText from './LinkedText'
import MainButton from './MainButton'
import { Row, When } from './TaskRow'

/** One moment: its name and when it is due. What to do about it opens under it, with one button. */
function Moment({ item, deadline, open, onToggle }) {
  const { language } = useLocale()
  const t = useTranslations(language)
  return (
    <Row
      id={item.id}
      title={inLanguage(item.title, language)}
      due={
        <When official={Boolean(item.official || deadline)}>
          {inLanguage(item.when ?? deadline.when, language)}
          {deadline?.dueDate ? ` (${formatDate(deadline.dueDate, language)})` : ''}
        </When>
      }
      open={open}
      onToggle={onToggle}
    >
      <p className="leading-relaxed text-gray-700">
        <LinkedText>{inLanguage(item.text, language)}</LinkedText>
      </p>
      {item.who ? (
        <p className="mt-2 text-sm leading-relaxed text-gray-600">
          <span className="font-semibold">{t('afterMovingWho')}</span> <LinkedText>{inLanguage(item.who, language)}</LinkedText>
        </p>
      ) : null}
      <div className="mt-3 flex flex-col items-start gap-1">
        {item.see ? <MainButton to={item.see.href}>{inLanguage(item.see.title, language)}</MainButton> : null}
        {item.see ? (
          <OutsideLink href={item.link.url}>{inLanguage(item.link.title, language)}</OutsideLink>
        ) : (
          <MainButton href={item.link.url}>{inLanguage(item.link.title, language)}</MainButton>
        )}
      </div>
    </Row>
  )
}

/** Moments of the timeline for everyone, to read and not to tick. */
function Moments({ items, openIds, onToggle }) {
  const arrival = useDevice(readArrival)
  const deadlines = arrival ? datesForArrival(arrival, localToday()) : ARRIVAL_DEADLINES
  return items.map((item) => (
    <Moment key={item.id} item={item} deadline={deadlines.find(({ id }) => id === item.deadline)} open={openIds.includes(item.id)} onToggle={() => onToggle(item.id)} />
  ))
}

export default Moments
