import React from 'react'
import { Link } from 'react-router-dom'

const advisors = [
  { name: 'Ava Chen', role: 'SWE Intern @ Google', school: 'NYU Tandon', highlights: ['FAANG resume audit', 'Referral strategy', 'Project packaging'], avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=400&auto=format&fit=crop' },
  { name: 'Mateo Rivera', role: 'Quant Research Intern @ Citadel', school: 'Columbia', highlights: ['Tech + trading prep', 'Math to story', 'Mock interviews'], avatar: 'https://images.unsplash.com/photo-1607990281513-2c110a25bd8c?q=80&w=400&auto=format&fit=crop' },
  { name: 'Sara Öztürk', role: 'ML Intern @ Amazon', school: 'NYU Courant', highlights: ['STAR answers', 'DSA refresh plan', 'Behavioral reps'], avatar: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?q=80&w=400&auto=format&fit=crop' },
]

export default function Advisors() {
  return (
    <main className="container py-12">
      <div className="flex items-end justify-between mb-8">
        <div>
          <h1 className="text-2xl font-semibold text-white tracking-tight">Featured advisors</h1>
          <p className="text-slate-400 mt-1">Connect with students who landed top internships</p>
        </div>
        <Link to="/join" className="text-sm text-cyan-400 hover:text-cyan-300 font-medium">Request a match →</Link>
      </div>
      <div className="grid md:grid-cols-3 gap-6">
        {advisors.map((a) => (
          <div key={a.name} className="dark-card overflow-hidden rounded-xl border border-white/10 bg-white/5 backdrop-blur hover:border-white/20 transition-all">
            <img src={a.avatar} alt={a.name} className="h-44 w-full object-cover" />
            <div className="p-5">
              <p className="font-semibold text-white tracking-tight">{a.name}</p>
              <p className="text-sm text-slate-400">{a.role} · {a.school}</p>
              <ul className="mt-3 space-y-1 text-sm text-slate-400 list-disc list-inside">
                {a.highlights.map((h) => <li key={h}>{h}</li>)}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </main>
  )
}
