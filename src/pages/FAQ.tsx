import React from 'react'

const faqs = [
  { q: 'Who are the advisors?', a: 'Students who landed top internships at companies like Google, Amazon, Meta, Microsoft, and leading hedge funds.'},
  { q: 'What do sessions cover?', a: 'Resume rewrite, project framing, outreach templates, interview prep, and a lightweight plan for the next 2 weeks.'},
  { q: 'Can I request a specific advisor?', a: 'Yes. Tell us your target role and we will match you. If your pick is booked, we suggest the closest fit.'},
  { q: 'How do payments work?', a: 'All payments are handled by our U.S. team via Stripe. Advisors set rates. Group events on campus are often free.'},
]

export default function FAQ(){
  return (
    <main className="container py-16">
      <h2 className="text-2xl font-bold mb-6">FAQ</h2>
      <div className="grid gap-4">
        {faqs.map((f, i)=>(
          <div key={i} className="rounded-2xl border bg-white p-5">
            <p className="font-semibold">{f.q}</p>
            <p className="text-sm text-gray-700 mt-2">{f.a}</p>
          </div>
        ))}
      </div>
      <div className="mt-8 rounded-2xl border bg-white p-6">
        <p className="text-sm font-semibold">Important note for students</p>
        <p className="text-sm text-gray-700 mt-2">Some team members may be international students who do not provide paid advising. Payments and paid sessions are handled by our U.S. team. Group events on campus may be free. Nothing on this website is legal advice.</p>
      </div>
    </main>
  )
}
