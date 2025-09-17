import Services from '../components/sections/Services'
import { useTranslation } from 'react-i18next'
import { fakeData } from '../data/fakeData'

function ServicesPage() {
  const { i18n } = useTranslation()
  const d = fakeData[i18n.language]?.servicesPage
  return (
    <div className="min-h-screen">
      {/* Hero header */}
      <section className="relative pt-40 pb-20 border-b border-[var(--border-color)]/60">
        <div className="lg:w-[80%] mx-auto px-6">
          <h1 className="text-4xl font-bold tracking-tight">{d?.title}</h1>
          <p className="mt-3 text-[var(--muted)]">{d?.subtitle}</p>
          <div className="mt-6 flex flex-wrap gap-2 text-sm">
            {d?.chips?.map((x,i)=>(
              <span key={i} className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--secondary)] ring-1 ring-[var(--border-color)]/60">{x}</span>
            ))}
          </div>
        </div>
      </section>

      {/* Core services grid */}
      <section className="py-20">
        <div className="lg:w-[80%] mx-auto px-6">
          <Services />
        </div>
      </section>

      {/* Packages/pricing */}
      <section className="py-20 bg-[var(--bg-soft)]">
        <div className="lg:w-[80%] mx-auto px-6">
          <h2 className="text-2xl font-semibold">{d?.packagesTitle}</h2>
          <div className="mt-6 grid gap-6 md:grid-cols-3">
            {d?.packages?.map((pkg,i)=> (
              <div key={i} className="rounded-2xl bg-[var(--secondary)] ring-1 ring-[var(--border-color)]/60 p-6">
                <div className="text-sm opacity-70">Plan</div>
                <div className="mt-1 font-medium">{pkg.t}</div>
                <div className="mt-2 text-3xl font-bold">{pkg.p}</div>
                <ul className="mt-3 text-sm text-[var(--muted)] space-y-1">
                  {pkg.f.map((x,j)=> <li key={j}>• {x}</li>)}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process timeline */}
      <section className="py-20 border-t border-[var(--border-color)]/60">
        <div className="lg:w-[80%] mx-auto px-6">
          <h2 className="text-2xl font-semibold">{d?.processTitle}</h2>
          <ol className="mt-6 grid gap-6 md:grid-cols-4">
            {d?.processSteps?.map((step, i) => (
              <li key={i} className="rounded-2xl bg-[var(--secondary)] ring-1 ring-[var(--border-color)]/60 p-5">
                <div className="text-sm opacity-70">0{i+1}</div>
                <div className="mt-2 font-medium">{step}</div>
                <p className="mt-1 text-sm text-[var(--muted)]">{d?.processDesc}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </div>
  )
}

export default ServicesPage


