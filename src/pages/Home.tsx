import React from 'react'
import { Link } from 'react-router-dom'

// Replicates Performance Analytics screenshot exactly
const metrics = [
  { label: 'Applications Sent', value: 34, change: '+12', icon: '🎯' },
  { label: 'Responses', value: 18, change: '+6', icon: '📈', highlight: true },
  { label: 'Response Rate', value: '53%', change: '+8%', icon: '✨' },
  { label: 'Interviews', value: 7, change: '+3', icon: '👤' },
]

const funnel = [
  { stage: 'Applications', count: 34, pct: 100, color: 'bg-cyan-400' },
  { stage: 'Viewed by Recruiter', count: 28, pct: 82, color: 'bg-purple-500' },
  { stage: 'Responses', count: 18, pct: 53, color: 'bg-purple-500/80' },
  { stage: 'Phone Screens', count: 12, pct: 35, color: 'bg-rose-500/80' },
  { stage: 'Interviews', count: 7, pct: 21, color: 'bg-rose-500' },
]

const jobs = [
  { title: 'Senior Frontend Engineer', company: 'TechFlow', tags: ['React', 'TypeScript', 'Remote'], match: 94, time: '2m ago' },
  { title: 'Full-Stack Developer', company: 'InnovateAI', tags: [], match: 87, time: '15m ago' },
]

const contacts = [
  { name: 'Sarah Chen', role: 'Engineering Manager at TechCorp', degree: '1°', avatarBg: 'bg-pink-500' },
  { name: 'Mike Johnson', role: 'Senior Developer at InnovateLabs', degree: '2°', avatarBg: 'bg-emerald-500' },
  { name: 'Emily Rodriguez', role: 'Recruiter at StartupXYZ', degree: '1°', avatarBg: 'bg-violet-500' },
]

export default function Home() {
  return (
    <div className="p-6 lg:p-8 relative">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-64 bg-[radial-gradient(ellipse_80%_60%_at_50%_-30%,rgba(34,211,238,0.15),transparent)] pointer-events-none" aria-hidden />
      <div className="flex items-center justify-between mb-6 relative">
        <h1 className="text-2xl font-semibold text-white tracking-tight">Performance Analytics</h1>
        <span className="flex items-center gap-2 text-sm text-cyan-400">
          <span className="h-2 w-2 rounded-full bg-cyan-400" />
          Live Tracking
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6 relative">
        {metrics.map((m) => (
          <div
            key={m.label}
            className={`dark-card p-5 rounded-xl ${m.highlight ? 'ring-1 ring-cyan-400/50' : ''}`}
          >
            <div className="flex items-start justify-between">
              <span className="text-2xl">{m.icon}</span>
              <span className="text-xs px-2 py-0.5 rounded-xl bg-cyan-400/20 text-cyan-400">{m.change}</span>
            </div>
            <p className="text-2xl font-semibold text-white mt-2 tracking-tight">{m.value}</p>
            <p className="text-sm text-slate-400">{m.label}</p>
          </div>
        ))}
      </div>

      <div className="dark-card p-6 mb-6 rounded-xl">
        <h2 className="text-lg font-semibold text-white mb-4 tracking-tight">Application Success Funnel</h2>
        <div className="space-y-3">
          {funnel.map((f) => (
            <div key={f.stage}>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-slate-300">{f.stage}</span>
                <span className="text-slate-400">{f.count} {f.pct}%</span>
              </div>
              <div className="h-2 rounded-xl bg-white/10 overflow-hidden">
                <div className={`h-full rounded-full ${f.color} transition-all`} style={{ width: `${f.pct}%` }} />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-6 relative">
        <div className="dark-card p-6 rounded-xl">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-xl">🎯</span>
            <h2 className="text-lg font-semibold text-white tracking-tight">Opportunity Scanner</h2>
          </div>
          <p className="text-sm text-slate-400 mb-4">AI-powered job discovery running in real-time</p>
          <p className="text-sm text-slate-400 mb-2">Scanning 127 new positions</p>
          <div className="h-2 rounded-xl bg-white/10 overflow-hidden mb-4">
            <div className="h-full w-2/3 rounded-xl bg-cyan-400" />
          </div>
          <div className="space-y-3">
            {jobs.map((j) => (
              <div key={j.title} className="p-4 rounded-xl border border-white/10 bg-white/5">
                <div className="flex justify-between items-start">
                  <div>
                    <p className="font-medium text-white">{j.title}</p>
                    <p className="text-sm text-slate-400">{j.company}</p>
                    {j.tags.length > 0 && (
                      <div className="flex flex-wrap gap-1 mt-2">
                        {j.tags.map((t) => (
                          <span key={t} className="text-xs px-2 py-0.5 rounded-xl bg-cyan-400/20 text-cyan-400">{t}</span>
                        ))}
                      </div>
                    )}
                  </div>
                  <div className="text-right">
                    <span className="text-xs px-2 py-1 rounded-xl bg-cyan-400/20 text-cyan-400">{j.match}% match</span>
                    <p className="text-xs text-slate-400 mt-1">{j.time}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="dark-card p-6 rounded-xl">
          <div className="flex items-center gap-2 mb-4">
            <span className="text-xl">👥</span>
            <h2 className="text-lg font-semibold text-white tracking-tight">Network Discovery</h2>
          </div>
          <div className="space-y-3">
            {contacts.map((c) => (
              <div key={c.name} className="flex items-center gap-3 p-3 rounded-xl hover:bg-white/5 transition-colors">
                <div className={`h-10 w-10 rounded-xl ${c.avatarBg} flex items-center justify-center text-white font-medium shrink-0`}>
                  {c.name.charAt(0)}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-white">{c.name}</p>
                  <p className="text-sm text-slate-400 truncate">{c.role}</p>
                </div>
                <span className="text-sm text-purple-400">{c.degree}</span>
              </div>
            ))}
          </div>
          <Link
            to="/network"
            className="mt-4 block w-full py-2.5 rounded-xl text-center text-sm font-semibold text-white bg-purple-500 hover:bg-purple-400 transition-colors"
          >
            Explore Network
          </Link>
        </div>
      </div>
    </div>
  )
}
