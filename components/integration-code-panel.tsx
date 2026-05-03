'use client'

import { useState } from 'react'
import { Check, Copy, Code2, ChevronDown } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { cn } from '@/lib/utils'
import type { ChatbotConfig } from './chatbot-preview'

interface IntegrationCodePanelProps {
  config: ChatbotConfig
}

type Snippet = {
  label: string
  lang: string
  code: string
}

function getSnippets(config: ChatbotConfig): Snippet[] {
  return [
    {
      label: 'HTML Embed',
      lang: 'html',
      code: `<!-- Chatbot Factory Widget -->
<script>
  window.ChatbotFactoryConfig = {
    botId: "bot_${config.businessName.toLowerCase().replace(/\s+/g, '_')}_v1",
    name: "${config.name}",
    primaryColor: "${config.primaryColor}",
    welcomeMessage: "${config.welcomeMessage}",
    position: "bottom-right",
  };
</script>
<script
  src="https://cdn.chatbotfactory.ai/widget.js"
  async
  defer
></script>`,
    },
    {
      label: 'React',
      lang: 'tsx',
      code: `import { ChatbotWidget } from '@chatbot-factory/react';

export default function App() {
  return (
    <>
      <YourApp />
      <ChatbotWidget
        botId="bot_${config.businessName.toLowerCase().replace(/\s+/g, '_')}_v1"
        name="${config.name}"
        primaryColor="${config.primaryColor}"
        welcomeMessage="${config.welcomeMessage}"
        position="bottom-right"
      />
    </>
  );
}`,
    },
    {
      label: 'Next.js',
      lang: 'tsx',
      code: `// app/layout.tsx
import { ChatbotWidget } from '@chatbot-factory/next';

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        {children}
        <ChatbotWidget
          botId="bot_${config.businessName.toLowerCase().replace(/\s+/g, '_')}_v1"
          name="${config.name}"
          primaryColor="${config.primaryColor}"
          welcomeMessage="${config.welcomeMessage}"
        />
      </body>
    </html>
  );
}`,
    },
    {
      label: 'REST API',
      lang: 'bash',
      code: `# Send a message to your bot via REST API
curl -X POST https://api.chatbotfactory.ai/v1/chat \\
  -H "Authorization: Bearer YOUR_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{
    "botId": "bot_${config.businessName.toLowerCase().replace(/\s+/g, '_')}_v1",
    "message": "Hello, what are your hours?",
    "sessionId": "user_session_123"
  }'`,
    },
  ]
}

// Very lightweight syntax highlighter — no external deps needed
function tokenize(code: string, lang: string): React.ReactNode[] {
  if (lang === 'bash') {
    return code.split('\n').map((line, i) => {
      const isComment = line.trim().startsWith('#')
      const isFlag = /^\s+-[A-Za-z]/.test(line)
      return (
        <div key={i}>
          {isComment ? (
            <span className="italic" style={{ color: 'oklch(0.42 0 0)' }}>{line}</span>
          ) : isFlag ? (
            <span>
              <span style={{ color: 'oklch(0.68 0.2 285)' }}>{line.match(/^\s*-[A-Za-z]+/)?.[0]}</span>
              <span style={{ color: 'oklch(0.76 0.16 145)' }}>{line.slice((line.match(/^\s*-[A-Za-z]+/)?.[0].length ?? 0))}</span>
            </span>
          ) : (
            <span style={{ color: 'oklch(0.72 0 0)' }}>{line}</span>
          )}
        </div>
      )
    })
  }

  // Generic tokenizer for HTML/TSX
  const parts: React.ReactNode[] = []
  const lines = code.split('\n')
  lines.forEach((line, li) => {
    const tokens: React.ReactNode[] = []
    let remaining = line

    const patterns: [RegExp, string][] = [
      [/\/\/.*$/, 'comment'],
      [/<!--[\s\S]*?-->/, 'comment'],
      [/"[^"]*"|'[^']*'|`[^`]*`/, 'string'],
      [/<\/?[A-Za-z][A-Za-z0-9.]*/, 'tag'],
      [/\b(import|export|from|default|return|const|let|async|await|function)\b/, 'keyword'],
      [/\b(botId|name|primaryColor|welcomeMessage|position|src|defer|async)\b/, 'attr'],
    ]

    let key = 0
    while (remaining.length) {
      let matched = false
      for (const [pattern, type] of patterns) {
        const m = remaining.match(pattern)
        if (m && m.index === 0) {
          const colorMap: Record<string, string> = {
            comment: 'italic',
            string: '',
            tag: '',
            keyword: '',
            attr: '',
          }
          const styleMap: Record<string, React.CSSProperties> = {
            comment: { color: 'oklch(0.42 0 0)' },
            string: { color: 'oklch(0.76 0.16 145)' },   /* neon green */
            tag: { color: 'oklch(0.72 0.15 195)' },       /* cyan primary */
            keyword: { color: 'oklch(0.68 0.2 285)' },    /* violet */
            attr: { color: 'oklch(0.80 0.16 65)' },       /* amber */
          }
          tokens.push(<span key={key++} className={colorMap[type]} style={styleMap[type]}>{m[0]}</span>)
          remaining = remaining.slice(m[0].length)
          matched = true
          break
        }
      }
      if (!matched) {
        const nextSpecial = patterns.reduce((min, [p]) => {
          const m = remaining.match(p)
          return m && m.index !== undefined && m.index < min ? m.index : min
        }, remaining.length)
        tokens.push(<span key={key++} className="text-foreground/80">{remaining.slice(0, nextSpecial)}</span>)
        remaining = remaining.slice(nextSpecial)
      }
    }
    parts.push(<div key={li}>{tokens}</div>)
  })
  return parts
}

