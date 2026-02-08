import React from 'react'

// Dark theme to match screenshots
const faqs = [
  { q: 'Who are the advisors?', a: 'Students who landed top internships at companies like Google, Amazon, Meta, Microsoft, and leading hedge funds.' },
  { q: 'What do sessions cover?', a: 'Resume rewrite, project framing, outreach templates, interview prep, and a lightweight plan for the next 2 weeks.' },
  { q: 'Can I request a specific advisor?', a: 'Yes. Tell us your target role and we will match you. If your pick is booked, we suggest the closest fit.' },
  { q: 'How do payments work?', a: 'All payments are handled by our U.S. team via Stripe. Advisors set rates. Group events on campus are often free.' },
]

export default function FAQ() {
  return (
    <div className="p-6 lg:p-8">
      <h1 className="text-2xl font-semibold text-white tracking-tight mb-2">FAQ</h1>
      <p className="text-slate-400 mb-8">Common questions about our sessions</p>
      <div className="grid gap-4">
        {faqs.map((f, i) => (
          <div key={i} className="dark-card p-5 rounded-xl">
            <p className="font-semibold text-white tracking-tight">{f.q}</p>
            <p className="text-sm text-slate-400 mt-2">{f.a}</p>
          </div>
        ))}
      </div>
      <div className="mt-8 dark-card p-6 rounded-xl bg-rose-500/10 border-rose-500/20">
        <p className="font-semibold text-white tracking-tight">Important note for students</p>
        <p className="text-sm text-slate-400 mt-2">Some team members may be international students who do not provide paid advising. Payments and paid sessions are handled by our U.S. team. Group events on campus may be free. Nothing on this website is legal advice.</p>
      </div>
    </div>
  )
}
