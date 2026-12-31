import { useMemo, useState } from 'react';
import Header from './components/Header';
import StatsBar from './components/StatsBar';
import FaqTrainer from './components/FaqTrainer';
import ChatSimulator from './components/ChatSimulator';
import LeadCapture from './components/LeadCapture';
import HandoffQueue from './components/HandoffQueue';
import { useLocalStorage } from './hooks/useLocalStorage';
import { defaultProfile, starterFaqs } from './lib/data';
import { matchFaq, nowTime, uid, wantsHuman } from './lib/chatbot';
import type { BusinessProfile, ChatMessage, Faq, Handoff, Lead, StudioStats } from './lib/types';

export default function App() {
  const [profile, setProfile] = useLocalStorage<BusinessProfile>('chatbot-profile', defaultProfile);
  const [faqs, setFaqs] = useLocalStorage<Faq[]>('chatbot-faqs', starterFaqs);
  const [leads, setLeads] = useLocalStorage<Lead[]>('chatbot-leads', []);
  const [handoffs, setHandoffs] = useLocalStorage<Handoff[]>('chatbot-handoffs', []);
  const [stats, setStats] = useLocalStorage<StudioStats>('chatbot-stats', {
    conversations: 0,
    resolvedByBot: 0,
  });
  const [messages, setMessages] = useState<ChatMessage[]>([
    { id: uid(), from: 'bot', text: defaultProfile.welcome, time: nowTime() },
  ]);

  const resolutionRate = useMemo(
    () => (stats.conversations === 0 ? 100 : Math.round((stats.resolvedByBot / stats.conversations) * 100)),
    [stats],
  );

  function sendMessage(text: string) {
    const customer: ChatMessage = { id: uid(), from: 'customer', text, time: nowTime() };
    let reply: ChatMessage;
    let resolved = false;

    if (wantsHuman(text)) {
      setHandoffs((prev) => [
        { id: uid(), question: text, status: 'Waiting', createdAt: new Date().toLocaleString() },
        ...prev,
      ]);
      reply = {
        id: uid(),
        from: 'bot',
        text: 'Of course. I have added you to our human support queue. Our team will reply here shortly. Meanwhile, you can also share your name and WhatsApp number in the lead form.',
        time: nowTime(),
      };
    } else {
      const faq = matchFaq(text, faqs);
      if (faq) {
        resolved = true;
        reply = { id: uid(), from: 'bot', text: faq.answer, time: nowTime() };
      } else {
        setHandoffs((prev) => [
          { id: uid(), question: text, status: 'Waiting', createdAt: new Date().toLocaleString() },
          ...prev,
        ]);
        reply = {
          id: uid(),
          from: 'bot',
          text: 'Thank you for your question. I have passed it to our team so you get an exact answer. Please also share your name and WhatsApp number so we can follow up.',
          time: nowTime(),
        };
      }
    }

    setMessages((prev) => [...prev, customer, reply]);
    setStats((prev) => ({
      conversations: prev.conversations + 1,
      resolvedByBot: prev.resolvedByBot + (resolved ? 1 : 0),
    }));
  }

  function resetChat() {
    setMessages([{ id: uid(), from: 'bot', text: profile.welcome, time: nowTime() }]);
  }

  return (
    <div className="min-h-screen">
      <Header profile={profile} onChange={setProfile} />
      <main className="mx-auto grid max-w-7xl gap-5 px-4 py-6">
        <StatsBar
          faqs={faqs.length}
          conversations={stats.conversations}
          leads={leads.length}
          waiting={handoffs.filter((h) => h.status === 'Waiting').length}
          resolutionRate={resolutionRate}
        />
        <div className="grid items-start gap-5 lg:grid-cols-2">
          <FaqTrainer faqs={faqs} onChange={setFaqs} />
          <ChatSimulator
            businessName={profile.name}
            channel={profile.channel}
            messages={messages}
            onSend={sendMessage}
            onReset={resetChat}
          />
        </div>
        <div className="grid items-start gap-5 lg:grid-cols-2">
          <LeadCapture leads={leads} businessName={profile.name} onChange={setLeads} />
          <HandoffQueue handoffs={handoffs} onChange={setHandoffs} />
        </div>

        <section className="card bg-[#172333] text-white ring-0">
          <h2 className="text-xl font-extrabold">Want this chatbot for your business?</h2>
          <p className="mt-2 max-w-3xl text-sm text-[#e8cfc0]">
            This is a working demo. The custom full-stack version connects the real WhatsApp Business
            API and a website chat widget, with team inbox, CRM, order and booking flows, payments
            and a cloud database. Smaller setup PKR 40,000–80,000; full-stack PKR 80,000–150,000.
          </p>
          <div className="mt-4 flex flex-wrap gap-3 text-sm font-semibold">
            <a className="btn-soft" href="mailto:aychstx@gmail.com">aychstx@gmail.com</a>
            <a className="btn-soft" href="https://ayeshaqaisar.aychstx.workers.dev" target="_blank" rel="noreferrer">Website</a>
            <a className="btn-soft" href="https://www.linkedin.com/in/aychstx/" target="_blank" rel="noreferrer">LinkedIn</a>
          </div>
          <p className="mt-4 text-xs text-[#d9b8a5]">
            Honest note: this demo uses trained FAQ matching in your browser. No live WhatsApp API is
            connected in the demo. Your data stays in your browser local storage.
          </p>
        </section>
      </main>
      <footer className="bg-[#172333] py-5 text-center text-sm text-[#e8cfc0]">
        AI Customer Support Chatbot Studio · Copyright © 2026 Ayesha Qaisar · All Rights Reserved
      </footer>
    </div>
  );
}
