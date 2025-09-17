import { Outlet, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import Hero from '../components/sections/Hero'

function MainLayout() {
  const location = useLocation()
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [location.pathname])
  return (
    <div className="min-h-dvh bg-[var(--bg)] text-[var(--text)] transition-colors">
      <Navbar />
      {location.pathname === '/' && <Hero />}
      <main id="main-content" className="px-0 pt-0 mx-auto">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}

export default MainLayout


