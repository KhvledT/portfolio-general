import Projects from '../components/sections/Projects'
import { useTranslation } from 'react-i18next'
import { fakeData } from '../data/fakeData'

function ProjectsPage() {
  const { i18n } = useTranslation()
  const d = fakeData[i18n.language]?.projectsPage
  return (
    <div className="min-h-screen">
      {/* Header with filters */}
      <section className="pt-40 pb-20">
        <div className="lg:w-[80%] mx-auto px-6">
          <h1 className="text-4xl font-bold tracking-tight">{d?.title}</h1>
          <p className="mt-3 text-[var(--muted)]">{d?.subtitle}</p>
          <div className="mt-6 flex flex-wrap gap-3 text-sm">
            {d?.filters?.map((f, i) => (
              <button key={`${f}-${i}`} className="px-3 py-1 rounded-full border border-[var(--text)] text-[var(--text)] hover:bg-[var(--text)] hover:text-[var(--text-contrast)] transition">{f}</button>
            ))}
          </div>
        </div>
      </section>

      {/* Featured case study */}
      <section className="py-20 border-y border-[var(--border-color)]/60 bg-[var(--secondary)]">
        <div className="lg:w-[80%] mx-auto px-6 grid md:grid-cols-2 gap-8 items-center">
          <div className="order-2 md:order-1">
            <div className="text-sm opacity-70">{d?.featuredLabel}</div>
            <h2 className="mt-2 text-3xl font-semibold">{d?.featuredTitle}</h2>
            <p className="mt-3 text-[var(--muted)]">{d?.featuredBody}</p>
            <ul className="mt-4 text-sm space-y-2 text-[var(--muted)]">
              {d?.featuredBullets?.map((b, i)=> (<li key={i}>• {b}</li>))}
            </ul>
          </div>
          <div className="order-1 md:order-2">
            <div className="aspect-[16/10] overflow-hidden rounded-2xl ring-1 ring-[var(--border-color)]/60">
              <img className="w-full h-full object-cover" src={d?.featuredImage} alt="Featured case study" />
            </div>
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="py-20">
        <div className="lg:w-[80%] mx-auto px-6">
          <Projects />
        </div>
      </section>

      {/* Tech & results */}
      <section className="py-20 bg-[var(--bg-soft)] border-t border-[var(--border-color)]/60">
        <div className="lg:w-[80%] mx-auto px-6">
          <h2 className="text-2xl font-semibold">{d?.techTitle}</h2>
          <div className="mt-6 grid gap-6 md:grid-cols-3">
            {d?.techCards?.map((c, i)=> (
              <div key={i} className="rounded-2xl bg-[var(--secondary)] ring-1 ring-[var(--border-color)]/60 p-6">
                <div className="text-sm opacity-70">{c.h}</div>
                <div className="mt-2 text-sm text-[var(--muted)]">{c.b}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Callout */}
      <section className="py-20">
        <div className="lg:w-[80%] mx-auto px-6 rounded-3xl bg-[var(--text)] text-[var(--text-contrast)] p-10">
          <h2 className="text-2xl font-semibold">{d?.calloutTitle}</h2>
          <p className="mt-2 opacity-90">{d?.calloutBody}</p>
        </div>
      </section>
    </div>
  )
}

export default ProjectsPage


