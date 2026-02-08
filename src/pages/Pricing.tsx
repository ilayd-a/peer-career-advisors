import React from 'react'
import { Link } from 'react-router-dom'

// Dark theme to match screenshots
const plans = [
  { name: 'Workshop Event', price: 'Free', perks: ['Open Q&A', 'Resume tips live', 'DM templates', 'Recruiter outreach 101'], cta: 'Join next event' },
  { name: 'Starter 1:1', price: '$20', perks: ['30 min call', 'Resume audit', '5 tailored bullets', '2‑week plan'], cta: 'Request match', popular: true },
  { name: 'Interview Boost', price: '$35', perks: ['60 min call', 'Behavioral mock', 'Outreach scripts', 'Referral map'], cta: 'Request match' },
]

export default function Pricing() {
  return (
    <div className="p-6 lg:p-8">
      <h1 className="text-2xl font-semibold text-white tracking-tight mb-2">Pricing</h1>
      <p className="text-slate-400 mb-8">Choose the option that fits your goals</p>
      <div className="grid md:grid-cols-3 gap-6">
        {plans.map((p) => (
          <div
            key={p.name}
            className={`dark-card p-6 rounded-xl flex flex-col relative ${p.popular ? 'ring-1 ring-cyan-400/50' : ''}`}
          >
            {p.popular && (
              <span className="absolute -top-2.5 left-4 px-2 py-0.5 rounded-xl bg-cyan-400/20 text-cyan-400 text-xs font-medium">
                Popular
              </span>
            )}
            <p className="font-semibold text-white tracking-tight">{p.name}</p>
            <p className="text-3xl font-bold text-white mt-1 tracking-tight">{p.price}</p>
            <ul className="mt-4 space-y-2 text-sm text-slate-400 list-disc list-inside flex-1">
              {p.perks.map((perk) => <li key={perk}>{perk}</li>)}
            </ul>
            <Link
              to="/join"
              className={`mt-6 inline-block text-center px-4 py-2.5 rounded-xl font-semibold transition-colors ${
                p.popular
                  ? 'bg-cyan-400 text-[#09090b] hover:bg-cyan-300'
                  : 'bg-white/5 text-white border border-white/10 hover:bg-white/10'
              }`}
            >
              {p.cta}
            </Link>
            <p className="mt-2 text-xs text-slate-400">Payments are processed by our U.S. team.</p>
          </div>
        ))}
      </div>
      <div className="mt-8 dark-card p-6 rounded-xl bg-rose-500/10 border-rose-500/20">
        <p className="font-semibold text-white tracking-tight">Pilot offer</p>
        <p className="text-sm text-slate-400 mt-1">Bring a friend, you both get the session for the price of one.</p>
      </div>
    </div>
  )
}
