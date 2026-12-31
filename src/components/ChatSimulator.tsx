import { useEffect, useRef, useState } from 'react';
import type { ChatMessage } from '../lib/types';
import { quickQuestions } from '../lib/data';

interface Props {
  businessName: string;
  channel: string;
  messages: ChatMessage[];
  onSend: (text: string) => void;
  onReset: () => void;
}

export default function ChatSimulator({ businessName, channel, messages, onSend, onReset }: Props) {
  const [draft, setDraft] = useState('');
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' });
  }, [messages]);

  function submit() {
    if (!draft.trim()) return;
    onSend(draft.trim());
    setDraft('');
  }

  return (
    <section className="card flex flex-col">
      <div className="flex items-center justify-between gap-2">
        <div>
          <h2 className="text-lg font-extrabold text-[#172333]">2. Live chat simulator</h2>
          <p className="text-sm text-slate-600">{businessName} · {channel} · replies instantly</p>
        </div>
        <button className="btn-soft" onClick={onReset}>Reset chat</button>
      </div>

      <div ref={scrollRef} className="mt-4 grid max-h-96 flex-1 content-start gap-2 overflow-y-auto rounded-2xl bg-[#f8ede5] p-4">
        {messages.map((message) => (
          <div
            key={message.id}
            className={
              message.from === 'customer'
                ? 'ml-auto max-w-[85%] rounded-2xl rounded-br-sm bg-[#172333] px-3 py-2 text-sm text-white'
                : message.from === 'system'
                  ? 'mx-auto rounded-full bg-[#e8cfc0] px-3 py-1 text-xs font-semibold text-[#172333]'
                  : 'mr-auto max-w-[85%] rounded-2xl rounded-bl-sm bg-white px-3 py-2 text-sm text-[#1d2227] shadow-sm'
            }
          >
            <p>{message.text}</p>
            {message.from !== 'system' && <p className="mt-1 text-right text-[10px] opacity-60">{message.time}</p>}
          </div>
        ))}
      </div>

      <div className="mt-3 flex flex-wrap gap-2">
        {quickQuestions.map((q) => (
          <button key={q} className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-[#172333] ring-1 ring-[#d9b8a5] hover:bg-[#e8cfc0]" onClick={() => onSend(q)}>
            {q}
          </button>
        ))}
      </div>

      <div className="mt-3 flex gap-2">
        <input
          className="input"
          placeholder="Type like a customer..."
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && submit()}
          aria-label="Customer message"
        />
        <button className="btn-primary shrink-0" onClick={submit}>Send</button>
      </div>
    </section>
  );
}
