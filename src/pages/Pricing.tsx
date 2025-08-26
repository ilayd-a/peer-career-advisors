import React from 'react'

const plans = [
  { name: 'Workshop Event', price: 'Free', perks: ['Open Q&A','Resume tips live','DM templates','Recruiter outreach 101'], cta: 'Join next event' },
  { name: 'Starter 1:1', price: '$20', perks: ['30 min call','Resume audit','5 tailored bullets','2‑week plan'], cta: 'Request match' },
  { name: 'Interview Boost', price: '$35', perks: ['60 min call','Behavioral mock','Outreach scripts','Referral map'], cta: 'Request match' },
]

const pilotOffer = {
    title: 'Pilot Offer',
    description: 'Bring a friend, you both get the session for the price of one',
}

export default function Pricing(){
  return (
    <main className="container py-16">
      <h2 className="text-2xl font-bold mb-6">Pricing</h2>
      <div className="grid md:grid-cols-3 gap-6">
        {plans.map(p => (
          <div key={p.name} className="rounded-2xl bg-white border shadow-sm p-6 flex flex-col">
            <p className="font-semibold">{p.name}</p>
            <p className="text-3xl font-extrabold mt-1">{p.price}</p>
            <ul className="mt-4 space-y-2 text-sm text-gray-700 list-disc list-inside flex-1">
              {p.perks.map(perk => <li key={perk}>{perk}</li>)}
            </ul>
            <a href="/join" className="mt-6 inline-block text-center px-4 py-2 rounded-2xl bg-black text-white hover:opacity-90">{p.cta}</a>
            <p className="mt-2 text-xs text-gray-500">Payments are processed by our U.S. team.</p>
          </div>
        ))}
      </div>
    <div className="mt-8 p-5 rounded-2xl bg-yellow-100 border border-yellow-300 text-yellow-900 text-center font-medium">
        <span className="block text-lg font-bold mb-1">{pilotOffer.title}:</span>
        <span>{pilotOffer.description}</span>
    </div>
    </main>
  )
}
