'use client'

import { useRef, useEffect, type ChangeEvent, type FormEvent } from 'react'
import { Send, Globe, Loader2, Bot, User, Sparkles, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { Badge } from '@/components/ui/badge'
import { cn } from '@/lib/utils'
import type { UIMessage } from 'ai'

// Extract text from a v6 UIMessage, stripping JSON config blocks from display
function getMessageText(msg: UIMessage): string {
  let text = ''
  if (msg.parts && msg.parts.length > 0) {
    text = msg.parts
      .filter((p): p is { type: 'text'; text: string } => p.type === 'text')
      .map((p) => p.text)
      .join('')
  } else {
    text = (msg as unknown as { content?: string }).content ?? ''
  }
  // Strip ```json ... ``` config blocks from assistant messages so users only see conversation
  if (msg.role === 'assistant') {
    text = text.replace(/```json\s*\n?[\s\S]*?```/g, '').trim()
  }
  return text
}

interface ArchitectPanelProps {
  messages: UIMessage[]
  input: string
  setInput: (value: string) => void
  onInputChange: (e: ChangeEvent<HTMLInputElement> | ChangeEvent<HTMLTextAreaElement>) => void
  onSubmit: (e: FormEvent<HTMLFormElement>) => void
  isProcessing: boolean
}

const SUGGESTED_PROMPTS = [
  'We run a local pizza restaurant in Chicago with dine-in and delivery.',
  'I own a boutique fitness studio offering yoga and pilates classes.',
  'We\'re a SaaS startup offering project management tools for remote teams.',
]

export function ArchitectPanel({ messages, input, setInput, onInputChange, onSubmit, isProcessing }: ArchitectPanelProps) {
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const textareaRef = useRef<HTMLTextAreaElement>(null)

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      // Submit the form programmatically
      const form = (e.target as HTMLElement).closest('form')
      if (form) form.requestSubmit()
    }
  }

  const handleSuggestedClick = (prompt: string) => {
    setInput(prompt)
    textareaRef.current?.focus()
  }

  return (
    <div className="flex flex-col h-full">
      {/* Header — etched console panel */}
      <div
        className="flex items-center justify-between px-5 py-4 relative z-10 glass-panel etched-border"
      >
        {/* Light-pipe accent line */}
        <div
          className="absolute bottom-0 left-4 right-4 h-px"
          style={{
            background: 'linear-gradient(90deg, transparent, oklch(0.72 0.15 195 / 0.4), oklch(0.5 0.12 260 / 0.3), oklch(0.72 0.15 195 / 0.4), transparent)',
          }}
        />
        <div className="flex items-center gap-3">
          <div
            className="w-9 h-9 rounded-xl flex items-center justify-center relative overflow-hidden light-pipe"
            style={{
              background: 'linear-gradient(135deg, oklch(0.72 0.15 195), oklch(0.55 0.16 270))',
              boxShadow: '0 0 24px oklch(0.72 0.15 195 / 0.4), inset 0 1px 0 oklch(1 0 0 / 0.2)',
            }}
          >
            <Sparkles className="w-4.5 h-4.5 text-white" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/25 to-transparent" />
          </div>
          <div>
            <h2 className="text-sm font-bold tracking-tight" style={{ color: 'oklch(0.98 0 0)', textShadow: '0 0 20px oklch(0.72 0.15 195 / 0.2)' }}>The Architect</h2>
            <div className="flex items-center gap-2">
              <p className="text-xs font-medium" style={{ color: 'oklch(0.55 0.08 195)' }}>Business Analysis Engine</p>
              <div className="w-1 h-1 rounded-full" style={{ background: 'oklch(0.72 0.15 195 / 0.5)' }} />
              <span className="text-xs font-mono" style={{ color: 'oklch(0.4 0 0)' }}>v2.1</span>
            </div>
          </div>
        </div>
        {isProcessing && (
          <Badge
            variant="outline"
            className="gap-1.5 border-primary/40 bg-primary/8 text-primary text-xs font-medium animate-badge-breathe"
            style={{ borderColor: 'oklch(0.72 0.15 195 / 0.35)' }}
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-60" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary" />
            </span>
            Generating...
          </Badge>
        )}
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-5 py-4 space-y-4 scrollbar-thin">
        {messages.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full gap-6 py-10 relative">
            {/* Network graph background */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-30" viewBox="0 0 400 400" fill="none">
              {/* Nodes */}
              <circle cx="200" cy="200" r="4" fill="oklch(0.72 0.15 195)" style={{ animation: 'pulse-node 3s ease-in-out infinite' }} />
              <circle cx="120" cy="140" r="3" fill="oklch(0.5 0.12 260)" style={{ animation: 'pulse-node 3s ease-in-out infinite 0.5s' }} />
              <circle cx="280" cy="120" r="3" fill="oklch(0.55 0.14 240)" style={{ animation: 'pulse-node 3s ease-in-out infinite 1s' }} />
              <circle cx="320" cy="220" r="2.5" fill="oklch(0.72 0.15 195)" style={{ animation: 'pulse-node 3s ease-in-out infinite 1.5s' }} />
              <circle cx="100" cy="260" r="2.5" fill="oklch(0.45 0.1 270)" style={{ animation: 'pulse-node 3s ease-in-out infinite 2s' }} />
              <circle cx="260" cy="300" r="3" fill="oklch(0.5 0.12 260)" style={{ animation: 'pulse-node 3s ease-in-out infinite 2.5s' }} />
              <circle cx="160" cy="320" r="2" fill="oklch(0.55 0.14 240)" style={{ animation: 'pulse-node 3s ease-in-out infinite 0.8s' }} />
              <circle cx="340" cy="160" r="2" fill="oklch(0.4 0.08 270)" style={{ animation: 'pulse-node 3s ease-in-out infinite 1.2s' }} />
              <circle cx="80" cy="180" r="2" fill="oklch(0.45 0.1 240)" style={{ animation: 'pulse-node 3s ease-in-out infinite 1.8s' }} />
              {/* Connecting lines */}
              <line x1="200" y1="200" x2="120" y2="140" stroke="oklch(0.72 0.15 195 / 0.3)" strokeWidth="1" strokeDasharray="4 4" style={{ animation: 'dash-flow 2s linear infinite' }} />
              <line x1="200" y1="200" x2="280" y2="120" stroke="oklch(0.5 0.12 260 / 0.25)" strokeWidth="1" strokeDasharray="4 4" style={{ animation: 'dash-flow 2s linear infinite 0.3s' }} />
              <line x1="200" y1="200" x2="320" y2="220" stroke="oklch(0.55 0.14 240 / 0.25)" strokeWidth="1" strokeDasharray="4 4" style={{ animation: 'dash-flow 2s linear infinite 0.6s' }} />
              <line x1="200" y1="200" x2="100" y2="260" stroke="oklch(0.45 0.1 270 / 0.2)" strokeWidth="1" strokeDasharray="4 4" style={{ animation: 'dash-flow 2s linear infinite 0.9s' }} />
              <line x1="200" y1="200" x2="260" y2="300" stroke="oklch(0.5 0.12 260 / 0.25)" strokeWidth="1" strokeDasharray="4 4" style={{ animation: 'dash-flow 2s linear infinite 1.2s' }} />
              <line x1="120" y1="140" x2="80" y2="180" stroke="oklch(0.4 0.08 260 / 0.15)" strokeWidth="0.5" strokeDasharray="2 2" />
              <line x1="280" y1="120" x2="340" y2="160" stroke="oklch(0.4 0.08 260 / 0.15)" strokeWidth="0.5" strokeDasharray="2 2" />
              <line x1="260" y1="300" x2="160" y2="320" stroke="oklch(0.4 0.08 260 / 0.15)" strokeWidth="0.5" strokeDasharray="2 2" />
            </svg>

            <div
              className="w-18 h-18 rounded-2xl flex items-center justify-center relative z-10 light-pipe"
              style={{
                background: 'linear-gradient(135deg, oklch(0.72 0.15 195 / 0.2), oklch(0.5 0.16 270 / 0.15))',
                boxShadow: '0 0 40px oklch(0.72 0.15 195 / 0.3), inset 0 1px 0 oklch(1 0 0 / 0.1)',
                width: '72px',
                height: '72px',
              }}
            >
              <Bot className="w-9 h-9" style={{ color: 'oklch(0.72 0.15 195)', filter: 'drop-shadow(0 0 8px oklch(0.72 0.15 195 / 0.5))' }} />
            </div>
            <div className="text-center space-y-3 relative z-10">
              <h3
                className="text-lg font-bold tracking-tight"
                style={{
                  color: 'oklch(0.98 0 0)',
                  textShadow: '0 0 30px oklch(0.72 0.15 195 / 0.3)',
                }}
              >
                Tell me about your business
              </h3>
              <p className="text-sm max-w-xs leading-relaxed" style={{ color: 'oklch(0.55 0 0)' }}>
                Describe what you do, or paste your website URL. I&apos;ll build a custom AI chatbot configured for your needs.
              </p>
            </div>
            <div className="w-full space-y-3 relative z-10">
              {SUGGESTED_PROMPTS.map((prompt, i) => (
                <button
                  key={i}
                  onClick={() => handleSuggestedClick(prompt)}
                  className="w-full text-left px-4 py-3.5 rounded-xl transition-all neon-glow-hover group glass-panel light-pipe relative overflow-hidden"
                >
                  {/* Subtle line graph accent */}
                  <div
                    className="absolute inset-x-4 top-1/2 h-px -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity"
                    style={{ background: 'linear-gradient(90deg, transparent, oklch(0.72 0.15 195 / 0.2), transparent)' }}
                  />
                  <span className="text-sm transition-colors relative z-10 group-hover:text-foreground" style={{ color: 'oklch(0.6 0 0)' }}>{prompt}</span>
                </button>
              ))}
            </div>
          </div>
        ) : (
          messages.map((msg) => (
            <div
              key={msg.id}
              className={cn('flex gap-3 animate-message-in', msg.role === 'user' ? 'flex-row-reverse' : 'flex-row')}
            >
              <div className={cn(
                'w-7 h-7 rounded-full flex items-center justify-center shrink-0 mt-0.5',
                msg.role === 'user'
                  ? 'bg-primary/10 border border-primary/20'
                  : 'border'
              )}
              style={msg.role === 'assistant' ? {
                background: 'linear-gradient(135deg, oklch(0.15 0.025 240), oklch(0.12 0.015 220))',
                borderColor: 'oklch(0.22 0.03 230)',
              } : {}}
              >
                {msg.role === 'user'
                  ? <User className="w-3.5 h-3.5 text-primary" />
                  : <Bot className="w-3.5 h-3.5" style={{ color: 'oklch(0.72 0.15 195 / 0.7)' }} />
                }
              </div>
              <div className={cn(
                'max-w-[80%] space-y-1.5',
                msg.role === 'user' ? 'items-end' : 'items-start'
              )}>
                {getMessageText(msg) ? (
                  <div
                    className={cn('px-3.5 py-2.5 rounded-xl text-sm leading-relaxed border whitespace-pre-wrap')}
                    style={msg.role === 'user' ? {
                      background: 'oklch(0.19 0 0)',
                      borderColor: 'oklch(0.26 0 0)',
                      color: 'oklch(0.88 0 0)',
                      borderRadius: '12px 12px 4px 12px',
                    } : {
                      background: 'linear-gradient(145deg, oklch(0.13 0.02 240), oklch(0.105 0.015 220))',
                      borderColor: 'oklch(0.22 0.03 230)',
                      color: 'oklch(0.88 0 0)',
                      borderRadius: '4px 12px 12px 12px',
                    }}
                  >
                    {getMessageText(msg)}
                  </div>
                ) : null}
              </div>
            </div>
          ))
        )}
        {isProcessing && messages.length > 0 && messages[messages.length - 1]?.role === 'user' && (
          <div className="flex gap-3 animate-message-in">
            <div
              className="w-7 h-7 rounded-full flex items-center justify-center shrink-0 border"
              style={{
                background: 'linear-gradient(135deg, oklch(0.15 0.025 240), oklch(0.12 0.015 220))',
                borderColor: 'oklch(0.22 0.03 230)',
              }}
            >
              <Bot className="w-3.5 h-3.5" style={{ color: 'oklch(0.72 0.15 195 / 0.7)' }} />
            </div>
            <div
              className="px-3.5 py-3 rounded-xl border"
              style={{
                background: 'linear-gradient(145deg, oklch(0.13 0.02 240), oklch(0.105 0.015 220))',
                borderColor: 'oklch(0.22 0.03 230)',
                borderRadius: '4px 12px 12px 12px',
              }}
            >
              <div className="flex gap-1.5 items-center">
                <span className="w-1.5 h-1.5 bg-primary/50 rounded-full animate-bounce [animation-delay:0ms]" />
                <span className="w-1.5 h-1.5 bg-primary/50 rounded-full animate-bounce [animation-delay:150ms]" />
                <span className="w-1.5 h-1.5 bg-primary/50 rounded-full animate-bounce [animation-delay:300ms]" />
              </div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input — data console */}
      <form
        onSubmit={onSubmit}
        className="px-5 py-4 space-y-3 relative z-10 glass-panel"
      >
        {/* Top light-pipe accent */}
        <div
          className="absolute top-0 left-4 right-4 h-px"
          style={{
            background: 'linear-gradient(90deg, transparent, oklch(0.72 0.15 195 / 0.3), oklch(0.5 0.12 260 / 0.2), oklch(0.72 0.15 195 / 0.3), transparent)',
          }}
        />
        {input?.startsWith('http') && (
          <div
            className="flex items-center gap-2 px-3 py-2.5 rounded-lg border"
            style={{
              background: 'oklch(0.72 0.15 195 / 0.08)',
              borderColor: 'oklch(0.72 0.15 195 / 0.3)',
              boxShadow: '0 0 12px oklch(0.72 0.15 195 / 0.1)',
            }}
          >
            <Globe className="w-3.5 h-3.5 shrink-0" style={{ color: 'oklch(0.72 0.15 195)' }} />
            <span className="text-xs truncate flex-1" style={{ color: 'oklch(0.72 0.15 195)' }}>{input}</span>
            <button type="button" onClick={() => setInput('')}>
              <X className="w-3.5 h-3.5 transition-colors" style={{ color: 'oklch(0.72 0.15 195 / 0.6)' }} />
            </button>
          </div>
        )}
        <div className="flex gap-2 items-end">
          <Textarea
            ref={textareaRef}
            value={input}
            onChange={onInputChange}
            onKeyDown={handleKeyDown}
            placeholder="Describe your business or paste a URL..."
            className="resize-none min-h-[52px] max-h-[120px] text-sm rounded-xl transition-all glow-input light-pipe"
            style={{
              background: 'linear-gradient(135deg, oklch(0.1 0.012 260 / 0.8), oklch(0.08 0.008 245 / 0.9))',
              borderColor: 'oklch(0.25 0.02 260 / 0.5)',
              color: 'oklch(0.92 0 0)',
              boxShadow: 'inset 0 2px 4px oklch(0 0 0 / 0.2)',
            }}
            rows={1}
            disabled={isProcessing}
          />
          <Button
            type="submit"
            size="icon"
            disabled={!input?.trim() || isProcessing}
            className="shrink-0 h-12 w-12 rounded-xl disabled:opacity-40 neon-glow-hover transition-all"
            style={{
              background: 'linear-gradient(135deg, oklch(0.72 0.15 195), oklch(0.55 0.18 260))',
              boxShadow: '0 0 20px oklch(0.72 0.15 195 / 0.3)',
            }}
          >
            {isProcessing ? (
              <Loader2 className="w-4 h-4 animate-spin text-white" />
            ) : (
              <Send className="w-4 h-4 text-white" />
            )}
          </Button>
        </div>
        <p className="text-xs text-center" style={{ color: 'oklch(0.4 0 0)' }}>
          Press <kbd className="px-1.5 py-0.5 rounded text-xs font-mono" style={{ background: 'oklch(0.12 0.01 260)', border: '1px solid oklch(0.2 0.02 260 / 0.5)', color: 'oklch(0.5 0 0)' }}>Enter</kbd> to send
        </p>
      </form>
    </div>
  )
}
