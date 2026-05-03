'use client'

import { useState, useMemo } from 'react'
import { useChat } from '@ai-sdk/react'
import { DashboardHeader } from '@/components/dashboard-header'
import { ArchitectPanel } from '@/components/architect-panel'
import { OutputPanel } from '@/components/output-panel'
import type { ChatbotConfig } from '@/components/chatbot-preview'
import type { UIMessage } from 'ai'

const DEFAULT_CONFIG: ChatbotConfig = {
  name: 'Aria',
  tagline: 'Your intelligent business assistant',
  primaryColor: '#06b6d4',
  welcomeMessage: "Hi! I'm Aria, your AI assistant. I'm here to help answer questions and guide you. What can I do for you today?",
  suggestedQuestions: ['Learn more', 'Get in touch', 'See our services'],
  businessName: 'Your Business',
}

// Extract text from a v6 UIMessage
function getMessageText(msg: UIMessage): string {
  if (msg.parts && msg.parts.length > 0) {
    return msg.parts
      .filter((p): p is { type: 'text'; text: string } => p.type === 'text')
      .map((p) => p.text)
      .join('')
  }
  return (msg as unknown as { content?: string }).content ?? ''
}

// Try to extract a chatbotConfig JSON block from all assistant messages
function extractConfig(messages: UIMessage[]): ChatbotConfig | null {
  // Search messages in reverse — latest config wins
  for (let i = messages.length - 1; i >= 0; i--) {
    const msg = messages[i]
    if (msg.role !== 'assistant') continue
    const text = getMessageText(msg)
    // Look for ```json ... ``` block containing chatbotConfig
    const jsonMatch = text.match(/```json\s*\n?([\s\S]*?)```/)
    if (jsonMatch) {
      try {
        const parsed = JSON.parse(jsonMatch[1])
        if (parsed.chatbotConfig) {
          const c = parsed.chatbotConfig
          return {
            name: c.name || DEFAULT_CONFIG.name,
            tagline: c.tagline || DEFAULT_CONFIG.tagline,
            primaryColor: c.primaryColor || DEFAULT_CONFIG.primaryColor,
            welcomeMessage: c.welcomeMessage || DEFAULT_CONFIG.welcomeMessage,
            suggestedQuestions: c.suggestedQuestions || DEFAULT_CONFIG.suggestedQuestions,
            businessName: c.businessName || DEFAULT_CONFIG.businessName,
          }
        }
      } catch {
        // JSON parse failed, continue searching
      }
    }
  }
  return null
}

