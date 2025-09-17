import About from '../components/sections/About'
import { useTranslation } from 'react-i18next'
import { fakeData } from '../data/fakeData'

function AboutPage() {
  const { i18n } = useTranslation()
  const d = fakeData[i18n.language]?.aboutPage
  return (
    <div className="min-h-screen">
      {/* Intro */}
      <section className="pt-40">
        <div className="lg:w-[80%] mx-auto px-6">
          <h1 className="text-4xl font-bold tracking-tight">{d?.title}</h1>
          <p className="mt-3 text-[var(--muted)]">{d?.intro}</p>
        </div>
      </section>

      {/* Profile split */}
      <section>
        <div className="lg:w-[80%] mx-auto px-6">
          <About />
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-black">
        <div className="lg:w-[80%] mx-auto px-6">
          <h2 className="text-2xl font-semibold text-white">{d?.valuesTitle}</h2>
          <div className="mt-6 grid gap-6 md:grid-cols-3">
            {d?.values?.map((v,i)=> (
              <div key={i} className="rounded-2xl bg-[var(--secondary)] ring-1 ring-[var(--border-color)]/60 p-6">
                <div className="text-sm opacity-80">0{i+1}</div>
                <div className="mt-2 font-medium">{v.t}</div>
                <p className="mt-1 text-sm text-[var(--muted)]">{v.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20">
        <div className="lg:w-[80%] mx-auto px-6">
          <h2 className="text-2xl font-semibold">{d?.timelineTitle}</h2>
          <div className="mt-6 grid gap-4">
            {d?.timeline?.map((item, i) => (
              <div key={i} className="relative px-5  py-5 rounded-2xl ring-1 ring-[var(--border-color)]/60 bg-[var(--secondary)]">
                <span className="absolute left-3 top-4 h-2 w-2 rounded-full bg-[var(--text)]" />
                <div className="text-sm opacity-80">{item.y}</div>
                <div className="font-medium">{item.r}</div>
                <p className="text-sm text-[var(--muted)]">{item.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills band */}
      <section className="py-20 bg-[var(--bg-soft)]">
        <div className="lg:w-[80%] mx-auto px-6">
          <h2 className="text-2xl font-semibold">{d?.skillsTitle}</h2>
          <div className="mt-6 flex flex-wrap gap-2">
            {d?.skills?.map((s, i) => (
              <span key={i} className="px-3 py-1 rounded-full bg-[var(--secondary)] ring-1 ring-[var(--border-color)]/60 text-sm">{s}</span>
            ))}
          </div>
        </div>
      </section>

      {/* Stats strip & CTA */}
      <section className="py-20">
        <div className="lg:w-[80%] mx-auto px-6 grid gap-6 md:grid-cols-4">
          {d?.stats?.map((s,i)=> (
            <div key={i} className="rounded-2xl bg-[var(--secondary)] ring-1 ring-[var(--border-color)]/60 p-6 text-center">
              <div className="text-3xl font-bold">{s.n}</div>
              <div className="opacity-80">{s.l}</div>
            </div>
          ))}
        </div>
        <div className="lg:w-[80%] mx-auto px-6 mt-10 rounded-3xl bg-[var(--text)] text-[var(--text-contrast)] p-10 text-center">
          <h3 className="text-2xl font-semibold">{d?.ctaTitle}</h3>
          <p className="mt-2 opacity-90">{d?.ctaBody}</p>
        </div>
      </section>
    </div>
  )
}

export default AboutPage


