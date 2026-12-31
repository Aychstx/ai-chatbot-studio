import type { BusinessProfile, Faq } from './types';

export const defaultProfile: BusinessProfile = {
  name: 'Your Business',
  welcome: 'Assalamualaikum! Welcome. How can I help you today?',
  channel: 'WhatsApp + Website',
};

export const starterFaqs: Faq[] = [
  {
    id: 'faq-price',
    question: 'What is the price?',
    keywords: 'price, cost, rate, charges, fees, package',
    answer: 'Our packages start from PKR 40,000 for a smaller setup. Share your requirement and we will send an exact quotation.',
  },
  {
    id: 'faq-timing',
    question: 'What are your timings?',
    keywords: 'timing, time, open, hours, available',
    answer: 'We are available Monday to Saturday, 9 AM to 9 PM PKT. This chatbot replies instantly, 24 hours a day.',
  },
  {
    id: 'faq-delivery',
    question: 'Do you deliver?',
    keywords: 'delivery, deliver, shipping, courier',
    answer: 'Yes, we deliver across Pakistan. Delivery time and charges are confirmed with your order.',
  },
  {
    id: 'faq-payment',
    question: 'How can I pay?',
    keywords: 'pay, payment, easypaisa, jazzcash, bank, cash',
    answer: 'You can pay by EasyPaisa, bank transfer or cash on delivery where available. Never share your PIN or OTP with anyone.',
  },
];

export const quickQuestions = [
  'What is the price?',
  'What are your timings?',
  'Do you deliver?',
  'How can I pay?',
  'I want to talk to a human',
];
