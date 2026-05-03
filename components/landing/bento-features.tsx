'use client'

const ORANGE = 'oklch(0.72 0.19 45)'
const ORANGE_DIM = 'oklch(0.72 0.19 45 / 0.1)'
const ORANGE_BORDER = 'oklch(0.72 0.19 45 / 0.25)'

function ScrapeIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
      <rect width="28" height="28" rx="8" fill={ORANGE_DIM} />
      <path
        d="M7 9h14M7 14h10M7 19h7"
        stroke={ORANGE}
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <circle cx="22" cy="19" r="3" stroke={ORANGE} strokeWidth="1.5" />
      <path d="M24.5 21.5L26 23" stroke={ORANGE} strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  )
}

function WidgetIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
      <rect width="28" height="28" rx="8" fill={ORANGE_DIM} />
      <rect x="6" y="8" width="16" height="12" rx="3" stroke={ORANGE} strokeWidth="1.5" />
      <path d="M10 13h4M10 16h6" stroke={ORANGE} strokeWidth="1.2" strokeLinecap="round" />
      <circle cx="9" cy="13" r="1" fill={ORANGE} />
    </svg>
  )
}

function ZeroConfigIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
      <rect width="28" height="28" rx="8" fill={ORANGE_DIM} />
      <path
        d="M14 7l1.8 4.4H20l-3.7 2.7 1.4 4.4L14 16.1l-3.7 2.4 1.4-4.4L8 11.4h4.2L14 7z"
        stroke={ORANGE}
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
    </svg>
  )
}

type Feature = {
  icon: React.ReactNode
  label: string
  title: string
  description: string
  visual: React.ReactNode
  span?: boolean
}

function ScrapeVisual() {
  const steps = [
    { text: 'Fetching https://yoursite.com...', done: true },
    { text: 'Parsing product catalog (312 items)', done: true },
    { text: 'Extracting FAQ content', done: true },
    { text: 'Building vector embeddings...', done: false },
  ]
  return (
    <div
      className="mt-4 rounded-lg border p-3 font-mono text-[11px] space-y-1.5"
      style={{ background: 'oklch(0.06 0 0)', borderColor: 'oklch(0.16 0 0)' }}
    >
      {steps.map((s, i) => (
        <div key={i} className="flex items-center gap-2">
          <span style={{ color: s.done ? 'oklch(0.72 0.19 45)' : 'oklch(0.42 0 0)' }}>
            {s.done ? '✓' : '›'}
          </span>
          <span style={{ color: s.done ? 'oklch(0.7 0 0)' : 'oklch(0.42 0 0)' }}>
            {s.text}
          </span>
          {!s.done && (
            <span
              className="ml-auto text-[9px] px-1.5 py-0.5 rounded-full animate-badge-breathe"
              style={{
                background: ORANGE_DIM,
                color: ORANGE,
                border: `1px solid ${ORANGE_BORDER}`,
              }}
            >
              running
            </span>
          )}
        </div>
      ))}
    </div>
  )
}

function WidgetVisual() {
  return (
    <div className="mt-4 flex gap-2 overflow-hidden">
      {[
        { name: 'Slice Bot', color: '#e85d04', emoji: '🍕' },
        { name: 'Flex Bot', color: '#7209b7', emoji: '💪' },
        { name: 'Assist AI', color: '#4361ee', emoji: '🤖' },
      ].map((b) => (
        <div
          key={b.name}
          className="flex-1 rounded-lg border p-2.5 flex flex-col items-center gap-1.5"
          style={{ background: 'oklch(0.08 0 0)', borderColor: 'oklch(0.16 0 0)' }}
        >
          <div
            className="w-8 h-8 rounded-full flex items-center justify-center text-base"
            style={{ background: `${b.color}22`, border: `1px solid ${b.color}40` }}
          >
            {b.emoji}
          </div>
          <span
            className="text-[9px] font-medium font-mono"
            style={{ color: b.color }}
          >
            {b.name}
          </span>
          <div
            className="w-full h-0.5 rounded-full"
            style={{ background: `linear-gradient(90deg, ${b.color}80, transparent)` }}
          />
        </div>
      ))}
    </div>
  )
}

