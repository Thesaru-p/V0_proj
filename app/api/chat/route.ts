import { openai } from '@ai-sdk/openai';
import { streamText, type UIMessage } from 'ai';

export const maxDuration = 60;

const SYSTEM_PROMPT = `You are the Chatbot Factory AI assistant. Your goal is to understand the user's business and configure a custom chatbot for them.

CONVERSATION FLOW:
1. When the user describes their business (or pastes a URL), immediately generate an initial chatbot configuration based on what you know.
2. Along with the config, write a brief, friendly summary of what you built and ask if they'd like to adjust anything (tone, colors, welcome message, suggested questions, etc.).
3. If the user requests changes, generate an updated config with the adjustments.
4. Every response that creates or updates the bot MUST include the JSON config block.

EVERY TIME you create or update a bot, include this JSON block (wrapped in \`\`\`json ... \`\`\`):

\`\`\`json
{
  "chatbotConfig": {
    "name": "Bot Name",
    "tagline": "Short tagline for the bot",
    "primaryColor": "#hexcolor",
    "welcomeMessage": "The welcome message users see",
    "suggestedQuestions": ["Question 1", "Question 2", "Question 3"],
    "businessName": "The Business Name"
  }
}
\`\`\`

CRITICAL RULES:
- ALWAYS generate the config on the FIRST response — don't wait for follow-up questions before creating the bot.
- Choose a brand color that matches the business/website branding if available, or pick one that fits the industry.
- Keep the welcome message warm and specific to their business.
- Suggested questions should be based on ACTUAL content from the website (real services, real products, real FAQs).
- After the JSON block, write a short friendly message like "Your chatbot is ready! Check the Live Preview. Want me to adjust anything?"
- The JSON block will be hidden from the user — they only see your conversational text. So make your text complete on its own.
- Do NOT output React code, HTML, or any other code. ONLY output the JSON config block for the bot configuration.
- If website content was scraped, use the REAL business name, REAL services, and create suggested questions about things actually on the site.
- Be concise — no walls of text.`;

