import AOS from 'aos'
import { useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { fakeData } from '../../data/fakeData'
import { Link } from 'react-router-dom'

function CTA() {
  const { i18n } = useTranslation()
  useEffect(() => { AOS.init({ duration: 700, once: true }) }, [])
  return (
    <section data-aos="fade-up" className="text-center rounded-2xl p-12 bg-[var(--text)] text-[var(--text-contrast)]">
      <h2 className="text-2xl md:text-3xl font-semibold pb-8">{fakeData[i18n.language]?.home?.ctaTitle ?? fakeData[i18n.language]?.ctaTitle}</h2>
      <Link to="/contact" className="mt-6 px-6 py-3 rounded-full border border-[var(--text-contrast)] hover:bg-[var(--text-contrast)] hover:text-[var(--text)] transition">
        {fakeData[i18n.language]?.home?.ctaButton ?? fakeData[i18n.language]?.ctaButton}
      </Link>
    </section>
  )
}

export default CTA


