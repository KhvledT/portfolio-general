import AOS from 'aos'
import { useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import ContactBgImage from '../../assets/imgs/ContactImage.jpg'
import ContactLeftDecor from '../ContactLeftDecor'

function ContactSection() {
  const { t } = useTranslation()
  const { register, handleSubmit, formState: { errors, isSubmitSuccessful }, reset } = useForm()

  useEffect(() => { AOS.init({ duration: 700, once: true }) }, [])

  const onSubmit = async (data) => {
    // POST to optional backend
    try {
      await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })
      reset()
    } catch (e) {
      // no-op fallback
    }
  }

  return (
    <section data-aos="fade-up" className="min-h-screen w-full grid grid-cols-1 md:grid-cols-2">
      {/* Left: Form card */}
      <div className="relative flex items-center justify-center p-6 md:p-10">
        <ContactLeftDecor />

        <div className="relative z-10 w-full max-w-xl rounded-3xl contact-card ring-1 ring-[var(--border-color)]/60 shadow-sm p-6 md:p-10">
          {/* top-right 45° pattern */}
          <div aria-hidden="true" className="pointer-events-none absolute -top-4 -right-4 h-24 w-32 opacity-15 hidden md:block" style={{backgroundImage:'repeating-linear-gradient(45deg, currentColor 0 2px, transparent 2px 10px)',color:'var(--text)'}} />
          {/* vertical accent bar */}
          <div aria-hidden="true" className="pointer-events-none absolute left-0 top-8 h-[calc(100%-4rem)] w-[3px] bg-gradient-to-b from-white/50 via-white/20 to-white/50 dark:from-black/50 dark:via-black/20 dark:to-black/50 rounded-full" />

          {/* header */}
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs bg-white/10 dark:bg-black/10"> <i className="fa-solid fa-bolt" /> Instant contact</span>
          <h2 className="mt-3 text-2xl font-semibold">{t('contact.title')}</h2>
          <p className="text-sm text-white/70 dark:text-black/70">{t('hero.subtitle')}</p>
          {/* icon chips */}
          <div className="mt-4 flex flex-wrap items-center gap-2 text-sm">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 dark:bg-black/10"><i className="fa-regular fa-envelope" /> Email</span>
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 dark:bg-black/10"><i className="fa-solid fa-phone" /> Phone</span>
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 dark:bg-black/10"><i className="fa-brands fa-linkedin" /> LinkedIn</span>
          </div>
          <div className="mt-6 h-[2px] w-24 bg-white/30 dark:bg-black/30" />
          <p className="sr-only">Contact form</p>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block mb-1 text-sm text-white/80 dark:text-black/80">{t('contact.name')}</label>
                <input placeholder={t('contact.name')} className="w-full rounded-xl contact-control px-4 py-3" {...register('name', { required: true })} />
                {errors.name && <p className="text-red-600 text-sm mt-1">{t('contact.errors.name')}</p>}
              </div>
              <div>
                <label className="block mb-1 text-sm text-white/80 dark:text-black/80">{t('contact.email')}</label>
                <input placeholder="you@email.com" type="email" className="w-full rounded-xl contact-control px-4 py-3" {...register('email', { required: true, pattern: /.+@.+\..+/ })} />
                {errors.email && <p className="text-red-600 text-sm mt-1">{t('contact.errors.email')}</p>}
              </div>
            </div>
            <div>
              <label className="block mb-1 text-sm text-white/80 dark:text-black/80">{t('contact.message')}</label>
              <textarea placeholder={t('contact.message')} rows={6} className="w-full rounded-xl contact-control px-4 py-3" {...register('message', { required: true })} />
              {errors.message && <p className="text-red-600 text-sm mt-1">{t('contact.errors.message')}</p>}
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <button className="contact-btn px-6 py-3 rounded-full border border-white text-white hover:bg-white hover:text-black transition dark:border-black dark:text-black dark:hover:bg-black dark:hover:text-white">
                {t('contact.send')}
              </button>
              {isSubmitSuccessful && <p className="text-green-600 text-sm">{t('contact.success')}</p>}
            </div>
          </form>
        </div>
      </div>
      
      {/* Right: Image panel */}
      <div className="relative min-h-[40vh] md:min-h-full">
        <div className="absolute inset-0 bg-black/20" />
        <div className="absolute inset-0 flex items-center justify-center p-8">
        <img src={ContactBgImage} alt="Contact" className="absolute inset-0 w-full h-full object-cover" />
          <div className="w-full max-w-md h-[60%] rounded-2xl bg-black/10 dark:bg-white/10 ring-1 ring-[var(--border-color)]/60" />
        </div>
      </div>
    </section>
  )
}

export default ContactSection