function ZeroConfigVisual() {
  return (
    <div className="mt-4 space-y-2">
      {[
        { label: 'Training data', value: 'Auto-extracted', done: true },
        { label: 'Hosting', value: 'Managed CDN', done: true },
        { label: 'Rate limiting', value: '10k req/mo', done: true },
        { label: 'Analytics', value: 'Built-in', done: true },
      ].map((item) => (
        <div
          key={item.label}
          className="flex items-center justify-between px-3 py-1.5 rounded-md border text-xs"
          style={{ background: 'oklch(0.08 0 0)', borderColor: 'oklch(0.16 0 0)' }}
        >
          <span style={{ color: 'oklch(0.55 0 0)' }}>{item.label}</span>
          <div className="flex items-center gap-1.5">
            <span style={{ color: 'oklch(0.75 0 0)' }}>{item.value}</span>
            <span style={{ color: 'oklch(0.65 0.15 145)' }}>✓</span>
          </div>
        </div>
      ))}
    </div>
  )
}

const features: Feature[] = [
  {
    icon: <ScrapeIcon />,
    label: '01',
    title: 'Instant Context Scraping',
    description:
      'Paste your URL. We crawl your entire site, parse products, FAQs, and support docs, then build a vector knowledge base — in seconds.',
    visual: <ScrapeVisual />,
  },
  {
    icon: <WidgetIcon />,
    label: '02',
    title: 'Custom React Widgets',
    description:
      'Every bot ships as a zero-dependency React component or a single-line script embed. Brand-matched colors, fonts, and copy — generated automatically.',
    visual: <WidgetVisual />,
  },
  {
    icon: <ZeroConfigIcon />,
    label: '03',
    title: 'Zero Config Deploy',
    description:
      'No servers. No infrastructure. No dashboards to configure. Training, hosting, rate limiting, and analytics are all included and managed for you.',
    visual: <ZeroConfigVisual />,
  },
]

export function BentoFeatures() {
  return (
    <section className="w-full max-w-5xl mx-auto px-6 pb-24">
      {/* Section header */}
      <div className="text-center mb-12">
        <p
          className="text-xs font-mono font-medium mb-3 tracking-widest uppercase"
          style={{ color: ORANGE }}
        >
          How it works
        </p>
        <h2 className="text-3xl font-bold tracking-tight text-balance" style={{ color: 'oklch(0.93 0 0)' }}>
          Everything you need. Nothing you don&apos;t.
        </h2>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {features.map((feature) => (
          <div
            key={feature.title}
            className="group relative rounded-xl border p-5 flex flex-col transition-all duration-300 hover:translate-y-[-2px]"
            style={{
              background: 'oklch(0.095 0 0)',
              borderColor: 'oklch(0.18 0 0)',
            }}
            onMouseEnter={(e) => {
              const el = e.currentTarget
              el.style.borderColor = ORANGE_BORDER
              el.style.boxShadow = `0 0 32px oklch(0.72 0.19 45 / 0.06)`
            }}
            onMouseLeave={(e) => {
              const el = e.currentTarget
              el.style.borderColor = 'oklch(0.18 0 0)'
              el.style.boxShadow = 'none'
            }}
          >
            {/* Top row */}
            <div className="flex items-start justify-between mb-4">
              {feature.icon}
              <span
                className="text-[11px] font-mono"
                style={{ color: 'oklch(0.28 0 0)' }}
              >
                {feature.label}
              </span>
            </div>

            {/* Content */}
            <h3
              className="text-base font-semibold mb-2 tracking-tight"
              style={{ color: 'oklch(0.9 0 0)' }}
            >
              {feature.title}
            </h3>
            <p
              className="text-sm leading-relaxed"
              style={{ color: 'oklch(0.5 0 0)' }}
            >
              {feature.description}
            </p>

            {/* Visual */}
            {feature.visual}
          </div>
        ))}
      </div>
    </section>
  )
}
