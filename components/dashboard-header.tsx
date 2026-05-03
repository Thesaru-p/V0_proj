import { Cpu, LifeBuoy, Settings, Activity } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'

export function DashboardHeader() {
  return (
    <header
      className="h-14 flex items-center justify-between px-6 shrink-0 sticky top-0 z-20 relative glass-panel etched-border"
    >
      {/* Bottom light-pipe accent */}
      <div
        className="absolute bottom-0 left-0 right-0 h-px"
        style={{
          background: 'linear-gradient(90deg, transparent 5%, oklch(0.72 0.15 195 / 0.4) 20%, oklch(0.5 0.12 260 / 0.25) 50%, oklch(0.72 0.15 195 / 0.4) 80%, transparent 95%)',
        }}
      />

      {/* Logo */}
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-3">
          <div
            className="w-8 h-8 rounded-xl flex items-center justify-center relative overflow-hidden light-pipe"
            style={{
              background: 'linear-gradient(135deg, oklch(0.72 0.15 195), oklch(0.55 0.18 260))',
              boxShadow: '0 0 20px oklch(0.72 0.15 195 / 0.5), inset 0 1px 0 oklch(1 0 0 / 0.2)',
            }}
          >
            <Cpu className="w-4 h-4 text-white" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/25 to-transparent" />
          </div>
          <span className="text-sm font-bold tracking-tight" style={{ color: 'oklch(0.98 0 0)', textShadow: '0 0 20px oklch(0.72 0.15 195 / 0.15)' }}>
            Chatbot <span style={{ color: 'oklch(0.72 0.15 195)', filter: 'drop-shadow(0 0 6px oklch(0.72 0.15 195 / 0.4))' }}>Factory</span>
          </span>
        </div>
        <Badge
          variant="outline"
          className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 light-pipe"
          style={{
            background: 'linear-gradient(135deg, oklch(0.72 0.15 195 / 0.15), oklch(0.55 0.18 260 / 0.1))',
            color: 'oklch(0.72 0.15 195)',
            boxShadow: '0 0 12px oklch(0.72 0.15 195 / 0.2)',
          }}
        >
          Beta
        </Badge>
        {/* Live indicator */}
        <div
          className="hidden lg:flex items-center gap-2 px-3 py-1.5 rounded-lg light-pipe"
          style={{ background: 'linear-gradient(135deg, oklch(0.1 0.01 250 / 0.6), oklch(0.08 0.008 240 / 0.8))' }}
        >
          <Activity className="w-3 h-3" style={{ color: 'oklch(0.7 0.18 145)', animation: 'data-pulse 2s ease-in-out infinite', filter: 'drop-shadow(0 0 4px oklch(0.7 0.18 145 / 0.5))' }} />
          <span className="text-xs font-mono font-medium" style={{ color: 'oklch(0.5 0 0)' }}>System Online</span>
        </div>
      </div>

      {/* Center nav */}
      <nav className="hidden md:flex items-center gap-1.5">
        {['Dashboard', 'Bots', 'Analytics', 'Docs'].map(item => (
          <button
            key={item}
            className={`px-4 py-2 text-xs font-semibold rounded-lg transition-all neon-glow-hover ${item === 'Dashboard' ? 'light-pipe' : ''}`}
            style={item === 'Dashboard' ? {
              background: 'linear-gradient(135deg, oklch(0.72 0.15 195 / 0.18), oklch(0.55 0.18 260 / 0.12))',
              color: 'oklch(0.72 0.15 195)',
              boxShadow: 'inset 0 1px 0 oklch(1 0 0 / 0.05)',
            } : {
              color: 'oklch(0.5 0 0)',
            }}
          >
            {item}
          </button>
        ))}
      </nav>

      {/* Right actions */}
      <div className="flex items-center gap-2">
        <Button
          variant="ghost"
          size="icon"
          className="w-8 h-8 rounded-lg transition-all neon-glow-hover"
          style={{ color: 'oklch(0.5 0 0)', background: 'transparent' }}
        >
          <LifeBuoy className="w-4 h-4" />
        </Button>
        <Button
          variant="ghost"
          size="icon"
          className="w-8 h-8 rounded-lg transition-all neon-glow-hover"
          style={{ color: 'oklch(0.5 0 0)', background: 'transparent' }}
        >
          <Settings className="w-4 h-4" />
        </Button>
        <div
          className="w-9 h-9 rounded-xl flex items-center justify-center text-xs font-bold transition-all light-pipe"
          style={{
            background: 'linear-gradient(135deg, oklch(0.72 0.15 195 / 0.25), oklch(0.55 0.18 260 / 0.18))',
            color: 'oklch(0.72 0.15 195)',
            boxShadow: '0 0 12px oklch(0.72 0.15 195 / 0.2)',
          }}
        >
          JD
        </div>
      </div>
    </header>
  )
}