export function IntegrationCodePanel({ config }: IntegrationCodePanelProps) {
  const snippets = getSnippets(config)
  const [activeSnippet, setActiveSnippet] = useState(0)
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    await navigator.clipboard.writeText(snippets[activeSnippet].code)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const snippet = snippets[activeSnippet]

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="flex items-center justify-between px-5 py-3 border-b border-border" style={{ background: 'oklch(0.07 0 0)' }}>
        <div className="flex gap-1.5">
          {snippets.map((s, i) => (
            <button
              key={i}
              onClick={() => setActiveSnippet(i)}
              className={cn(
                'px-3 py-1.5 rounded-md text-xs font-medium transition-all',
                activeSnippet === i
                  ? 'bg-primary/10 text-primary border border-primary/20'
                  : 'text-muted-foreground hover:text-foreground hover:bg-secondary'
              )}
            >
              {s.label}
            </button>
          ))}
        </div>
        <Button
          size="sm"
          variant="outline"
          onClick={handleCopy}
          className={cn(
            'h-7 gap-1.5 text-xs font-medium transition-all duration-200',
            copied
              ? 'border-green-500/40 text-green-400'
              : 'border-border text-muted-foreground hover:text-foreground hover:border-primary/40'
          )}
          style={copied ? {
            background: 'oklch(0.55 0.15 145 / 0.12)',
            boxShadow: '0 0 10px oklch(0.55 0.15 145 / 0.15)',
          } : {}}
        >
          {copied ? (
            <>
              <Check className="w-3 h-3" />
              Copied!
            </>
          ) : (
            <>
              <Copy className="w-3 h-3" />
              Copy
            </>
          )}
        </Button>
      </div>

      {/* Code block — pitch black */}
      <div className="flex-1 overflow-auto" style={{ background: 'oklch(0.04 0 0)' }}>
        <div className="flex min-h-full">
          {/* Line numbers */}
          <div
            className="select-none shrink-0 px-4 py-5 text-right text-xs font-mono leading-[1.7] border-r"
            style={{
              color: 'oklch(0.3 0 0)',
              borderColor: 'oklch(0.14 0 0)',
              background: 'oklch(0.05 0 0)',
              minWidth: '3rem',
            }}
          >
            {snippet.code.split('\n').map((_, i) => (
              <div key={i}>{i + 1}</div>
            ))}
          </div>
          {/* Code */}
          <pre
            className="flex-1 px-5 py-5 text-xs font-mono leading-[1.7] overflow-x-auto"
            style={{ color: 'oklch(0.72 0 0)' }}
          >
            {tokenize(snippet.code, snippet.lang)}
          </pre>
        </div>
      </div>

      {/* Footer meta */}
      <div className="px-5 py-3 border-t border-border flex items-center justify-between" style={{ background: 'oklch(0.07 0 0)' }}>
        <div className="flex items-center gap-2">
          <Code2 className="w-3.5 h-3.5 text-muted-foreground" />
          <span className="text-xs text-muted-foreground">
            Bot ID: <span className="font-mono text-primary/70">bot_{config.businessName.toLowerCase().replace(/\s+/g, '_')}_v1</span>
          </span>
        </div>
        <Badge variant="outline" className="text-xs border-border text-muted-foreground">
          {snippet.lang.toUpperCase()}
        </Badge>
      </div>
    </div>
  )
}
