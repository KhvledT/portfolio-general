import AOS from 'aos'
import { useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { fakeData } from '../../data/fakeData'
import SectionHeading from '../SectionHeading'

function About() {
  const { t, i18n } = useTranslation()
  const img = fakeData[i18n.language]?.aboutImage
  useEffect(() => { AOS.init({ duration: 700, once: true }) }, [])
  return (
    <section data-aos="fade-up" className="w-full mx-auto grid grid-cols-1 md:grid-cols-12 gap-12 items-center min-h-[60vh] py-8">
      <div className="md:col-span-5 lg:col-span-6 h-64 md:h-[22rem] lg:h-[26rem] rounded-3xl overflow-hidden bg-black/10 dark:bg-white/10 ring-1 ring-black/10 dark:ring-white/10 shadow-md">
        {img && <img src={img} alt="About" className="w-full h-full object-cover" />}
      </div>
      <div className="md:col-span-7 lg:col-span-6">
        <SectionHeading title={fakeData[i18n.language]?.aboutTitle} />
        <p className="text-[var(--muted)]">{fakeData[i18n.language]?.aboutBody}</p>
        <ul className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
          {(fakeData[i18n.language]?.aboutBullets ?? []).map((b, i) => (
            <li key={i} className="inline-flex items-center gap-2"><i className="fa-solid fa-check text-[var(--text)]/60" /> {b}</li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default About


