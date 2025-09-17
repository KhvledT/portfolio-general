import 'aos/dist/aos.css'
import About from '../components/sections/About'
import Services from '../components/sections/Services'
import Info from '../components/sections/Info'
import Projects from '../components/sections/Projects'
import Testimonials from '../components/sections/Testimonials'
import CTA from '../components/sections/CTA'
import { useConfig } from '../context/ConfigContext'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import SectionDivider from '../components/SectionDivider'
import ServicesBgImage from '../assets/imgs/ServicesBgImage.jpg'
import { fakeData } from '../data/fakeData'

function Home() {
  const { reviewsEnabled } = useConfig()
  const [showReviews, setShowReviews] = useState(false)
  const { i18n } = useTranslation()
  return (
    <div className="relative space-y-0">
      <section className="py-20">
        <div className="lg:w-[70%] mx-auto px-6">
          <About />
        </div>
      </section>
      <section className="py-40 relative w-full h-full border-b-2 border-black/10 dark:border-white/10">
        <img src={ServicesBgImage} alt="Services" className="w-full object-cover absolute top-0 left-0 h-full" />
        <div className="lg:w-[70%] mx-auto px-6">
          <Services />
        </div>
      </section>
      <section className="py-20">
        <div className="lg:w-[60%] mx-auto px-6">
          <Info />
        </div>
      </section>
      <section className="py-20 bg-black">
        <div className="lg:w-[70%] mx-auto px-6">
          <Projects />
        </div>
      </section>
      {reviewsEnabled && (
        <div className="text-center">
          <button
            onClick={() => setShowReviews((v) => !v)}
            className="inline-flex items-center gap-2 px-6 py-3 my-8 rounded-full border border-[var(--text)] text-[var(--text)] hover:bg-[var(--text)] hover:text-[var(--text-contrast)] transition"
          >
            <i className="fa-regular fa-comment" />
            {showReviews ? fakeData[i18n.language]?.home?.reviewsHide : fakeData[i18n.language]?.home?.reviewsShow}
          </button>
        </div>
      )}
      {reviewsEnabled && showReviews && (
        <section className="py-20">
          <div className="lg:w-[70%] mx-auto px-6">
            <Testimonials />
          </div>
        </section>
      )}
      <section className="py-20">
        <div className="lg:w-[70%] mx-auto px-6">
          <CTA />
        </div>
      </section>
    </div>
  )
}

export default Home


