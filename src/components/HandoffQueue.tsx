import type { Handoff } from '../lib/types';

interface Props {
  handoffs: Handoff[];
  onChange: (handoffs: Handoff[]) => void;
}

export default function HandoffQueue({ handoffs, onChange }: Props) {
  return (
    <section className="card">
      <h2 className="text-lg font-extrabold text-[#172333]">4. Human handoff queue</h2>
      <p className="mt-1 text-sm text-slate-600">
        Questions the bot cannot answer, or customers asking for a human, wait here for your team.
      </p>
      <ul className="mt-4 grid gap-2">
        {handoffs.map((item) => (
          <li key={item.id} className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-[#f8ede5] p-3">
            <div>
              <p className="text-sm font-bold text-[#172333]">{item.question}</p>
              <p className="text-xs text-slate-500">{item.createdAt} · {item.status}</p>
            </div>
            {item.status === 'Waiting' ? (
              <button
                className="btn-primary"
                onClick={() => onChange(handoffs.map((h) => (h.id === item.id ? { ...h, status: 'Resolved' } : h)))}
              >
                Mark resolved
              </button>
            ) : (
              <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold text-emerald-800">Resolved</span>
            )}
          </li>
        ))}
        {handoffs.length === 0 && <li className="text-sm text-slate-500">Queue is empty. The bot is handling everything.</li>}
      </ul>
    </section>
  );
}
