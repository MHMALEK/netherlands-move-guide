import { Plus, X } from 'lucide-react'
import { useState } from 'react'
import { addOwnTask, readOwnTasks, removeOwnTask, toggleOwnTask, writeOwnTasks } from '../content/ownTasks'
import { useLocale } from '../contexts/LocaleContext'
import { trackEvent } from '../utils/analytics'
import { useTranslations } from '../utils/translations'
import TaskCheckbox from './TaskCheckbox'

function OwnTasks() {
  const { language } = useLocale()
  const t = useTranslations(language)
  const [tasks, setTasks] = useState(readOwnTasks)
  const [text, setText] = useState('')

  const save = (next) => {
    writeOwnTasks(next)
    setTasks(next)
  }
  const add = (event) => {
    event.preventDefault()
    const next = addOwnTask(tasks, text, `${Date.now()}`)
    if (next === tasks) return
    save(next)
    setText('')
    trackEvent('own_task_added')
  }

  return (
    <section aria-labelledby="own-tasks" className="ph-no-capture mt-10">
      <h2 id="own-tasks" className="text-lg font-bold">
        {t('ownTitle')}
      </h2>
      <div className="panel mt-3">
        <ul>
          {tasks.map((task) => (
            <li key={task.id} className="flex items-start border-b border-gray-200">
              <TaskCheckbox
                checked={task.done}
                onChange={() => save(toggleOwnTask(tasks, task.id))}
                label={t('markDone').replace('{task}', task.text)}
              />
              <span
                dir="auto"
                className={`min-w-0 flex-1 break-words py-3 font-medium leading-6 ${task.done ? 'text-gray-500 line-through' : ''}`}
              >
                {task.text}
              </span>
              <button
                type="button"
                onClick={() => save(removeOwnTask(tasks, task.id))}
                aria-label={t('ownRemove').replace('{task}', task.text)}
                className="flex size-12 shrink-0 items-center justify-center text-gray-500 hover:text-gray-950"
              >
                <X className="size-5" aria-hidden />
              </button>
            </li>
          ))}
        </ul>
        <form onSubmit={add} className="flex items-center">
          <span className="flex size-12 shrink-0 items-center justify-center text-sign">
            <Plus className="size-6" aria-hidden />
          </span>
          <input
            value={text}
            onChange={(event) => setText(event.target.value)}
            placeholder={t('ownPlaceholder')}
            aria-label={t('ownPlaceholder')}
            maxLength={200}
            autoComplete="off"
            enterKeyHint="done"
            className="h-12 min-w-0 flex-1 bg-transparent text-base outline-none placeholder:text-gray-600 focus-visible:outline-none"
          />
          {text.trim() ? (
            <button type="submit" className="min-h-11 shrink-0 px-3 text-sm font-semibold text-sign">
              {t('ownAdd')}
            </button>
          ) : null}
        </form>
      </div>
      <p className="mt-2 text-sm text-gray-600">{t('ownPrivacy')}</p>
    </section>
  )
}

export default OwnTasks
