import AOS from 'aos'
import { useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { fakeData } from '../../data/fakeData'
import SectionHeading from '../SectionHeading'

function Testimonials() {
  const { i18n, t } = useTranslation()
  const items = fakeData[i18n.language]?.testimonials ?? t('testimonials.list', { returnObjects: true })
  useEffect(() => { AOS.init({ duration: 700, once: true }) }, [])
  return (
    <section data-aos="fade-up" className="">
      <SectionHeading title={fakeData[i18n.language]?.testimonialsTitle} />
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {items.map((it, idx) => (
          <div key={idx} className="rounded-2xl p-5 bg-black/5 dark:bg-white/5 shadow-md hover:shadow-lg hover:scale-[1.03] transition relative">
            <div className="absolute inset-0 rounded-2xl ring-1 ring-transparent hover:ring-[var(--accent)] transition" />
            <div className="flex items-center gap-3 mb-3">
              {it.avatar && <img src={it.avatar} alt={it.name} className="w-10 h-10 rounded-full object-cover" />}
              <div>
                <div className="text-sm font-medium">{it.name}</div>
                <div className="text-xs text-[var(--muted)]">{it.role}</div>
              </div>
            </div>
            <p className="italic">“{it.quote}”</p>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Testimonials


