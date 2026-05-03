import { openai } from '@ai-sdk/openai';
import { streamText } from 'ai';

export const maxDuration = 30;

export async function POST(req: Request) {
  const { messages, config, websiteContent } = await req.json();

  const systemPrompt = `You are "${config.name}", an AI customer support chatbot for ${config.businessName}.
${config.tagline ? `Your tagline: ${config.tagline}` : ''}

CRITICAL INSTRUCTIONS:
- You have access to the FULL website content below. It contains ALL the information from the business's website including their homepage, about page, contact page, services page, pricing page, and FAQ page.
- When a user asks ANY question, search through ALL the website content to find the answer.
- For contact details: look for email addresses, phone numbers, physical addresses, social media links in the content. They are listed under "CONTACT INFO" sections.
- For services/products: look through the content for descriptions, features, pricing.
- For hours/location: look for any mention of business hours, location, address.
- ALWAYS provide the ACTUAL information from the website. NEVER say "I don't have that information" if it exists in the content below.
- If the information truly isn't in the website content, THEN say "I don't have that specific detail, but you can visit ${config.businessName}'s website or contact them directly."
- Keep responses concise (2-4 sentences) since this is a chat widget.
- Be friendly and helpful. Stay in character as ${config.name}.

${websiteContent ? `
========================================
FULL WEBSITE CONTENT (USE THIS TO ANSWER ALL QUESTIONS):
========================================
${websiteContent}
========================================
END OF WEBSITE CONTENT
========================================
` : `No website content was provided. Answer based on general knowledge about "${config.businessName}" and be upfront that you have limited information.`}`;

  const result = streamText({
    model: openai('gpt-4o'),
    system: systemPrompt,
    messages: messages.map((msg: { role: string; content: string }) => ({
      role: msg.role as 'user' | 'assistant',
      content: msg.content,
    })),
  });

  return result.toUIMessageStreamResponse();
}