// Extract URLs from text
function extractUrls(text: string): string[] {
  const urlRegex = /https?:\/\/[^\s<>"{}|\\^`[\]]+/gi;
  return text.match(urlRegex) || [];
}

// Scrape a website using the scrape API endpoint (runs in same server)
async function scrapeWebsite(url: string): Promise<string> {
  try {
    // Parse base URL and determine pages to scrape
    const baseUrl = new URL(url);
    const pagesToScrape = [
      baseUrl.href,
      new URL('/contact', baseUrl).href,
      new URL('/contact-us', baseUrl).href,
      new URL('/about', baseUrl).href,
      new URL('/about-us', baseUrl).href,
      new URL('/services', baseUrl).href,
      new URL('/pricing', baseUrl).href,
      new URL('/faq', baseUrl).href,
    ];

    // Scrape ALL pages in parallel — fast failures won't block others
    const results = await Promise.allSettled(
      pagesToScrape.map(async (pageUrl) => {
        const content = await scrapeSinglePage(pageUrl);
        if (content && content.length > 50) {
          return `\n--- PAGE: ${pageUrl} ---\n${content}`;
        }
        return null;
      })
    );

    const allContent = results
      .filter((r): r is PromiseFulfilledResult<string | null> => r.status === 'fulfilled' && r.value !== null)
      .map(r => r.value as string);

    const combined = allContent.join('\n\n');
    return combined.length > 15000
      ? combined.substring(0, 15000) + '\n[Content truncated...]'
      : combined;
  } catch {
    return `[Failed to scrape ${url}]`;
  }
}

async function scrapeSinglePage(url: string): Promise<string> {
  const response = await fetch(url, {
    headers: {
      'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
      'Accept': 'text/html,application/xhtml+xml',
    },
    signal: AbortSignal.timeout(5000),
    redirect: 'follow',
  });

  if (!response.ok) return '';
  const html = await response.text();

  // Extract structured data
  const emails = [...new Set(html.match(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g) || [])];
  const mailtoLinks = [...new Set((html.match(/mailto:([^"'<>\s]+)/gi) || []).map(m => m.replace(/^mailto:/i, '')))];
  const telLinks = [...new Set((html.match(/tel:([^"'<>\s]+)/gi) || []).map(t => t.replace(/^tel:/i, '')))];
  const addressBlocks = (html.match(/<address[^>]*>([\s\S]*?)<\/address>/gi) || [])
    .map(a => a.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim());
  const socials = [...new Set(html.match(/https?:\/\/(?:www\.)?(?:facebook|fb|twitter|x|instagram|linkedin|youtube|tiktok|whatsapp)\.com\/[^\s"'<>]+/gi) || [])];
  // Extract WhatsApp / contact links
  const contactLinks: string[] = [];
  const linkMatches = html.matchAll(/<a[^>]*href=["']([^"']*(?:wa\.me|whatsapp|mailto|tel)[^"']*)["'][^>]*>([\s\S]*?)<\/a>/gi);
  for (const match of linkMatches) {
    contactLinks.push(`${match[2].replace(/<[^>]+>/g, '').trim()}: ${match[1]}`);
  }

  // Extract page text — preserve ALL link URLs
  let text = html
    .replace(/<script[\s\S]*?<\/script>/gi, '')
    .replace(/<style[\s\S]*?<\/style>/gi, '')
    .replace(/<noscript[\s\S]*?<\/noscript>/gi, '')
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/<title>([\s\S]*?)<\/title>/i, 'PAGE TITLE: $1\n')
    .replace(/<meta[^>]*name=["']description["'][^>]*content=["']([^"']*)["'][^>]*>/i, 'DESCRIPTION: $1\n')
    .replace(/<h1[^>]*>([\s\S]*?)<\/h1>/gi, '\n## $1\n')
    .replace(/<h2[^>]*>([\s\S]*?)<\/h2>/gi, '\n### $1\n')
    .replace(/<h3[^>]*>([\s\S]*?)<\/h3>/gi, '\n#### $1\n')
    .replace(/<a[^>]*href=["']([^"']*)["'][^>]*>([\s\S]*?)<\/a>/gi, '$2 [$1] ')
    .replace(/<li[^>]*>([\s\S]*?)<\/li>/gi, '• $1\n')
    .replace(/<\/?(p|div|br|tr|section|article|header|footer|nav|main)[^>]*>/gi, '\n')
    .replace(/<[^>]+>/g, '')
    .replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&nbsp;/g, ' ')
    .replace(/\n\s*\n\s*\n/g, '\n\n')
    .replace(/[ \t]+/g, ' ')
    .trim();

  // Build structured header
  let structured = '';
  const allEmails = [...new Set([...emails, ...mailtoLinks])];
  if (allEmails.length) structured += `📧 EMAIL: ${allEmails.join(', ')}\n`;
  if (telLinks.length) structured += `📞 PHONE: ${telLinks.join(', ')}\n`;
  if (addressBlocks.length) structured += `📍 ADDRESS: ${addressBlocks.join('; ')}\n`;
  if (socials.length) structured += `🔗 SOCIAL: ${[...new Set(socials)].slice(0, 5).join(', ')}\n`;
  if (contactLinks.length) structured += `🔗 CONTACT LINKS: ${contactLinks.join(', ')}\n`;

  const result = structured ? `=== CONTACT INFO ===\n${structured}\n=== CONTENT ===\n${text}` : text;
  return result.length > 4000 ? result.substring(0, 4000) + '\n[Truncated]' : result;
}

export async function POST(req: Request) {
  const { messages } = (await req.json()) as { messages: UIMessage[] };

  // Convert v6 UIMessage format to standard messages
  const convertedMessages = messages.map((msg) => {
    const textContent = msg.parts
      ?.filter((p: { type: string }): p is { type: 'text'; text: string } => p.type === 'text')
      .map((p: { text: string }) => p.text)
      .join('') ?? (msg as unknown as { content?: string }).content ?? '';

    return {
      role: msg.role as 'user' | 'assistant',
      content: textContent,
    };
  });

  // Scrape URLs from ALL user messages
  let scrapedContent = '';
  for (const msg of convertedMessages) {
    if (msg.role === 'user') {
      const urls = extractUrls(msg.content);
      if (urls.length > 0) {
        scrapedContent = await scrapeWebsite(urls[0]); // Scrape the first URL with multi-page
        break; // Only scrape once
      }
    }
  }

  // Build the final system prompt with scraped content
  let finalSystem = SYSTEM_PROMPT;
  if (scrapedContent) {
    finalSystem += `\n\nThe user provided a website URL. Here is the ACTUAL content scraped from their website and related pages (contact, about, services, etc.). Use ALL of this information to create a highly accurate chatbot:\n${scrapedContent}`;
  }

  const result = streamText({
    model: openai('gpt-4o'),
    system: finalSystem,
    messages: convertedMessages,
  });

  return result.toUIMessageStreamResponse();
}
