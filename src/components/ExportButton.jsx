import { useLocale } from '../contexts/LocaleContext'
import { useTranslations } from '../utils/translations'

function ExportButton({ steps, phases }) {
  const { language, isRTL } = useLocale()
  const t = useTranslations(language)

  const exportToPDF = () => {
    // Create printable content
    const printWindow = window.open('', '_blank')
    const phaseOrder = phases.order || []
    
    let htmlContent = `
      <!DOCTYPE html>
      <html>
        <head>
          <title>${t('timeline')} - hometo.nl</title>
          <style>
            @media print {
              body { font-family: Arial, sans-serif; padding: 20px; }
              .phase { page-break-after: always; margin-bottom: 30px; }
              .item { margin-bottom: 15px; padding: 10px; border-bottom: 1px solid #eee; }
              h1 { color: #1f2937; }
              h2 { color: #3b82f6; margin-top: 20px; }
              .deadline { color: #f59e0b; font-weight: bold; }
              .warning { background: #fef3c7; padding: 10px; border-radius: 5px; margin: 10px 0; }
              .tip { background: #dbeafe; padding: 10px; border-radius: 5px; margin: 10px 0; }
            }
          </style>
        </head>
        <body>
          <h1>${t('timeline')} - hometo.nl</h1>
          <p>${new Date().toLocaleDateString(language === 'fa' ? 'fa-IR' : language === 'fr' ? 'fr-FR' : 'en-US')}</p>
    `
    
    phaseOrder.forEach(phaseId => {
      const phaseInfo = phases.byId[phaseId]
      if (!phaseInfo) return
      
      const phaseSteps = steps.filter(step => step.phase === phaseId)
      if (phaseSteps.length === 0) return
      
      htmlContent += `<div class="phase"><h2>${phaseInfo.title}</h2>`
      
      phaseSteps.forEach((step, index) => {
        htmlContent += `
          <div class="item">
            <h3>${index + 1}. ${step.title}</h3>
            ${step.deadline ? `<p class="deadline"><strong>Deadline:</strong> ${step.deadline}</p>` : ''}
            ${step.summary ? `<p>${step.summary}</p>` : ''}
            ${step.warning ? `<div class="warning"><strong>Warning:</strong> ${step.warning}</div>` : ''}
            ${step.tip ? `<div class="tip"><strong>${t('tipForImmigrants')}:</strong> ${step.tip}</div>` : ''}
          </div>
        `
      })
      
      htmlContent += `</div>`
    })
    
    htmlContent += `</body></html>`
    
    printWindow.document.write(htmlContent)
    printWindow.document.close()
    printWindow.focus()
    setTimeout(() => {
      printWindow.print()
    }, 250)
  }

  return (
    <button
      onClick={exportToPDF}
      className={`
        flex items-center gap-2 px-4 py-2 rounded-lg
        text-sm font-medium transition-all duration-200
        bg-green-100 hover:bg-green-200 text-green-700
        active:scale-95 touch-manipulation
        ${isRTL ? 'flex-row-reverse' : 'flex-row'}
      `}
      aria-label={t('exportChecklist')}
    >
      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
      </svg>
      <span>{t('exportChecklist')}</span>
    </button>
  )
}

export default ExportButton

