import type { BusinessProfile, Channel } from '../lib/types';

interface Props {
  profile: BusinessProfile;
  onChange: (profile: BusinessProfile) => void;
}

export default function Header({ profile, onChange }: Props) {
  return (
    <header className="bg-[#172333] text-white">
      <div className="mx-auto max-w-7xl px-4 py-8">
        <p className="text-xs font-bold tracking-[0.25em] text-[#e8cfc0] uppercase">
          React + TypeScript + Vite + Tailwind CSS
        </p>
        <h1 className="mt-2 text-3xl font-extrabold sm:text-4xl">AI Customer Support Chatbot Studio</h1>
        <p className="mt-2 max-w-3xl text-sm text-[#e8cfc0]">
          Train your business chatbot, test it in a live chat simulator, capture leads and hand
          difficult questions to a human — for WhatsApp and your website.
        </p>
        <p className="mt-3 text-sm font-semibold">
          by Ayesha Qaisar — Professional Web Developer, Researcher and Mentor
        </p>

        <div className="mt-6 grid gap-3 rounded-2xl bg-white/10 p-4 sm:grid-cols-3">
          <div>
            <label className="label text-[#e8cfc0]" htmlFor="biz-name">Business name</label>
            <input
              id="biz-name"
              className="input text-[#1d2227]"
              value={profile.name}
              onChange={(e) => onChange({ ...profile, name: e.target.value })}
            />
          </div>
          <div>
            <label className="label text-[#e8cfc0]" htmlFor="biz-channel">Channel</label>
            <select
              id="biz-channel"
              className="input text-[#1d2227]"
              value={profile.channel}
              onChange={(e) => onChange({ ...profile, channel: e.target.value as Channel })}
            >
              <option>WhatsApp</option>
              <option>Website</option>
              <option>WhatsApp + Website</option>
            </select>
          </div>
          <div>
            <label className="label text-[#e8cfc0]" htmlFor="biz-welcome">Welcome message</label>
            <input
              id="biz-welcome"
              className="input text-[#1d2227]"
              value={profile.welcome}
              onChange={(e) => onChange({ ...profile, welcome: e.target.value })}
            />
          </div>
        </div>
      </div>
    </header>
  );
}
