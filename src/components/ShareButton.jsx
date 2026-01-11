import { useState } from 'react'
import { useLocale } from '../contexts/LocaleContext'
import { useTranslations } from '../utils/translations'

function ShareButton({ sectionId, sectionTitle }) {
  const { language, isRTL } = useLocale()
  const t = useTranslations(language)
  const [copied, setCopied] = useState(false)

  const shareUrl = `${window.location.origin}${window.location.pathname}#${sectionId}`

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: sectionTitle,
          text: t('shareText').replace('{section}', sectionTitle),
          url: shareUrl,
        })
      } catch (err) {
        // User cancelled or error occurred
        if (err.name !== 'AbortError') {
          console.error('Error sharing:', err)
        }
      }
    } else {
      // Fallback: Copy to clipboard
      navigator.clipboard.writeText(shareUrl).then(() => {
        setCopied(true)
        setTimeout(() => setCopied(false), 2000)
      })
    }
  }

  return (
    <button
      onClick={handleShare}
      className={`
        flex items-center gap-2 px-3 py-2 rounded-lg
        text-sm font-medium transition-all duration-200
        bg-gray-100 hover:bg-gray-200 text-gray-700
        active:scale-95 touch-manipulation
        ${isRTL ? 'flex-row-reverse' : 'flex-row'}
      `}
      aria-label={t('share')}
    >
      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
      </svg>
      <span>{copied ? t('copied') : t('share')}</span>
    </button>
  )
}

export default ShareButton

