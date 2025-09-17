import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { fakeData } from '../../data/fakeData'
import Button from '../ui/Button'
import heroImage from '../../assets/imgs/Hero.jpg'

function Hero() {
  const { t, i18n } = useTranslation()
  const img = fakeData[i18n.language]?.heroImage
  return (
    <section className="relative h-screen w-full grid grid-cols-1 place-items-center overflow-hidden">
            <img src={heroImage} alt="Hero" className="w-full h-full object-cover absolute top-0 left-0" />
            <div className="absolute inset-0 bg-black/35" />
            <motion.div initial={{ x: -40, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ type: 'spring', stiffness: 80 }} className="relative z-10 mx-auto max-w-2xl px-6 md:px-12 text-center">
                <h1 className="text-4xl md:text-5xl text-center font-bold tracking-tight leading-tight text-white">
                  {fakeData[i18n.language]?.heroTitle}
                </h1>
                <p className="mt-4 text-lg text-white/90">{fakeData[i18n.language]?.heroSubtitle}</p>
                <div className="mt-8 flex flex-col sm:flex-row items-start sm:items-center gap-3 justify-center">
                  <Button to="/projects" variant="primary" className="hover:bg-[var(--text)] hover:text-[var(--text-contrast)] hover:translate-y-[-2px] transition">{fakeData[i18n.language]?.heroCta}</Button>
                  <Button to="/contact" variant="secondary">{t('nav.contact')}</Button>
                </div>
            </motion.div>
    </section>
  )
}

export default Hero


