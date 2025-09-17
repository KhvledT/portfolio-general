import { useTranslation } from 'react-i18next'
import { fakeData } from '../data/fakeData'

function FAQItem({ q, a }) {
  return (
    <details className="group rounded-2xl border border-[var(--border-color)]/60 p-5 bg-[var(--secondary)]">
      <summary className="flex cursor-pointer list-none items-center justify-between font-medium">
        <span>{q}</span>
        <span className="ml-4 text-xl transition-transform group-open:rotate-45">+</span>
      </summary>
      <div className="mt-3 text-[var(--muted)]">{a}</div>
    </details>
  )
}

function FAQPage() {
  const { i18n } = useTranslation()
  const d = fakeData[i18n.language]?.faqPage
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="pt-40 pb-16 border-b border-[var(--border-color)]/60">
        <div className="lg:w-[80%] mx-auto px-6">
          <h1 className="text-4xl font-bold tracking-tight">{d?.title}</h1>
          <p className="mt-3 text-[var(--muted)]">{d?.subtitle}</p>
          <div className="mt-6 flex flex-wrap gap-2 text-sm">
            {d?.categories?.map((x,i)=> (
              <span key={`${x}-${i}`} className="px-3 py-1 rounded-full bg-[var(--secondary)] ring-1 ring-[var(--border-color)]/60">{x}</span>
            ))}
          </div>
        </div>
      </section>

      {/* Groups */}
      <section className="py-16">
        <div className="lg:w-[80%] mx-auto px-6 grid md:grid-cols-3 gap-8">
          <div className="space-y-4 md:col-span-1">
            <h2 className="text-xl font-semibold">{d?.categories?.[0]}</h2>
            {d?.groups?.general?.map((f, i) => (<FAQItem key={i} q={f.q} a={f.a} />))}
          </div>
          <div className="space-y-4 md:col-span-1">
            <h2 className="text-xl font-semibold">{d?.categories?.[1]}</h2>
            {d?.groups?.technical?.map((f, i) => (<FAQItem key={`t-${i}`} q={f.q} a={f.a} />))}
          </div>
          <div className="space-y-4 md:col-span-1">
            <h2 className="text-xl font-semibold">{d?.categories?.[2]}</h2>
            {d?.groups?.licensing?.map((f, i) => (<FAQItem key={`l-${i}`} q={f.q} a={f.a} />))}
          </div>
        </div>
      </section>

      {/* Resources */}
      <section className="py-16 bg-[var(--bg-soft)] border-y border-[var(--border-color)]/60">
        <div className="lg:w-[80%] mx-auto px-6">
          <div className="lg:w-[80%] mx-auto">
            <h2 className="text-2xl font-semibold">{d?.resourcesTitle}</h2>
            <div className="mt-6 grid gap-6 md:grid-cols-3">
              {d?.resources?.map((x, i)=> (
                <a key={i} href="#" className="rounded-2xl bg-[var(--secondary)] ring-1 ring-[var(--border-color)]/60 p-6 block">
                  <div className="flex items-center gap-3">
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded bg-[var(--text)] text-[var(--text-contrast)]"><i className={`fa-solid ${x.i}`} /></span>
                    <div className="font-medium">{x.t}</div>
                  </div>
                  <div className="mt-2 text-sm text-[var(--muted)]">{x.d}</div>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Support CTA */}
      <section className="py-20">
        <div className="lg:w-[80%] mx-auto px-6 rounded-3xl bg-[var(--text)] text-[var(--text-contrast)] p-10">
          <h2 className="text-2xl font-semibold">{d?.supportTitle}</h2>
          <p className="mt-2 opacity-90">{d?.supportBody}</p>
        </div>
      </section>
    </div>
  )
}

export default FAQPage


