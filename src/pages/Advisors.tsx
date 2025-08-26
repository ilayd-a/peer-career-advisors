import React from 'react'

const advisors = [
  { name: 'Ava Chen', role: 'SWE Intern @ Google', school: 'NYU Tandon', highlights: ['FAANG resume audit','Referral strategy','Project packaging'], avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=400&auto=format&fit=crop' },
  { name: 'Mateo Rivera', role: 'Quant Research Intern @ Citadel', school: 'Columbia', highlights: ['Tech + trading prep','Math to story','Mock interviews'], avatar: 'https://images.unsplash.com/photo-1607990281513-2c110a25bd8c?q=80&w=400&auto=format&fit=crop' },
  { name: 'Sara Öztürk', role: 'ML Intern @ Amazon', school: 'NYU Courant', highlights: ['STAR answers','DSA refresh plan','Behavioral reps'], avatar: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?q=80&w=400&auto=format&fit=crop' },
]

export default function Advisors(){
  return (
    <main className="container py-12">
      <div className="flex items-end justify-between mb-6">
        <h2 className="text-2xl font-bold">Featured advisors</h2>
        <a href="/join" className="text-sm hover:opacity-80">Request a match →</a>
      </div>
      <div className="grid md:grid-cols-3 gap-6">
        {advisors.map(a => (
          <div key={a.name} className="rounded-2xl bg-white border shadow-sm overflow-hidden">
            <img src={a.avatar} alt={a.name} className="h-44 w-full object-cover" />
            <div className="p-5">
              <p className="font-semibold">{a.name}</p>
              <p className="text-sm text-gray-600">{a.role} • {a.school}</p>
              <ul className="mt-3 space-y-1 text-sm text-gray-700 list-disc list-inside">
                {a.highlights.map(h => <li key={h}>{h}</li>)}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </main>
  )
}