export default function ChatbotFactoryPage() {
  const [input, setInput] = useState('')
  const [websiteContent, setWebsiteContent] = useState('')
  const { messages, sendMessage, status } = useChat()

  const isLoading = status === 'streaming' || status === 'submitted'

  // Extract chatbot config from AI messages (if any JSON config block was generated)
  const botConfig = useMemo(() => extractConfig(messages) ?? DEFAULT_CONFIG, [messages])
  const botReady = useMemo(() => extractConfig(messages) !== null, [messages])

  // Scrape URL if user message contains one
  const scrapeIfUrl = async (text: string) => {
    const urlMatch = text.match(/https?:\/\/[^\s<>"{}|\\^`[\]]+/i)
    if (urlMatch) {
      try {
        const res = await fetch('/api/scrape', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ url: urlMatch[0] }),
        })
        const data = await res.json()
        if (data.content) {
          setWebsiteContent(data.content)
        }
      } catch {
        // Scrape failed silently — the main chat API also scrapes
      }
    }
  }

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (!input.trim() || isLoading) return
    scrapeIfUrl(input) // fire and forget
    sendMessage({ text: input })
    setInput('')
  }

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement> | React.ChangeEvent<HTMLTextAreaElement>
  ) => {
    setInput(e.target.value)
  }

  return (
    <div
      className="flex flex-col h-screen overflow-hidden"
      style={{
        background: 'linear-gradient(135deg, oklch(0.06 0.01 270) 0%, oklch(0.055 0.008 240) 50%, oklch(0.05 0.005 220) 100%)',
      }}
    >
      <DashboardHeader />

      <main className="flex-1 flex overflow-hidden relative">
        {/* Background data visualization layer */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div
            className="absolute -top-32 left-1/4 w-[700px] h-[700px] rounded-full blur-[150px]"
            style={{ background: 'oklch(0.22 0.12 270 / 0.15)' }}
          />
          <div
            className="absolute -bottom-32 right-1/4 w-[600px] h-[600px] rounded-full blur-[130px]"
            style={{ background: 'oklch(0.2 0.1 250 / 0.12)' }}
          />
          <div
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[500px] rounded-full blur-[180px]"
            style={{ background: 'oklch(0.15 0.08 220 / 0.1)' }}
          />
          <div
            className="absolute top-1/3 right-1/3 w-[300px] h-[300px] rounded-full blur-[100px]"
            style={{ background: 'oklch(0.72 0.15 195 / 0.04)' }}
          />
        </div>

        {/* Data stream grid overlay */}
        <div className="absolute inset-0 pointer-events-none data-stream-bg" />

        {/* Left — The Architect */}
        <div
          className="w-[460px] shrink-0 flex flex-col overflow-hidden relative console-panel light-pipe"
        >
          <div className="absolute inset-0 circuit-pattern pointer-events-none" />
          <ArchitectPanel
            messages={messages}
            input={input}
            setInput={setInput}
            onInputChange={handleInputChange}
            onSubmit={handleSubmit}
            isProcessing={isLoading}
          />
        </div>

        {/* Right — The Output */}
        <div
          className="flex-1 flex flex-col overflow-hidden relative console-panel holo-shimmer"
        >
          <OutputPanel config={botConfig} isReady={botReady} websiteContent={websiteContent} />
        </div>
      </main>

      {/* Status bar */}
      <footer
        className="h-8 border-t flex items-center px-5 gap-6 shrink-0"
        style={{
          background: 'linear-gradient(90deg, oklch(0.07 0.01 260 / 0.9), oklch(0.06 0.005 240 / 0.9))',
          borderColor: 'oklch(0.18 0.02 260 / 0.4)',
        }}
      >
        <div className="flex items-center gap-2">
          <div
            className={`w-2 h-2 rounded-full transition-all ${isLoading ? 'animate-pulse' : ''}`}
            style={{
              background: isLoading
                ? 'oklch(0.75 0.18 85)'
                : botReady
                ? 'oklch(0.7 0.18 145)'
                : 'oklch(0.3 0 0)',
              boxShadow: isLoading
                ? '0 0 8px oklch(0.75 0.18 85 / 0.5)'
                : botReady
                ? '0 0 8px oklch(0.7 0.18 145 / 0.5)'
                : 'none',
            }}
          />
          <span className="text-xs font-mono" style={{ color: 'oklch(0.45 0 0)' }}>
            {isLoading
              ? 'Processing...'
              : botReady
              ? `Bot ready — ${botConfig.name}`
              : 'Idle — awaiting input'}
          </span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-1.5 h-1.5 rounded-full bg-green-500 data-pulse" style={{ animation: 'data-pulse 2s ease-in-out infinite' }} />
          <span className="text-xs font-mono" style={{ color: 'oklch(0.35 0 0)' }}>API Connected</span>
        </div>
        <div className="ml-auto flex items-center gap-5">
          <span className="text-xs font-mono" style={{ color: 'oklch(0.3 0 0)' }}>GPT-4o</span>
          <span className="text-xs font-mono" style={{ color: 'oklch(0.3 0 0)' }}>v1.4.2</span>
          <span className="text-xs font-mono" style={{ color: 'oklch(0.72 0.15 195 / 0.5)' }}>Enterprise</span>
        </div>
      </footer>
    </div>
  )
}
