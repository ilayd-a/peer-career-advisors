import React, { useState } from 'react'

// Dark theme to match screenshots
export default function Join() {
  const [email, setEmail] = useState('')
  const [name, setName] = useState('')
  const [school, setSchool] = useState('')
  const [interest, setInterest] = useState('Resume review')
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    console.log({ name, email, school, interest })
    localStorage.setItem('pca_waitlist', JSON.stringify({ name, email, school, interest, at: new Date().toISOString() }))
    setSubmitted(true)
  }

  return (
    <div className="p-6 lg:p-8 max-w-xl">
      <h1 className="text-2xl font-semibold text-white tracking-tight">Get matched</h1>
      <p className="text-slate-400 mt-2">Tell us a bit about you and your target role. We will email you with next steps and a suggested advisor.</p>
      {!submitted ? (
        <form onSubmit={handleSubmit} className="mt-8 grid gap-5">
          <div>
            <label className="block text-sm font-medium text-slate-400 mb-1">Name</label>
            <input
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-cyan-400/50 focus:border-cyan-400/30"
              placeholder="Your name"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-400 mb-1">Email</label>
            <input
              required
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-cyan-400/50 focus:border-cyan-400/30"
              placeholder="you@school.edu"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-400 mb-1">School</label>
            <input
              value={school}
              onChange={(e) => setSchool(e.target.value)}
              className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-cyan-400/50 focus:border-cyan-400/30"
              placeholder="e.g., NYU Tandon"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-400 mb-1">What do you need help with?</label>
            <select
              value={interest}
              onChange={(e) => setInterest(e.target.value)}
              className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-white focus:outline-none focus:ring-2 focus:ring-cyan-400/50 focus:border-cyan-400/30"
            >
              {['Resume review', 'Networking plan', 'Behavioral prep', 'Internship search', 'Other'].map((x) => (
                <option key={x}>{x}</option>
              ))}
            </select>
          </div>
          <button
            type="submit"
            className="w-full md:w-auto px-5 py-3 rounded-xl bg-cyan-400 text-[#09090b] font-semibold hover:bg-cyan-300 transition-colors"
          >
            Join waitlist
          </button>
          <p className="text-xs text-slate-400">By joining, you agree to our <a className="text-cyan-400 hover:underline" href="#">Terms</a> and <a className="text-cyan-400 hover:underline" href="#">Privacy</a>.</p>
        </form>
      ) : (
        <div className="mt-8 dark-card p-6 rounded-xl bg-cyan-400/10 border-cyan-400/20">
          <p className="font-semibold text-white tracking-tight">You're on the list.</p>
          <p className="text-sm text-slate-400 mt-1">We just saved your info. We will email you soon with a suggested advisor and next steps.</p>
        </div>
      )}
    </div>
  )
}
