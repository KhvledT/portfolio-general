function BackgroundFormDecor() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0">
      {/* dotted micro-grid */}
      <div
        className="absolute inset-0 opacity-10 hidden md:block"
        style={{
          backgroundImage: 'radial-gradient(currentColor 1px, transparent 1px)',
          backgroundSize: '20px 20px',
          color: 'var(--text)'
        }}
      />
      {/* rotated light grid */}
      <div
        className="absolute inset-0 opacity-[0.06] hidden lg:block"
        style={{
          backgroundImage: 'radial-gradient(currentColor 1px, transparent 1px)',
          backgroundSize: '24px 24px',
          transform: 'rotate(6deg)',
          transformOrigin: 'center',
          color: 'var(--text)'
        }}
      />
      {/* flowing lines */}
      <svg
        className="absolute -top-12 -left-16 w-[140%] h-auto opacity-10"
        viewBox="0 0 1200 400"
        fill="none"
        style={{ color: 'var(--text)' }}
      >
        <path d="M0 200 C 200 120, 400 260, 600 180 S 1000 80, 1200 160" stroke="currentColor" strokeWidth="2" />
        <path d="M0 320 C 220 280, 420 360, 720 320 S 1120 300, 1200 300" stroke="currentColor" strokeWidth="1.5" />
      </svg>
      {/* additional corner strokes */}
      <svg className="absolute bottom-6 right-6 w-40 h-20 opacity-15 hidden md:block" viewBox="0 0 200 100" fill="none" style={{ color: 'var(--text)' }}>
        <path d="M0 80 L60 80" stroke="currentColor" strokeWidth="2" />
        <path d="M140 20 L200 20" stroke="currentColor" strokeWidth="2" />
      </svg>
      {/* concentric rings */}
      <svg className="absolute top-1/3 right-[-5%] w-64 h-64 opacity-[0.07] hidden lg:block" viewBox="0 0 200 200" fill="none" style={{ color: 'var(--text)' }}>
        <circle cx="100" cy="100" r="80" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="100" cy="100" r="55" stroke="currentColor" strokeWidth="1.2" />
        <circle cx="100" cy="100" r="30" stroke="currentColor" strokeWidth="1" />
      </svg>
      {/* soft blobs */}
      <div className="absolute -top-24 right-[-10%] w-[22rem] h-[22rem] rounded-full bg-[var(--text)]/6 blur-3xl" />
      <div className="absolute -bottom-24 left-[-10%] w-[18rem] h-[18rem] rounded-full bg-[var(--text)]/5 blur-3xl" />
      <div className="absolute top-1/2 left-[60%] w-40 h-40 rounded-full bg-[var(--text)]/4 blur-2xl hidden md:block" />
      {/* sparkle dots */}
      <div className="absolute top-8 left-8 w-1.5 h-1.5 rounded-full bg-[var(--text)]/30" />
      <div className="absolute top-16 left-24 w-1 h-1 rounded-full bg-[var(--text)]/30" />
      <div className="absolute bottom-12 right-10 w-1.5 h-1.5 rounded-full bg-[var(--text)]/25" />
    </div>
  )
}

export default BackgroundFormDecor


