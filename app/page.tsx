import Link from 'next/link'
import { LandingNav } from '@/components/landing/landing-nav'
import { HeroVisual } from '@/components/landing/hero-visual'
import { BentoFeatures } from '@/components/landing/bento-features'
import { SocialProof } from '@/components/landing/social-proof'

const ORANGE = 'oklch(0.72 0.19 45)'
const ORANGE_DIM = 'oklch(0.72 0.19 45 / 0.12)'
const ORANGE_BORDER = 'oklch(0.72 0.19 45 / 0.3)'

export default function LandingPage() {
  return (
    <div className="min-h-screen flex flex-col" style={{ background: 'oklch(0.07 0 0)' }}>
      <LandingNav />

      <main className="flex-1 flex flex-col items-center pt-32 pb-16 overflow-x-hidden">
        {/* Radial hero glow */}
        <div
          className="fixed inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(ellipse 80% 50% at 50% 0%, oklch(0.72 0.19 45 / 0.05) 0%, transparent 60%)',
          }}
        />

        {/* ── Hero ─────────────────────────────────────────────── */}
        <section className="w-full max-w-4xl mx-auto px-6 text-center flex flex-col items-center gap-6 mb-16">
          {/* Announcement pill */}
          <a
            href="#"
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full border text-xs font-mono animate-fade-up"
            style={{
              background: ORANGE_DIM,
              borderColor: ORANGE_BORDER,
              color: ORANGE,
              animationDelay: '0ms',
            }}
          >
            <span
              className="w-1.5 h-1.5 rounded-full animate-pulse"
              style={{ background: ORANGE }}
            />
            New: Multi-language support — now in beta
            <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
              <path d="M2 5H8M5.5 2.5L8 5L5.5 7.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>

          {/* Headline */}
          <h1
            className="text-5xl md:text-7xl font-bold tracking-tight leading-[1.05] text-balance animate-fade-up"
            style={{
              color: 'oklch(0.94 0 0)',
              animationDelay: '80ms',
            }}
          >
            Deploy Custom{' '}
            <span style={{ color: ORANGE }}>AI Agents</span>
            <br />
            in Seconds.
          </h1>

          {/* Sub-headline */}
          <p
            className="text-lg md:text-xl max-w-2xl leading-relaxed text-balance animate-fade-up"
            style={{ color: 'oklch(0.52 0 0)', animationDelay: '160ms' }}
          >
            Give us your URL. We build, train, and deploy your custom customer service bot instantly — no code, no config, no waiting.
          </p>

          {/* CTA row */}
          <div className="flex items-center gap-3 flex-wrap justify-center animate-fade-up" style={{ animationDelay: '240ms' }}>
            <Link
              href="/dashboard"
              className="inline-flex items-center gap-2.5 px-5 py-2.5 rounded-lg text-sm font-semibold transition-all animate-glow-pulse"
              style={{
                background: ORANGE,
                color: 'oklch(0.07 0 0)',
                boxShadow: `0 0 24px oklch(0.72 0.19 45 / 0.3)`,
              }}
            >
              <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z" />
              </svg>
              Get Started Free
            </Link>
            <Link
              href="/dashboard"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-medium border transition-colors"
              style={{
                borderColor: 'oklch(0.22 0 0)',
                color: 'oklch(0.65 0 0)',
                background: 'oklch(0.10 0 0)',
              }}
            >
              Open Dashboard
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                <path d="M2.5 6H9.5M6.5 3L9.5 6L6.5 9" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </Link>
          </div>

          {/* Fine print */}
          <p
            className="text-xs font-mono animate-fade-up"
            style={{ color: 'oklch(0.32 0 0)', animationDelay: '320ms' }}
          >
            Free tier includes 3 bots · 10k messages/mo · No credit card required
          </p>
        </section>

        {/* ── Hero Visual ──────────────────────────────────────── */}
        <div className="w-full max-w-4xl mx-auto px-6 mb-20 animate-fade-up" style={{ animationDelay: '400ms' }}>
          <HeroVisual />
        </div>

        {/* Divider */}
        <div
          className="w-full max-w-5xl mx-auto px-6 mb-20 h-px"
          style={{ background: 'linear-gradient(90deg, transparent, oklch(0.2 0 0) 20%, oklch(0.2 0 0) 80%, transparent)' }}
        />

        {/* ── Social Proof ─────────────────────────────────────── */}
        <SocialProof />

        {/* ── Bento Features ───────────────────────────────────── */}
        <BentoFeatures />

        {/* ── Bottom CTA ───────────────────────────────────────── */}
        <section className="w-full max-w-3xl mx-auto px-6 pb-10 text-center">
          <div
            className="rounded-2xl border p-10 flex flex-col items-center gap-5"
            style={{
              background: 'oklch(0.095 0 0)',
              borderColor: 'oklch(0.18 0 0)',
            }}
          >
            <h2
              className="text-3xl font-bold tracking-tight text-balance"
              style={{ color: 'oklch(0.93 0 0)' }}
            >
              Your bot is one URL away.
            </h2>
            <p style={{ color: 'oklch(0.48 0 0)' }} className="text-sm max-w-sm leading-relaxed text-balance">
              Paste your website, watch the agent train, ship the widget. Start in under 60 seconds.
            </p>
            <Link
              href="/dashboard"
              className="inline-flex items-center gap-2.5 px-6 py-3 rounded-lg text-sm font-semibold transition-all"
              style={{
                background: ORANGE,
                color: 'oklch(0.07 0 0)',
                boxShadow: `0 0 24px oklch(0.72 0.19 45 / 0.25)`,
              }}
            >
              Launch the Factory
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path d="M3 7H11M8 4L11 7L8 10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </Link>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer
        className="border-t px-6 py-5 flex items-center justify-between"
        style={{ borderColor: 'oklch(0.14 0 0)' }}
      >
        <div className="flex items-center gap-2">
          <div
            className="w-5 h-5 rounded flex items-center justify-center text-[10px] font-bold"
            style={{ background: ORANGE, color: 'oklch(0.07 0 0)' }}
          >
            CF
          </div>
          <span className="text-xs font-mono" style={{ color: 'oklch(0.32 0 0)' }}>
            Chatbot Factory © 2026
          </span>
        </div>
        <div className="flex items-center gap-5">
          {['Privacy', 'Terms', 'Status', 'GitHub'].map((item) => (
            <a
              key={item}
              href="#"
              className="text-xs transition-colors"
              style={{ color: 'oklch(0.3 0 0)' }}
            >
              {item}
            </a>
          ))}
        </div>
      </footer>
    </div>
  )
}