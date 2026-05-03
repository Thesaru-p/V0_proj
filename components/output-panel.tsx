'use client'

import { Eye, Code2, Zap, Radio } from 'lucide-react'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Badge } from '@/components/ui/badge'
import { ChatbotPreview } from './chatbot-preview'
import { IntegrationCodePanel } from './integration-code-panel'
import type { ChatbotConfig } from './chatbot-preview'

interface OutputPanelProps {
  config: ChatbotConfig
  isReady: boolean
  websiteContent: string
}

export function OutputPanel({ config, isReady, websiteContent }: OutputPanelProps) {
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
            background: 'linear-gradient(90deg, transparent, oklch(0.65 0.18 145 / 0.4), oklch(0.72 0.15 195 / 0.3), oklch(0.65 0.18 145 / 0.4), transparent)',
          }}
        />
        <div className="flex items-center gap-3">
          <div
            className="w-9 h-9 rounded-xl flex items-center justify-center relative overflow-hidden light-pipe"
            style={{
              background: 'linear-gradient(135deg, oklch(0.65 0.18 145), oklch(0.72 0.15 195))',
              boxShadow: '0 0 24px oklch(0.65 0.18 145 / 0.4), inset 0 1px 0 oklch(1 0 0 / 0.2)',
            }}
          >
            <Zap className="w-4.5 h-4.5 text-white" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/25 to-transparent" />
          </div>
          <div>
            <h2 className="text-sm font-bold tracking-tight" style={{ color: 'oklch(0.98 0 0)', textShadow: '0 0 20px oklch(0.65 0.18 145 / 0.2)' }}>The Output</h2>
            <div className="flex items-center gap-2">
              <p className="text-xs font-medium" style={{ color: 'oklch(0.55 0.08 145)' }}>Preview & Integration</p>
              <div className="w-1 h-1 rounded-full" style={{ background: 'oklch(0.65 0.18 145 / 0.5)' }} />
              <Radio className="w-2.5 h-2.5" style={{ color: 'oklch(0.65 0.18 145)', animation: 'data-pulse 2s ease-in-out infinite', filter: 'drop-shadow(0 0 4px oklch(0.65 0.18 145 / 0.5))' }} />
            </div>
          </div>
        </div>
        {isReady && (
          <Badge
            className="text-xs gap-1.5 font-medium"
            style={{
              background: 'linear-gradient(135deg, oklch(0.65 0.18 145 / 0.15), oklch(0.72 0.15 195 / 0.1))',
              borderColor: 'oklch(0.65 0.18 145 / 0.4)',
              color: 'oklch(0.7 0.18 145)',
              boxShadow: '0 0 12px oklch(0.65 0.18 145 / 0.2)',
            }}
          >
            <div className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: 'oklch(0.7 0.18 145)' }} />
            Bot Ready
          </Badge>
        )}
      </div>

      {/* Tabs — integrated data screen controls */}
      <Tabs defaultValue="preview" className="flex-1 flex flex-col overflow-hidden">
        <div className="px-5 pt-4 pb-3 relative">
          {/* Bottom light-pipe */}
          <div
            className="absolute bottom-0 left-4 right-4 h-px"
            style={{ background: 'linear-gradient(90deg, transparent, oklch(0.25 0.02 250 / 0.5), transparent)' }}
          />
          <TabsList
            className="h-10 p-1 w-auto light-pipe"
            style={{
              background: 'linear-gradient(135deg, oklch(0.1 0.012 250 / 0.7), oklch(0.08 0.008 240 / 0.85))',
            }}
          >
            <TabsTrigger
              value="preview"
              className="h-8 px-5 text-xs gap-2 font-semibold transition-all data-[state=active]:shadow-none rounded-lg data-[state=active]:bg-primary/15 data-[state=active]:text-primary"
            >
              <Eye className="w-3.5 h-3.5" />
              Live Preview
            </TabsTrigger>
            <TabsTrigger
              value="code"
              className="h-8 px-5 text-xs gap-2 font-semibold transition-all data-[state=active]:shadow-none rounded-lg data-[state=active]:bg-primary/15 data-[state=active]:text-primary"
            >
              <Code2 className="w-3.5 h-3.5" />
              Integration Code
            </TabsTrigger>
          </TabsList>
        </div>

        <TabsContent value="preview" className="flex-1 overflow-auto m-0 mt-0">
          <ChatbotPreview key={`${config.name}-${config.primaryColor}`} config={config} websiteContent={websiteContent} />
        </TabsContent>

        <TabsContent value="code" className="flex-1 overflow-auto m-0 mt-0 flex flex-col">
          <IntegrationCodePanel config={config} />
        </TabsContent>
      </Tabs>
    </div>
  )
}
