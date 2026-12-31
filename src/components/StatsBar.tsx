interface Props {
  faqs: number;
  conversations: number;
  leads: number;
  waiting: number;
  resolutionRate: number;
}

export default function StatsBar({ faqs, conversations, leads, waiting, resolutionRate }: Props) {
  const stats = [
    { label: 'Trained FAQs', value: faqs },
    { label: 'Conversations', value: conversations },
    { label: 'Leads captured', value: leads },
    { label: 'Waiting for human', value: waiting },
    { label: 'Bot resolution', value: `${resolutionRate}%` },
  ];
  return (
    <section className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5" aria-label="Chatbot analytics">
      {stats.map((stat) => (
        <div key={stat.label} className="card text-center">
          <p className="text-2xl font-extrabold text-[#172333]">{stat.value}</p>
          <p className="mt-1 text-xs font-semibold tracking-wide text-slate-500 uppercase">{stat.label}</p>
        </div>
      ))}
    </section>
  );
}
