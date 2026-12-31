# AI Customer Support Chatbot Studio

**By Ayesha Qaisar — Professional Web Developer, Researcher and Mentor**

A proper multi-file web application built with **React 19, TypeScript, Vite and Tailwind CSS 4** — not a single HTML file. Businesses train a customer-support chatbot with their FAQs, test it in a live chat simulator, capture leads and manage human handoff for WhatsApp and website chat.

- **Live demo:** https://aychstx.github.io/ai-chatbot-studio/
- **Repository:** https://github.com/Aychstx/ai-chatbot-studio

## Who is it for?

Shops, clinics, academies, restaurants, agencies and online sellers who receive the same customer questions all day on WhatsApp and want instant 24-hour replies with lead capture.

## Features

- Business profile: name, channel (WhatsApp / Website / both) and welcome message
- FAQ training with keyword matching, search and delete; four starter FAQs included
- Live chat simulator with quick-question buttons and realistic chat bubbles
- Smart matching: price, timing, delivery and payment questions answered instantly
- Human handoff queue when the bot cannot answer or the customer asks for a human
- Lead capture with WhatsApp follow-up links and copy-summary
- Analytics: trained FAQs, conversations, leads, waiting queue and bot resolution rate
- Everything persists in browser local storage; fully responsive

## Project structure

```
src/
  App.tsx                  Main application and state
  main.tsx                 React entry point
  index.css                Tailwind CSS theme and shared classes
  components/
    Header.tsx             Business profile and branding
    StatsBar.tsx           Analytics cards
    FaqTrainer.tsx         FAQ training and search
    ChatSimulator.tsx      Live chat test window
    LeadCapture.tsx        Lead form and follow-up
    HandoffQueue.tsx       Human support queue
  hooks/
    useLocalStorage.ts     Persistent state hook
  lib/
    types.ts               TypeScript types
    data.ts                Starter FAQs and defaults
    chatbot.ts             Keyword matching and helpers
```

## Run locally

```bash
npm install
npm run dev
```

## Build for production

```bash
npm run build
npm run preview
```

The production build is generated in `dist/` and deployed to GitHub Pages.

## Custom full-stack version — buy it for your business

The custom version connects the real WhatsApp Business API and a website chat widget, with team inbox, CRM, order and booking flows, payments, admin login and a cloud database.

- Smaller setup: PKR 40,000–80,000
- Full-stack business system: PKR 80,000–150,000

Contact: aychstx@gmail.com · https://ayeshaqaisar.aychstx.workers.dev · https://www.linkedin.com/in/aychstx/

## Honest scope

This demo performs trained FAQ matching in the browser. No live WhatsApp API is connected in the demo, and no AI model is called. Data stays in your browser local storage.

## Copyright and rights

Copyright © 2026 Ayesha Qaisar. All Rights Reserved. No use, copy, modification, distribution or sale without prior written permission and clear credit. See `LICENSE`.
