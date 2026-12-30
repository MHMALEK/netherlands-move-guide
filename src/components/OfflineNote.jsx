import { WifiOff } from 'lucide-react'
import { useLocale } from '../contexts/LocaleContext'
import { useTranslations } from '../utils/translations'
import { useOnline } from '../utils/webApp'

function OfflineNote() {
  const { language } = useLocale()
  const t = useTranslations(language)
  const online = useOnline()
  return (
    <div role="status" className="no-print safe-x bg-due-tint text-gray-950">
      {online ? null : (
        <p className="mx-auto flex max-w-2xl items-center gap-2.5 px-4 py-2.5 text-sm font-medium sm:px-6">
          <WifiOff className="size-5 shrink-0" aria-hidden />
          {t('offlineNote')}
        </p>
      )}
    </div>
  )
}

export default OfflineNote
