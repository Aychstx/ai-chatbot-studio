import type { Faq } from './types';

export function uid(): string {
  return Math.random().toString(36).slice(2, 9) + Date.now().toString(36);
}

export function nowTime(): string {
  return new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

const HUMAN_WORDS = ['human', 'agent', 'person', 'representative', 'call me', 'talk to someone'];

export function wantsHuman(message: string): boolean {
  const text = message.toLowerCase();
  return HUMAN_WORDS.some((word) => text.includes(word));
}

/** Score FAQs by keyword overlap and return the best match, if any. */
export function matchFaq(message: string, faqs: Faq[]): Faq | null {
  const text = ` ${message.toLowerCase()} `;
  let best: Faq | null = null;
  let bestScore = 0;
  for (const faq of faqs) {
    const keywords = faq.keywords
      .split(',')
      .map((k) => k.trim().toLowerCase())
      .filter(Boolean);
    let score = 0;
    for (const keyword of keywords) {
      if (text.includes(keyword)) score += keyword.includes(' ') ? 2 : 1;
    }
    if (faq.question.toLowerCase() === message.trim().toLowerCase()) score += 3;
    if (score > bestScore) {
      bestScore = score;
      best = faq;
    }
  }
  return bestScore > 0 ? best : null;
}

export function whatsappLink(phone: string, text: string): string {
  const digits = phone.replace(/\D/g, '').replace(/^0/, '92');
  return `https://wa.me/${digits}?text=${encodeURIComponent(text)}`;
}
