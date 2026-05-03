export function HeroVisual() {
  return (
    <div className="relative w-full max-w-4xl mx-auto h-[400px] flex items-center justify-center">
      {/* Ambient glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 70% 50% at 50% 60%, oklch(0.72 0.19 45 / 0.07) 0%, transparent 70%)',
        }}
      />

      {/* Code block — left, slightly behind */}
      <div
        className="absolute left-0 top-8 w-[340px] rounded-xl border overflow-hidden animate-float"
        style={{
          background: 'oklch(0.06 0 0 / 0.85)',
          backdropFilter: 'blur(16px)',
          borderColor: 'oklch(0.2 0 0)',
          boxShadow: '0 24px 64px oklch(0 0 0 / 0.6)',
          animationDelay: '0.5s',
          animationDuration: '5s',
        }}
      >
        {/* Code header */}
        <div
          className="flex items-center gap-2 px-4 py-2.5 border-b"
          style={{ borderColor: 'oklch(0.18 0 0)', background: 'oklch(0.08 0 0)' }}
        >
          <div className="flex gap-1.5">
            <div className="w-2.5 h-2.5 rounded-full bg-red-500/60" />
            <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/60" />
            <div className="w-2.5 h-2.5 rounded-full bg-green-500/50" />
          </div>
          <span className="text-xs font-mono ml-1" style={{ color: 'oklch(0.42 0 0)' }}>
            embed.js
          </span>
        </div>

        {/* Code body */}
        <pre className="px-5 py-4 text-[11px] font-mono leading-[1.75] overflow-hidden">
          <span style={{ color: 'oklch(0.5 0 0)' }}>{'// Add to your <head>'}</span>{'\n'}
          <span style={{ color: 'oklch(0.68 0.2 285)' }}>{'<script'}</span>
          <span style={{ color: 'oklch(0.72 0.15 195)' }}>{' src'}</span>
          <span style={{ color: 'oklch(0.72 0 0)' }}>{'='}</span>
          <span style={{ color: 'oklch(0.76 0.16 145)' }}>{'\"https://cdn.chatbotfactory.ai'}</span>{'\n'}
          <span style={{ color: 'oklch(0.76 0.16 145)' }}>{'   /widget.js\"'}</span>
          <span style={{ color: 'oklch(0.68 0.2 285)' }}>{'></script>'}</span>{'\n\n'}
          <span style={{ color: 'oklch(0.68 0.2 285)' }}>{'<div'}</span>
          <span style={{ color: 'oklch(0.72 0.15 195)' }}>{' id'}</span>
          <span style={{ color: 'oklch(0.72 0 0)' }}>{'='}</span>
          <span style={{ color: 'oklch(0.76 0.16 145)' }}>{'\"cf-widget\"'}</span>{'\n'}
          <span style={{ color: 'oklch(0.80 0.16 65)' }}>{'  data-bot-id'}</span>
          <span style={{ color: 'oklch(0.72 0 0)' }}>{'='}</span>
          <span style={{ color: 'oklch(0.76 0.16 145)' }}>{'\"bot_a1b2c3d4\"'}</span>{'\n'}
          <span style={{ color: 'oklch(0.80 0.16 65)' }}>{'  data-theme'}</span>
          <span style={{ color: 'oklch(0.72 0 0)' }}>{'='}</span>
          <span style={{ color: 'oklch(0.76 0.16 145)' }}>{'\"dark\"'}</span>
          <span style={{ color: 'oklch(0.68 0.2 285)' }}>{' />'}</span>
        </pre>
      </div>

      {/* Chat widget — right, in front */}
      <div
        className="absolute right-0 top-0 w-[280px] rounded-2xl overflow-hidden animate-float"
        style={{
          background: 'oklch(0.09 0.005 220 / 0.9)',
          backdropFilter: 'blur(20px)',
          borderColor: 'oklch(0.25 0.01 220 / 0.5)',
          border: '1px solid oklch(0.25 0.01 220 / 0.5)',
          boxShadow:
            '0 32px 80px oklch(0 0 0 / 0.7), 0 0 0 1px oklch(0.72 0.19 45 / 0.06)',
          animationDuration: '4s',
        }}
      >
        {/* Widget header */}
        <div
          className="px-4 py-3 flex items-center gap-2.5"
          style={{
            background: 'linear-gradient(135deg, #e85d04ee 0%, #f48c0699 100%)',
            boxShadow: '0 4px 20px #e85d0430',
          }}
        >
          <div className="w-8 h-8 rounded-full bg-white/20 border border-white/20 flex items-center justify-center text-base">
            🍕
          </div>
          <div>
            <p className="text-sm font-semibold text-white tracking-tight">Slice Bot</p>
            <div className="flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-green-300 animate-pulse inline-block" />
              <p className="text-xs text-white/80">Online · pizzeria.com</p>
            </div>
          </div>
        </div>

        {/* Messages */}
        <div className="px-3 py-3 space-y-2.5">
          {/* Bot message */}
          <div className="flex gap-2 items-end">
            <div
              className="w-6 h-6 rounded-full flex items-center justify-center text-[10px] shrink-0 border"
              style={{
                background: 'linear-gradient(135deg, #e85d0430, #f48c0620)',
                borderColor: '#e85d0430',
              }}
            >
              🍕
            </div>
            <div
              className="px-3 py-2 rounded-xl rounded-bl-sm text-xs leading-relaxed max-w-[200px]"
              style={{
                background: 'oklch(0.14 0.01 220)',
                color: 'oklch(0.85 0 0)',
                border: '1px solid oklch(0.22 0.02 220)',
              }}
            >
              Hey! Ready to order or book a table?
            </div>
          </div>

          {/* User message */}
          <div className="flex gap-2 items-end flex-row-reverse">
            <div
              className="px-3 py-2 rounded-xl rounded-br-sm text-xs leading-relaxed max-w-[180px]"
              style={{
                background: 'oklch(0.19 0 0)',
                color: 'oklch(0.88 0 0)',
                border: '1px solid oklch(0.26 0 0)',
              }}
            >
              {"What's the special today?"}
            </div>
          </div>

          {/* Bot typing */}
          <div className="flex gap-2 items-end">
            <div
              className="w-6 h-6 rounded-full flex items-center justify-center text-[10px] shrink-0 border"
              style={{
                background: 'linear-gradient(135deg, #e85d0430, #f48c0620)',
                borderColor: '#e85d0430',
              }}
            >
              🍕
            </div>
            <div
              className="px-3 py-2.5 rounded-xl rounded-bl-sm"
              style={{
                background: 'oklch(0.14 0.01 220)',
                border: '1px solid oklch(0.22 0.02 220)',
              }}
            >
              <div className="flex gap-1.5 items-center">
                <span className="w-1.5 h-1.5 bg-orange-400/60 rounded-full animate-bounce [animation-delay:0ms]" />
                <span className="w-1.5 h-1.5 bg-orange-400/60 rounded-full animate-bounce [animation-delay:150ms]" />
                <span className="w-1.5 h-1.5 bg-orange-400/60 rounded-full animate-bounce [animation-delay:300ms]" />
              </div>
            </div>
          </div>
        </div>

        {/* Suggested prompts */}
        <div className="px-3 pb-2 flex gap-1.5 flex-wrap">
          {['Order online', 'Book a table'].map((q) => (
            <button
              key={q}
              className="px-2.5 py-1 rounded-full text-[10px] font-medium border transition-colors"
              style={{
                background: 'oklch(0.72 0.19 45 / 0.08)',
                borderColor: 'oklch(0.72 0.19 45 / 0.25)',
                color: 'oklch(0.72 0.19 45)',
              }}
            >
              {q}
            </button>
          ))}
        </div>

        {/* Input */}
        <div
          className="px-3 py-2.5 flex gap-2 border-t"
          style={{ borderColor: 'oklch(0.22 0.01 220 / 0.5)' }}
        >
          <div
            className="flex-1 rounded-lg px-3 py-1.5 text-xs"
            style={{ background: 'oklch(0.13 0.005 220)', color: 'oklch(0.42 0 0)', border: '1px solid oklch(0.22 0.01 220)' }}
          >
            Type a message...
          </div>
          <button
            className="w-7 h-7 rounded-lg flex items-center justify-center shrink-0 text-xs font-bold"
            style={{ background: '#e85d04', color: 'white' }}
          >
            ↑
          </button>
        </div>

        {/* Branding */}
        <div
          className="px-3 py-1.5 flex items-center justify-center gap-1 border-t"
          style={{ borderColor: 'oklch(0.18 0 0)', background: 'oklch(0.07 0 0 / 0.5)' }}
        >
          <span className="text-[9px] font-mono" style={{ color: 'oklch(0.35 0 0)' }}>
            Powered by{' '}
          </span>
          <span
            className="text-[9px] font-semibold font-mono"
            style={{ color: 'oklch(0.72 0.19 45)' }}
          >
            Chatbot Factory
          </span>
        </div>
      </div>

      {/* Connector line between code and widget */}
      <svg
        className="absolute inset-0 w-full h-full pointer-events-none"
        style={{ opacity: 0.2 }}
      >
        <line x1="340" y1="120" x2="500" y2="80" stroke="oklch(0.72 0.19 45)" strokeWidth="1" strokeDasharray="4 4" />
      </svg>
    </div>
  )
}
