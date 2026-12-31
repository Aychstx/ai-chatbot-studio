import { useState } from 'react';
import type { Faq } from '../lib/types';
import { uid } from '../lib/chatbot';

interface Props {
  faqs: Faq[];
  onChange: (faqs: Faq[]) => void;
}

export default function FaqTrainer({ faqs, onChange }: Props) {
  const [question, setQuestion] = useState('');
  const [keywords, setKeywords] = useState('');
  const [answer, setAnswer] = useState('');
  const [search, setSearch] = useState('');

  const visible = faqs.filter((faq) =>
    `${faq.question} ${faq.keywords} ${faq.answer}`.toLowerCase().includes(search.toLowerCase()),
  );

  function addFaq() {
    if (!question.trim() || !answer.trim()) return;
    onChange([
      { id: uid(), question: question.trim(), keywords: keywords.trim(), answer: answer.trim() },
      ...faqs,
    ]);
    setQuestion('');
    setKeywords('');
    setAnswer('');
  }

  return (
    <section className="card">
      <h2 className="text-lg font-extrabold text-[#172333]">1. Train your chatbot</h2>
      <p className="mt-1 text-sm text-slate-600">
        Add the questions customers ask again and again. Keywords help the bot match different wording.
      </p>

      <div className="mt-4 grid gap-3">
        <div>
          <label className="label" htmlFor="faq-q">Customer question</label>
          <input id="faq-q" className="input" placeholder="e.g. Do you offer home service?" value={question} onChange={(e) => setQuestion(e.target.value)} />
        </div>
        <div>
          <label className="label" htmlFor="faq-k">Keywords (comma separated)</label>
          <input id="faq-k" className="input" placeholder="home service, visit, doorstep" value={keywords} onChange={(e) => setKeywords(e.target.value)} />
        </div>
        <div>
          <label className="label" htmlFor="faq-a">Bot answer</label>
          <textarea id="faq-a" className="input" rows={3} placeholder="Write the exact reply your customer should receive." value={answer} onChange={(e) => setAnswer(e.target.value)} />
        </div>
        <button className="btn-primary" onClick={addFaq}>Add FAQ to chatbot</button>
      </div>

      <input
        className="input mt-5"
        placeholder="Search trained FAQs..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        aria-label="Search trained FAQs"
      />
      <ul className="mt-3 grid max-h-72 gap-2 overflow-y-auto pr-1">
        {visible.map((faq) => (
          <li key={faq.id} className="rounded-xl bg-[#f8ede5] p-3">
            <div className="flex items-start justify-between gap-2">
              <p className="text-sm font-bold text-[#172333]">{faq.question}</p>
              <button
                className="text-xs font-bold text-red-700 hover:underline"
                onClick={() => onChange(faqs.filter((f) => f.id !== faq.id))}
              >
                Delete
              </button>
            </div>
            <p className="mt-1 text-sm text-slate-700">{faq.answer}</p>
            {faq.keywords && <p className="mt-1 text-xs text-slate-500">Keywords: {faq.keywords}</p>}
          </li>
        ))}
        {visible.length === 0 && <li className="text-sm text-slate-500">No FAQs match your search.</li>}
      </ul>
    </section>
  );
}
