import { useTranslation } from 'react-i18next'

function SectionHeading({ title, titleKey, subtitle, subtitleKey, accentClass }) {
  const { t } = useTranslation()
  const resolvedTitle = title ?? (titleKey ? t(titleKey) : '')
  const resolvedSubtitle = subtitle ?? (subtitleKey ? t(subtitleKey) : '')
  return (
    <div className="mb-8">
      <h2 className="text-3xl md:text-4xl font-bold tracking-tight">{resolvedTitle}</h2>
      <div className={`mt-2 h-[3px] w-16 rounded ${accentClass ?? 'bg-[var(--text)]/20'}`} />
      {resolvedSubtitle ? (
        <p className="mt-2 text-[var(--muted)] max-w-2xl">{resolvedSubtitle}</p>
      ) : null}
    </div>
  )
}

export default SectionHeading


