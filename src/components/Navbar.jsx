import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useTheme } from '../hooks/useTheme'
import { Link, NavLink } from 'react-router-dom'

function Navbar({ overlay = false }) {
  const { t, i18n } = useTranslation()
  const { theme, toggleTheme } = useTheme()

  const switchLanguage = () => {
    const next = i18n.language === 'ar' ? 'en' : 'ar'
    i18n.changeLanguage(next)
  }

  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    if (!overlay) return
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [overlay])

  const headerClass = 'fixed top-0 left-0 w-full z-50 bg-[var(--secondary)] text-[var(--text)] border-b border-[var(--border-color)]'

  const langBtnClass = 'px-3 py-1 rounded-full border border-[var(--text)] text-[var(--text)] hover:bg-[var(--text)] hover:text-[var(--text-contrast)] transition'

  const themeBtnClass = 'px-3 py-1 rounded-full border border-[var(--text)] hover:bg-[var(--text)] hover:text-[var(--text-contrast)] transition'

  const linkClass = ({ isActive }) => `relative px-3 py-2 rounded-full transition
    ${isActive
      ? 'bg-[var(--text)] text-[var(--text-contrast)] shadow-sm'
      : 'text-[var(--text)]/80 hover:text-[var(--text)] hover:bg-[var(--text)]/5'}`

  return (
    <header className={headerClass}>
      <a href="#main-content" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:bg-white focus:text-black focus:px-3 focus:py-2 focus:rounded">
        Skip to content
      </a>
      <nav className="w-full lg:w-[80%] mx-auto flex items-center justify-between px-0 py-5">
        <Link to="/" className="flex items-center gap-2 font-semibold tracking-tight">
          <span className={'inline-flex h-7 w-7 items-center justify-center rounded bg-[var(--text)] text-[var(--text-contrast)]'}><i className="fa-solid fa-leaf" /></span>
          <span>Portfolio</span>
        </Link>
        <div className="flex items-center gap-3 md:hidden">
          <button onClick={switchLanguage} className={langBtnClass} aria-label="Toggle language">
            {i18n.language === 'ar' ? 'EN' : 'AR'}
          </button>
          <button onClick={toggleTheme} className={themeBtnClass} aria-label="Toggle theme">
            <i className={theme === 'dark' ? 'fa-solid fa-sun' : 'fa-solid fa-moon'} />
          </button>
          <button onClick={() => setOpen((o) => !o)} className="text-xl" aria-expanded={open} aria-controls="main-menu" aria-label="Toggle menu">
            <i className="fa-solid fa-bars" />
          </button>
        </div>
        <div id="main-menu" className={`items-center gap-3 ${open ? 'flex' : 'hidden'} md:flex`}>
          <NavLink to="/" onClick={() => setOpen(false)} className={linkClass}>
            {t('nav.home')}
          </NavLink>
          <NavLink to="/about" onClick={() => setOpen(false)} className={linkClass}>
            {t('nav.about')}
          </NavLink>
          <NavLink to="/services" onClick={() => setOpen(false)} className={linkClass}>
            {t('nav.services')}
          </NavLink>
          <NavLink to="/projects" onClick={() => setOpen(false)} className={linkClass}>
            {t('nav.projects')}
          </NavLink>
          <NavLink to="/faq" onClick={() => setOpen(false)} className={linkClass}>
            {t('nav.faq')}
          </NavLink>
          <NavLink to="/contact" onClick={() => setOpen(false)} className={linkClass}>
            {t('nav.contact')}
          </NavLink>
          <div className="hidden md:flex items-center gap-3">
            <button onClick={switchLanguage} className={langBtnClass} aria-label="Toggle language">
              {i18n.language === 'ar' ? 'EN' : 'AR'}
            </button>
            <button onClick={toggleTheme} className={themeBtnClass} aria-label="Toggle theme">
              <i className={theme === 'dark' ? 'fa-solid fa-sun' : 'fa-solid fa-moon'} />
            </button>
          </div>
        </div>
      </nav>
    </header>
  )
}

export default Navbar


