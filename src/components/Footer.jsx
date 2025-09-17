import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'

function Footer() {
  const { t } = useTranslation()
  const year = new Date().getFullYear()
  return (
    <footer className="mt-0 border-t border-[var(--border-color)]/80 py-6 text-sm">
      <div className="lg:w-[80%] mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2 font-semibold">
          <span className="inline-flex h-7 w-7 items-center justify-center rounded bg-[var(--text)] text-[var(--text-contrast)]"><i className="fa-solid fa-leaf" /></span>
          <span>Portfolio</span>
        </div>
        <ul className="flex flex-wrap items-center gap-4 text-[var(--muted)]">
          <li><Link to="/">{t('footer.home')}</Link></li>
          <li><Link to="/about">{t('nav.about')}</Link></li>
          <li><Link to="/services">{t('nav.services')}</Link></li>
          <li><Link to="/projects">{t('nav.projects')}</Link></li>
          <li><Link to="/faq">{t('nav.faq')}</Link></li>
          <li><Link to="/contact">{t('footer.contact')}</Link></li>
        </ul>
        <div className="flex gap-4 text-xl text-[var(--muted)]">
          <a href="#" aria-label="Twitter"><i className="fa-brands fa-x-twitter" /></a>
          <a href="#" aria-label="LinkedIn"><i className="fa-brands fa-linkedin" /></a>
          <a href="#" aria-label="GitHub"><i className="fa-brands fa-github" /></a>
        </div>
      </div>
      <div className="mt-4 text-center text-xs text-[var(--muted)]">© {year} · {t('footer.copyright')}</div>
    </footer>
  )
}

export default Footer


