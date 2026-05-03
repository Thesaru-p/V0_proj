import Link from 'next/link'

const ORANGE = 'oklch(0.72 0.19 45)'

const NAV_ITEMS = ['Docs', 'Pricing', 'Blog', 'Changelog']

export function LandingNav() {
  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 h-14 border-b"
      style={{
        background: 'oklch(0.07 0 0 / 0.85)',
        backdropFilter: 'blur(12px)',
        borderColor: 'oklch(0.16 0 0)',
      }}
    >
      {/* Logo */}
      <div className="flex items-center gap-2.5">
        <div
          className="w-6 h-6 rounded-md flex items-center justify-center text-xs font-bold"
          style={{ background: ORANGE, color: 'oklch(0.07 0 0)' }}
        >
          CF
        </div>
        <span
          className="text-sm font-semibold tracking-tight"
          style={{ color: 'oklch(0.9 0 0)' }}
        >
          Chatbot Factory
        </span>
      </div>

      {/* Nav links — hover via CSS class */}
      <nav className="hidden md:flex items-center gap-6">
        {NAV_ITEMS.map((item) => (
          <a
            key={item}
            href="#"
            className="text-sm transition-colors nav-link"
          >
            {item}
          </a>
        ))}
      </nav>

      {/* CTA */}
      <div className="flex items-center gap-3">
        <Link
          href="/dashboard"
          className="text-sm nav-link transition-colors"
        >
          Sign in
        </Link>
        <Link
          href="/dashboard"
          className="flex items-center gap-2 text-sm font-medium px-4 py-1.5 rounded-lg border transition-all"
          style={{
            background: ORANGE,
            borderColor: ORANGE,
            color: 'oklch(0.07 0 0)',
          }}
        >
          Get Started
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
            <path d="M2.5 6H9.5M6.5 3L9.5 6L6.5 9" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </Link>
      </div>
    </header>
  )
}
