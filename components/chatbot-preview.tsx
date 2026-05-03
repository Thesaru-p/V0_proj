'use client'

import { useState, useRef, useEffect } from 'react'
import { Send, Minimize2, Cpu, Sparkles } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { cn } from '@/lib/utils'

// Professional bot icon component
function BotIcon({ color, size = 'md' }: { color: string; size?: 'sm' | 'md' }) {
  const s = size === 'sm' ? 'w-3 h-3' : 'w-4 h-4'
  return <Cpu className={s} style={{ color }} />
}

export interface ChatbotConfig {
  name: string
  tagline: string
  primaryColor: string
  welcomeMessage: string
  suggestedQuestions: string[]
  businessName: string
}

interface ChatbotPreviewProps {
  config: ChatbotConfig
  websiteContent?: string
}

type PreviewMessage = {
  id: string
  role: 'user' | 'bot'
  content: string
}

export function ChatbotPreview({ config, websiteContent }: ChatbotPreviewProps) {
  const [messages, setMessages] = useState<PreviewMessage[]>([
    { id: '0', role: 'bot', content: config.welcomeMessage },
  ])
  const [input, setInput] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const [minimized, setMinimized] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, isTyping])

  const handleSend = async (text?: string) => {
    const messageText = text || input.trim()
    if (!messageText || isTyping) return

    const userMsg: PreviewMessage = { id: Date.now().toString(), role: 'user', content: messageText }
    setMessages(prev => [...prev, userMsg])
    setInput('')
    setIsTyping(true)

    try {
      // Build conversation history for the API (excluding the welcome message)
      const apiMessages = [...messages.filter(m => m.id !== '0'), userMsg].map(m => ({
        role: m.role === 'bot' ? 'assistant' : 'user',
        content: m.content,
      }))

      const response = await fetch('/api/demo-chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: apiMessages,
          config: {
            name: config.name,
            tagline: config.tagline,
            businessName: config.businessName,
            welcomeMessage: config.welcomeMessage,
          },
          websiteContent: websiteContent || '',
        }),
      })

      if (!response.ok) throw new Error('API error')

      // Read the streaming response
      const reader = response.body?.getReader()
      if (!reader) throw new Error('No reader')

      const decoder = new TextDecoder()
      let botText = ''
      const botMsgId = (Date.now() + 1).toString()

      // Add empty bot message that we'll stream into
      setMessages(prev => [...prev, { id: botMsgId, role: 'bot', content: '' }])
      setIsTyping(false)

      while (true) {
        const { done, value } = await reader.read()
        if (done) break

        const chunk = decoder.decode(value, { stream: true })
        // Parse SSE events — look for text-delta events
        const lines = chunk.split('\n')
        for (const line of lines) {
          if (line.startsWith('data: ')) {
            const data = line.slice(6).trim()
            if (data === '[DONE]') break
            try {
              const parsed = JSON.parse(data)
              if (parsed.type === 'text-delta' && parsed.delta) {
                botText += parsed.delta
                setMessages(prev =>
                  prev.map(m => m.id === botMsgId ? { ...m, content: botText } : m)
                )
              }
            } catch {
              // Not valid JSON, skip
            }
          }
        }
      }
    } catch {
      // Fallback to generic response on error
      const fallbackMsg: PreviewMessage = {
        id: (Date.now() + 1).toString(),
        role: 'bot',
        content: `Thanks for your question! I'm ${config.name}, the AI assistant for ${config.businessName}. I'd be happy to help with that.`,
      }
      setMessages(prev => [...prev, fallbackMsg])
      setIsTyping(false)
    }
  }

  // Derive a slightly lighter variant of primaryColor for gradient
  const headerGradient = `linear-gradient(135deg, ${config.primaryColor}ee 0%, ${config.primaryColor}99 100%)`

  return (
    <div className="flex flex-col h-full items-center justify-center p-8 relative">
      {/* Ambient glow behind the widget */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `radial-gradient(ellipse 60% 40% at 50% 60%, ${config.primaryColor}0d 0%, transparent 70%)`,
        }}
      />

      {/* Browser chrome mock — floating glass panel */}
      <div
        className="w-full max-w-sm relative z-10"
        style={{
          filter: 'drop-shadow(0 32px 64px oklch(0 0 0 / 0.7)) drop-shadow(0 8px 24px oklch(0 0 0 / 0.5))',
        }}
      >
        {/* Floating glass browser bar */}
        <div
          className="rounded-t-2xl px-4 py-3 flex items-center gap-3 light-pipe relative overflow-hidden"
          style={{
            background: 'linear-gradient(135deg, oklch(0.14 0.015 250 / 0.85), oklch(0.1 0.01 240 / 0.9))',
            backdropFilter: 'blur(20px)',
          }}
        >
          {/* Subtle glow accent */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{ background: `linear-gradient(135deg, ${config.primaryColor}08 0%, transparent 50%)` }}
          />
          <div className="flex gap-2">
            <div className="w-3 h-3 rounded-full" style={{ background: 'oklch(0.65 0.2 25)', boxShadow: '0 0 6px oklch(0.65 0.2 25 / 0.4)' }} />
            <div className="w-3 h-3 rounded-full" style={{ background: 'oklch(0.75 0.18 85)', boxShadow: '0 0 6px oklch(0.75 0.18 85 / 0.4)' }} />
            <div className="w-3 h-3 rounded-full" style={{ background: 'oklch(0.7 0.18 145)', boxShadow: '0 0 6px oklch(0.7 0.18 145 / 0.4)' }} />
          </div>
          <div
            className="flex-1 mx-1 rounded-lg px-3 py-1 text-xs font-mono truncate light-pipe relative"
            style={{
              background: 'linear-gradient(135deg, oklch(0.08 0.01 250 / 0.8), oklch(0.06 0.005 240 / 0.9))',
              color: 'oklch(0.6 0 0)',
            }}
          >
            <span style={{ color: 'oklch(0.72 0.15 195 / 0.6)' }}>https://</span>
            {config.businessName.toLowerCase().replace(/\s+/g, '')}.com
          </div>
        </div>
        {/* Glass page body with integrated glow */}
        <div
          className="h-28 flex items-center justify-center relative overflow-hidden light-pipe holo-shimmer"
          style={{
            background: 'linear-gradient(180deg, oklch(0.095 0.01 250 / 0.8), oklch(0.075 0.008 240 / 0.9))',
            backdropFilter: 'blur(16px)',
          }}
        >
          {/* Line graph decoration */}
          <svg className="absolute inset-0 w-full h-full opacity-20 pointer-events-none" preserveAspectRatio="none" viewBox="0 0 400 100">
            <path
              d="M0,80 Q50,70 100,75 T200,60 T300,70 T400,50"
              fill="none"
              stroke={config.primaryColor}
              strokeWidth="1"
              strokeDasharray="4 2"
              style={{ filter: `drop-shadow(0 0 4px ${config.primaryColor})` }}
            />
          </svg>
          <div className="text-center space-y-2 opacity-30 relative z-10">
            <div className="w-8 h-8 rounded-lg mx-auto" style={{ background: 'oklch(0.25 0 0)' }} />
            <div className="w-28 h-2.5 rounded mx-auto" style={{ background: 'oklch(0.25 0 0)' }} />
            <div className="w-36 h-2 rounded mx-auto" style={{ background: 'oklch(0.2 0 0)' }} />
          </div>
          <p className="absolute bottom-2.5 left-4 text-[10px] font-mono" style={{ color: 'oklch(0.35 0 0)' }}>your-website.com</p>
        </div>
      </div>

      {/* Chat widget — integrated glass pane */}
      <div
        className="w-full max-w-sm -mt-px relative z-10"
        style={{
          filter: 'drop-shadow(0 32px 64px oklch(0 0 0 / 0.7)) drop-shadow(0 8px 24px oklch(0 0 0 / 0.5))',
        }}
      >
        {/* Widget bubble (minimized state) */}
        {minimized ? (
          <div
            className="flex justify-end border-x border-b rounded-b-xl pb-4 pr-4"
            style={{
              background: 'linear-gradient(180deg, oklch(0.095 0.012 250 / 0.85), oklch(0.075 0.008 240 / 0.9))',
              backdropFilter: 'blur(12px)',
              borderColor: 'oklch(0.28 0.02 250 / 0.5)',
            }}
          >
            <button
              onClick={() => setMinimized(false)}
              className="w-14 h-14 rounded-2xl flex items-center justify-center transition-all hover:scale-105 mt-4 relative overflow-hidden"
              style={{
                background: `linear-gradient(135deg, ${config.primaryColor}, ${config.primaryColor}cc, oklch(0.5 0.15 270))`,
                boxShadow: `0 8px 32px ${config.primaryColor}50, 0 0 60px ${config.primaryColor}20`,
              }}
            >
              <BotIcon color="white" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/15 to-transparent" />
            </button>
          </div>
        ) : (
          <div
            className="rounded-b-2xl overflow-hidden scanlines relative light-pipe"
            style={{
              background: 'linear-gradient(180deg, oklch(0.095 0.015 250 / 0.95), oklch(0.07 0.01 240 / 0.98))',
              backdropFilter: 'blur(20px)',
              boxShadow: `0 0 60px ${config.primaryColor}20, inset 0 1px 0 oklch(1 0 0 / 0.04), inset 0 0 40px oklch(0.72 0.15 195 / 0.02)`,
            }}
          >
            {/* Holographic glow overlay */}
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background: `linear-gradient(135deg, ${config.primaryColor}0a 0%, transparent 40%, oklch(0.5 0.14 260 / 0.06) 100%)`,
              }}
            />

            {/* Widget header — gradient with drop shadow */}
            <div
              className="px-4 py-3.5 flex items-center justify-between relative z-10"
              style={{
                background: `linear-gradient(135deg, ${config.primaryColor} 0%, ${config.primaryColor}cc 50%, oklch(0.45 0.15 270) 150%)`,
                boxShadow: `0 8px 32px ${config.primaryColor}40, inset 0 1px 0 oklch(1 0 0 / 0.15)`,
              }}
            >
              <div className="flex items-center gap-3">
                <div
                  className="w-9 h-9 rounded-xl flex items-center justify-center relative overflow-hidden"
                  style={{
                    background: 'oklch(1 0 0 / 0.15)',
                    backdropFilter: 'blur(8px)',
                    border: '1px solid oklch(1 0 0 / 0.2)',
                  }}
                >
                  <BotIcon color="white" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent" />
                </div>
                <div>
                  <p className="text-sm font-bold text-white tracking-tight">{config.name}</p>
                  <div className="flex items-center gap-1.5">
                    <div className="w-1.5 h-1.5 bg-green-300 rounded-full" style={{ boxShadow: '0 0 6px oklch(0.8 0.2 145)' }} />
                    <p className="text-xs text-white/70 font-medium">Online now</p>
                  </div>
                </div>
              </div>
              <div className="flex gap-1">
                <button
                  onClick={() => setMinimized(true)}
                  className="w-7 h-7 rounded-lg flex items-center justify-center hover:bg-white/20 transition-colors"
                  style={{ background: 'oklch(0 0 0 / 0.1)' }}
                >
                  <Minimize2 className="w-3.5 h-3.5 text-white/80" />
                </button>
              </div>
            </div>

            {/* Messages */}
            <div className="h-52 overflow-y-auto px-3 py-3 space-y-3 relative z-10" style={{ background: 'transparent' }}>
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={cn('flex gap-2.5 animate-message-in', msg.role === 'user' ? 'flex-row-reverse' : 'flex-row')}
                >
                  {msg.role === 'bot' && (
                    <div
                      className="w-7 h-7 rounded-lg flex items-center justify-center shrink-0 mt-0.5"
                      style={{
                        background: `linear-gradient(135deg, ${config.primaryColor}25, ${config.primaryColor}15)`,
                        border: `1px solid ${config.primaryColor}30`,
                      }}
                    >
                      <BotIcon color={config.primaryColor} size="sm" />
                    </div>
                  )}
                  <div
                    className={cn(
                      'max-w-[75%] px-4 py-3 text-xs leading-relaxed',
                      msg.role === 'user'
                        ? 'text-white rounded-2xl rounded-tr-sm'
                        : 'rounded-2xl rounded-tl-sm light-pipe'
                    )}
                    style={msg.role === 'user' ? {
                      background: `linear-gradient(135deg, ${config.primaryColor}, ${config.primaryColor}cc)`,
                      boxShadow: `0 4px 16px ${config.primaryColor}35, inset 0 1px 0 oklch(1 0 0 / 0.15)`,
                    } : {
                      background: 'linear-gradient(135deg, oklch(0.13 0.015 250 / 0.85), oklch(0.1 0.01 240 / 0.9))',
                      color: 'oklch(0.88 0 0)',
                      boxShadow: 'inset 0 1px 0 oklch(1 0 0 / 0.03)',
                    }}
                  >
                    {msg.content || (
                      <div className="flex gap-1.5 items-center">
                        <span className="w-1.5 h-1.5 rounded-full animate-bounce [animation-delay:0ms]" style={{ background: config.primaryColor }} />
                        <span className="w-1.5 h-1.5 rounded-full animate-bounce [animation-delay:150ms]" style={{ background: config.primaryColor + '80' }} />
                        <span className="w-1.5 h-1.5 rounded-full animate-bounce [animation-delay:300ms]" style={{ background: config.primaryColor + '50' }} />
                      </div>
                    )}
                  </div>
                </div>
              ))}
              {isTyping && (
                <div className="flex gap-2.5 animate-message-in">
                  <div
                    className="w-7 h-7 rounded-lg flex items-center justify-center shrink-0"
                    style={{
                      background: `linear-gradient(135deg, ${config.primaryColor}25, ${config.primaryColor}15)`,
                      border: `1px solid ${config.primaryColor}30`,
                    }}
                  >
                    <BotIcon color={config.primaryColor} size="sm" />
                  </div>
                  <div
                    className="px-3.5 py-3 rounded-2xl rounded-tl-sm"
                    style={{
                      background: 'oklch(0.12 0.01 250 / 0.8)',
                      border: '1px solid oklch(0.22 0.02 250 / 0.5)',
                    }}
                  >
                    <div className="flex gap-1.5 items-center">
                      <span className="w-1.5 h-1.5 rounded-full animate-bounce [animation-delay:0ms]" style={{ background: config.primaryColor }} />
                      <span className="w-1.5 h-1.5 rounded-full animate-bounce [animation-delay:150ms]" style={{ background: config.primaryColor + '80' }} />
                      <span className="w-1.5 h-1.5 rounded-full animate-bounce [animation-delay:300ms]" style={{ background: config.primaryColor + '50' }} />
                    </div>
                  </div>
                </div>
              )}

              {/* Suggested questions — show only at start */}
              {messages.length === 1 && !isTyping && (
                <div className="flex flex-wrap gap-2 mt-2">
                  {config.suggestedQuestions.map((q, i) => (
                    <button
                      key={i}
                      onClick={() => handleSend(q)}
                      className="text-xs px-3 py-1.5 rounded-full transition-all hover:scale-[1.02]"
                      style={{
                        background: `linear-gradient(135deg, ${config.primaryColor}15, ${config.primaryColor}08)`,
                        border: `1px solid ${config.primaryColor}30`,
                        color: config.primaryColor,
                      }}
                    >
                      {q}
                    </button>
                  ))}
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <div
              className="px-3 py-3 border-t flex gap-2 relative z-10"
              style={{
                borderColor: 'oklch(0.22 0.02 250 / 0.4)',
                background: 'linear-gradient(180deg, oklch(0.1 0.01 250 / 0.6), oklch(0.08 0.008 240 / 0.8))',
              }}
            >
              <input
                value={input}
                onChange={e => setInput(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && handleSend()}
                placeholder={`Ask ${config.name}...`}
                className="flex-1 bg-transparent text-xs outline-none"
                style={{ color: 'oklch(0.85 0 0)' }}
              />
              <button
                onClick={() => handleSend()}
                disabled={!input.trim() || isTyping}
                className="w-8 h-8 rounded-lg flex items-center justify-center transition-all disabled:opacity-40 hover:scale-105"
                style={{
                  background: `linear-gradient(135deg, ${config.primaryColor}, ${config.primaryColor}cc)`,
                  boxShadow: `0 2px 8px ${config.primaryColor}40`,
                }}
              >
                <Send className="w-3.5 h-3.5 text-white" />
              </button>
            </div>

            {/* Branding */}
            <div
              className="px-3 py-2 flex items-center justify-center gap-1.5 border-t relative z-10"
              style={{
                borderColor: 'oklch(0.18 0.01 250 / 0.3)',
                background: 'oklch(0.07 0.005 240 / 0.6)',
              }}
            >
              <span className="text-[10px] font-medium" style={{ color: 'oklch(0.4 0 0)' }}>Powered by</span>
              <span className="text-[10px] font-bold" style={{ color: 'oklch(0.72 0.15 195 / 0.7)' }}>Chatbot Factory</span>
            </div>
          </div>
        )}
      </div>

      {/* Config badge */}
      <div className="mt-4 flex items-center gap-2">
        <Badge variant="outline" className="text-xs border-border text-muted-foreground gap-1.5">
          <div className="w-2 h-2 rounded-full" style={{ backgroundColor: config.primaryColor }} />
          {config.businessName}
        </Badge>
      </div>
    </div>
  )
}
