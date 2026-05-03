import { NextResponse } from 'next/server';

export const maxDuration = 30;

export async function POST(req: Request) {
  try {
    const { url } = await req.json();

    if (!url || typeof url !== 'string') {
      return NextResponse.json({ error: 'URL is required' }, { status: 400 });
    }

    let baseUrl: URL;
    try {
      baseUrl = new URL(url);
    } catch {
      return NextResponse.json({ error: 'Invalid URL' }, { status: 400 });
    }

    // Scrape homepage + common pages IN PARALLEL with short timeouts
    const pagesToScrape = [
      { url: baseUrl.href, label: 'Homepage' },
      { url: new URL('/contact', baseUrl).href, label: 'Contact' },
      { url: new URL('/contact-us', baseUrl).href, label: 'Contact' },
      { url: new URL('/about', baseUrl).href, label: 'About' },
      { url: new URL('/about-us', baseUrl).href, label: 'About' },
      { url: new URL('/services', baseUrl).href, label: 'Services' },
      { url: new URL('/pricing', baseUrl).href, label: 'Pricing' },
      { url: new URL('/faq', baseUrl).href, label: 'FAQ' },
    ];

    // Scrape ALL pages in parallel — fast failures won't block others
    const results = await Promise.allSettled(
      pagesToScrape.map(async (page) => {
        const content = await scrapeSinglePage(page.url);
        if (content && content.length > 50) {
          return `\n--- ${page.label}: ${page.url} ---\n${content}`;
        }
        return null;
      })
    );

    const allContent = results
      .filter((r): r is PromiseFulfilledResult<string | null> => r.status === 'fulfilled' && r.value !== null)
      .map(r => r.value as string);

    if (allContent.length === 0) {
      return NextResponse.json({ error: 'Could not extract content from the website' }, { status: 502 });
    }

    let combined = allContent.join('\n\n');
    if (combined.length > 15000) {
      combined = combined.substring(0, 15000) + '\n\n[Content truncated...]';
    }

    return NextResponse.json({ content: combined });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unknown error';
    return NextResponse.json({ error: `Scrape failed: ${message}` }, { status: 500 });
  }
}

async function scrapeSinglePage(url: string): Promise<string> {
  try {
    const response = await fetch(url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
        'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
      },
      signal: AbortSignal.timeout(5000), // 5s timeout per page
      redirect: 'follow',
    });

    if (!response.ok) return '';

    const html = await response.text();

    // === EXTRACT STRUCTURED CONTACT DATA ===
    const emails = [...new Set(html.match(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g) || [])];
    const mailtoLinks = [...new Set((html.match(/mailto:([^"'<>\s]+)/gi) || []).map(m => m.replace(/^mailto:/i, '')))];
    const telLinks = [...new Set((html.match(/tel:([^"'<>\s]+)/gi) || []).map(t => t.replace(/^tel:/i, '')))];
    const addressBlocks = (html.match(/<address[^>]*>([\s\S]*?)<\/address>/gi) || [])
      .map(a => a.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim());

    // Extract social media links
    const socialPatterns = /https?:\/\/(?:www\.)?(?:facebook|fb|twitter|x|instagram|linkedin|youtube|tiktok|whatsapp)\.com\/[^\s"'<>]+/gi;
    const socials = [...new Set(html.match(socialPatterns) || [])];

    // Extract any href links that might contain contact info
    const contactLinks: string[] = [];
    const linkMatches = html.matchAll(/<a[^>]*href=["']([^"']*(?:wa\.me|whatsapp|mailto|tel)[^"']*)["'][^>]*>([\s\S]*?)<\/a>/gi);
    for (const match of linkMatches) {
      contactLinks.push(`${match[2].replace(/<[^>]+>/g, '').trim()}: ${match[1]}`);
    }

    // === EXTRACT PAGE TEXT ===
    let text = html
      .replace(/<script[\s\S]*?<\/script>/gi, '')
      .replace(/<style[\s\S]*?<\/style>/gi, '')
      .replace(/<noscript[\s\S]*?<\/noscript>/gi, '')
      .replace(/<!--[\s\S]*?-->/g, '')
      .replace(/<title>([\s\S]*?)<\/title>/i, 'PAGE TITLE: $1\n')
      .replace(/<meta[^>]*name=["']description["'][^>]*content=["']([^"']*)["'][^>]*>/i, 'META DESCRIPTION: $1\n')
      .replace(/<h1[^>]*>([\s\S]*?)<\/h1>/gi, '\n## $1\n')
      .replace(/<h2[^>]*>([\s\S]*?)<\/h2>/gi, '\n### $1\n')
      .replace(/<h3[^>]*>([\s\S]*?)<\/h3>/gi, '\n#### $1\n')
      .replace(/<h[4-6][^>]*>([\s\S]*?)<\/h[4-6]>/gi, '\n##### $1\n')
      .replace(/<a[^>]*href=["']([^"']*)["'][^>]*>([\s\S]*?)<\/a>/gi, '$2 [$1] ')
      .replace(/<li[^>]*>([\s\S]*?)<\/li>/gi, '• $1\n')
      .replace(/<t[dh][^>]*>([\s\S]*?)<\/t[dh]>/gi, '$1 | ')
      .replace(/<\/tr>/gi, '\n')
      .replace(/<\/?(p|div|br|tr|section|article|header|footer|nav|main|aside|blockquote)[^>]*>/gi, '\n')
      .replace(/<[^>]+>/g, '')
      .replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>')
      .replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&nbsp;/g, ' ')
      .replace(/&#\d+;/g, ' ')
      .replace(/\n\s*\n\s*\n/g, '\n\n')
      .replace(/[ \t]+/g, ' ')
      .trim();

    // === BUILD OUTPUT WITH CONTACT DATA AT TOP ===
    let structured = '';
    const allEmails = [...new Set([...emails, ...mailtoLinks])];
    if (allEmails.length) structured += `📧 EMAIL: ${allEmails.join(', ')}\n`;
    if (telLinks.length) structured += `📞 PHONE: ${telLinks.join(', ')}\n`;
    if (addressBlocks.length) structured += `📍 ADDRESS: ${addressBlocks.join('; ')}\n`;
    if (socials.length) structured += `🔗 SOCIAL: ${[...new Set(socials)].slice(0, 5).join(', ')}\n`;
    if (contactLinks.length) structured += `🔗 CONTACT LINKS: ${contactLinks.join(', ')}\n`;

    const result = structured
      ? `=== CONTACT & KEY INFO ===\n${structured}\n=== PAGE CONTENT ===\n${text}`
      : text;

    return result.length > 4000 ? result.substring(0, 4000) + '\n[Page truncated...]' : result;
  } catch {
    return '';
  }
}
