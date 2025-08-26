import React from 'react'
import { Link } from 'react-router-dom'

export default function Home(){
  return (
    <main>
      <section className="container py-16 grid md:grid-cols-2 gap-10 items-center">
        <div>
          <h1 className="text-4xl md:text-5xl font-extrabold leading-tight">
            Land your next offer with advice from students who did it
          </h1>
          <p className="mt-4 text-lg text-gray-700">
            Short, focused sessions on resumes, networking, and interviews. Run by students with FAANG and top finance internships.
          </p>
          <div className="mt-6 flex flex-col sm:flex-row gap-3">
            <Link to="/join" className="px-5 py-3 rounded-2xl bg-black text-white text-base hover:opacity-90">Get matched</Link>
            <a href="#how" className="px-5 py-3 rounded-2xl border text-base hover:bg-gray-100">See how it works</a>
          </div>
          <p className="mt-3 text-xs text-gray-500">Group events on campus are often free. 1:1 sessions are paid and handled by our U.S. team.</p>
        </div>
        <div className="relative">
          <div className="grid grid-cols-2 gap-4">
            <div className="rounded-2xl bg-white p-4 shadow-sm">
              <p className="text-sm font-semibold">Resume sprint</p>
              <p className="text-sm text-gray-600 mt-1">Rewrite bullets, fix structure, align to job post</p>
            </div>
            <div className="rounded-2xl bg-white p-4 shadow-sm">
              <p className="text-sm font-semibold">Outreach kit</p>
              <p className="text-sm text-gray-600 mt-1">DM templates, email scripts, referral map</p>
            </div>
            <div className="rounded-2xl bg-white p-4 shadow-sm">
              <p className="text-sm font-semibold">Mock interviews</p>
              <p className="text-sm text-gray-600 mt-1">Behavioral, DSA refresh, system design intro</p>
            </div>
            <div className="rounded-2xl bg-white p-4 shadow-sm">
              <p className="text-sm font-semibold">2‑week plan</p>
              <p className="text-sm text-gray-600 mt-1">Daily checklist and quick wins</p>
            </div>
          </div>
        </div>
      </section>

      <section id="how" className="container py-16">
        <div className="grid md:grid-cols-3 gap-6">
          {[
            { t: 'Tell us your goal', d: 'Target role, timeline, and what you struggle with right now.' },
            { t: 'Get matched fast', d: 'We connect you with an advisor who recently landed in that track.' },
            { t: 'Leave with a plan', d: 'You get a clean resume draft, outreach scripts, and a 2‑week checklist.' },
          ].map((s, i) => (
            <div key={i} className="rounded-2xl bg-white p-6 shadow-sm border">
              <div className="h-10 w-10 rounded-2xl bg-black mb-4" />
              <p className="font-semibold">{s.t}</p>
              <p className="text-sm text-gray-600 mt-2">{s.d}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  )
}
