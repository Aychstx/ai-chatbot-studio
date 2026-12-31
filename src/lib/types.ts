export type Channel = 'WhatsApp' | 'Website' | 'WhatsApp + Website';

export interface BusinessProfile {
  name: string;
  welcome: string;
  channel: Channel;
}

export interface Faq {
  id: string;
  question: string;
  keywords: string;
  answer: string;
}

export interface ChatMessage {
  id: string;
  from: 'customer' | 'bot' | 'system';
  text: string;
  time: string;
}

export interface Lead {
  id: string;
  name: string;
  phone: string;
  requirement: string;
  createdAt: string;
}

export interface Handoff {
  id: string;
  question: string;
  status: 'Waiting' | 'Resolved';
  createdAt: string;
}

export interface StudioStats {
  conversations: number;
  resolvedByBot: number;
}
