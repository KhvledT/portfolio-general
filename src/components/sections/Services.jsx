import AOS from 'aos'
import { useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { fakeData } from '../../data/fakeData'
import SectionHeading from '../SectionHeading'

function Services() {
  const { i18n, t } = useTranslation()
  const items = fakeData[i18n.language]?.services ?? t('services.list', { returnObjects: true })
  useEffect(() => { AOS.init({ duration: 700, once: true }) }, [])
  return (
    <section data-aos="fade-up" className="">
      <div className="rounded-3xl bg-[var(--secondary)] text-[var(--text)] p-8 ring-1 ring-[var(--border-color)]/60">
        <SectionHeading accentClass="bg-[var(--text)]/40" title={fakeData[i18n.language]?.servicesTitle} />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {items.map((item, idx) => (
            <div key={idx} className="group rounded-2xl p-6 bg-black/5 dark:bg-white/5 shadow-md hover:shadow-lg transition relative overflow-hidden">
              <div className="absolute inset-0 rounded-2xl ring-1 ring-transparent group-hover:ring-[var(--text)]/20 transition" />
              <div className="absolute -right-6 -top-6 h-20 w-20 rounded-full bg-[var(--text)]/5 group-hover:scale-110 transition-transform" />
              <div className="text-2xl mb-3 text-[var(--text)]/70"><i className="fa-solid fa-sparkles" /></div>
              <h3 className="font-semibold text-lg">{item.title}</h3>
              <p className="mt-2 text-[var(--muted)]">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Services


