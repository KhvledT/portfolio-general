import AOS from 'aos'
import { useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import SectionHeading from '../SectionHeading'
import { fakeData } from '../../data/fakeData'

function Info() {
  const { i18n } = useTranslation()
  useEffect(() => { AOS.init({ duration: 700, once: true }) }, [])
  return (
    <section data-aos="fade-up" className="text-center">
      <div className="rounded-3xl ring-3 ring-black/30 bg-[var(--secondary)] px-8 py-12 shadow-sm">
        <SectionHeading title={fakeData[i18n.language]?.infoTitle} />
        <p className="text-[var(--muted)]">{fakeData[i18n.language]?.infoBody}</p>
      </div>
    </section>
  )
}

export default Info


