import AOS from 'aos'
import { useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { fakeData } from '../../data/fakeData'
import SectionHeading from '../SectionHeading'

function Projects() {
  const { i18n, t } = useTranslation()
  const items = fakeData[i18n.language]?.projects ?? t('projects.items', { returnObjects: true })
  useEffect(() => { AOS.init({ duration: 700, once: true }) }, [])
  return (
    <section data-aos="fade-up">
      <div className="rounded-3xl bg-[var(--secondary)] text-[var(--text)] p-8 ring-1 ring-[var(--border-color)]/60">
        <SectionHeading accentClass="bg-[var(--text)]/40" title={fakeData[i18n.language]?.projectsTitle} />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {items.map((p, idx) => (
          <div key={idx} className="group rounded-2xl p-5 bg-black/5 dark:bg-white/5 shadow-md hover:shadow-lg transition relative overflow-hidden">
            <div className="absolute h-full inset-0 rounded-2xl ring-1 ring-transparent group-hover:ring-[var(--text)]/20 transition" />
            <div className="rounded-xl overflow-hidden mb-4 aspect-[16/10]">
              {p.image ? (
                <img src={p.image} alt={p.title} className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform" />
              ) : (
                <div className="w-full h-full bg-gradient-to-br from-[var(--secondary)] to-[var(--primary)]" />
              )}
            </div>
            <div className="text-xs uppercase tracking-wide text-[var(--muted)]">{p.tag}</div>
            <h3 className="font-semibold text-lg">{p.title}</h3>
            <p className="text-[var(--muted)] mt-1">{p.desc}</p>
          </div>
        ))}
        </div>
      </div>
    </section>
  )
}

export default Projects


