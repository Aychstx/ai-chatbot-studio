import { useState } from 'react';
import type { Lead } from '../lib/types';
import { uid, whatsappLink } from '../lib/chatbot';

interface Props {
  leads: Lead[];
  businessName: string;
  onChange: (leads: Lead[]) => void;
}

export default function LeadCapture({ leads, businessName, onChange }: Props) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [requirement, setRequirement] = useState('');
  const [copied, setCopied] = useState('');

  function addLead() {
    if (!name.trim() || !phone.trim()) return;
    onChange([
      {
        id: uid(),
        name: name.trim(),
        phone: phone.trim(),
        requirement: requirement.trim() || 'General enquiry',
        createdAt: new Date().toLocaleString(),
      },
      ...leads,
    ]);
    setName('');
    setPhone('');
    setRequirement('');
  }

  async function copySummary(lead: Lead) {
    const text = `New lead for ${businessName}\nName: ${lead.name}\nWhatsApp: ${lead.phone}\nRequirement: ${lead.requirement}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(lead.id);
    } catch {
      setCopied('');
    }
  }

  return (
    <section className="card">
      <h2 className="text-lg font-extrabold text-[#172333]">3. Lead capture</h2>
      <p className="mt-1 text-sm text-slate-600">When a customer is interested, the bot collects their details for follow-up.</p>
      <div className="mt-4 grid gap-3 sm:grid-cols-3">
        <input className="input" placeholder="Customer name" value={name} onChange={(e) => setName(e.target.value)} aria-label="Customer name" />
        <input className="input" placeholder="WhatsApp number" value={phone} onChange={(e) => setPhone(e.target.value)} aria-label="WhatsApp number" />
        <input className="input" placeholder="Requirement" value={requirement} onChange={(e) => setRequirement(e.target.value)} aria-label="Requirement" />
      </div>
      <button className="btn-primary mt-3" onClick={addLead}>Save lead</button>

      <ul className="mt-4 grid gap-2">
        {leads.map((lead) => (
          <li key={lead.id} className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-[#f8ede5] p-3">
            <div>
              <p className="text-sm font-bold text-[#172333]">{lead.name} · {lead.phone}</p>
              <p className="text-sm text-slate-700">{lead.requirement}</p>
              <p className="text-xs text-slate-500">{lead.createdAt}</p>
            </div>
            <div className="flex gap-2">
              <a
                className="btn-soft"
                href={whatsappLink(lead.phone, `Assalamualaikum ${lead.name}, thank you for contacting ${businessName}. Regarding: ${lead.requirement}`)}
                target="_blank"
                rel="noreferrer"
              >
                WhatsApp
              </a>
              <button className="btn-soft" onClick={() => copySummary(lead)}>
                {copied === lead.id ? 'Copied' : 'Copy'}
              </button>
              <button className="btn-soft" onClick={() => onChange(leads.filter((l) => l.id !== lead.id))}>Delete</button>
            </div>
          </li>
        ))}
        {leads.length === 0 && <li className="text-sm text-slate-500">No leads yet. Interested customers will appear here.</li>}
      </ul>
    </section>
  );
}
