const companies = [
  'Acme Corp',
  'NovaTech',
  'Pulse Labs',
  'Drift HQ',
  'Stackwise',
  'Loopback',
]

export function SocialProof() {
  return (
    <div className="w-full max-w-3xl mx-auto px-6 pb-20">
      <p
        className="text-center text-xs font-mono mb-6 tracking-widest uppercase"
        style={{ color: 'oklch(0.3 0 0)' }}
      >
        Trusted by teams building fast
      </p>
      <div className="flex items-center justify-center flex-wrap gap-x-10 gap-y-4">
        {companies.map((name) => (
          <span
            key={name}
            className="text-sm font-medium tracking-tight"
            style={{ color: 'oklch(0.28 0 0)' }}
          >
            {name}
          </span>
        ))}
      </div>
    </div>
  )
}
