function ContactLeftDecor() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0">
      {/* Vertical gradient band */}
      <div className="absolute left-0 top-0 h-full w-32 md:w-48 bg-gradient-to-b from-[var(--text)]/8 via-transparent to-[var(--text)]/8" />

      {/* Wavy lines running down the column */}
      <svg className="absolute left-10 top-0 h-full w-36 opacity-15 hidden md:block" viewBox="0 0 160 800" fill="none" style={{ color: 'var(--text)' }}>
        <path d="M20 0 C 60 80, 60 160, 20 240 S -20 400, 20 480 S 60 640, 20 720" stroke="currentColor" strokeWidth="2" />
        <path d="M80 0 C 120 80, 120 160, 80 240 S 40 400, 80 480 S 120 640, 80 720" stroke="currentColor" strokeWidth="1.5" />
      </svg>

      {/* Radial dotted halo near the card */}
      <div
        className="absolute top-24 left-24 w-56 h-56 rounded-full opacity-10 hidden md:block"
        style={{
          backgroundImage: 'radial-gradient(currentColor 1px, transparent 1px)',
          backgroundSize: '10px 10px',
          color: 'var(--text)'
        }}
      />

      {/* Small accent bars */}
      <div className="absolute top-8 left-8 h-[2px] w-12 bg-[var(--text)]/30" />
      <div className="absolute top-12 left-16 h-[2px] w-8 bg-[var(--text)]/20" />

      {/* Soft blobs for depth */}
      <div className="absolute top-1/3 left-[38%] w-40 h-40 rounded-full bg-[var(--text)]/6 blur-2xl hidden md:block" />
      <div className="absolute bottom-12 left-[12%] w-32 h-32 rounded-full bg-[var(--text)]/8 blur-2xl hidden md:block" />
    </div>
  )
}

export default ContactLeftDecor


