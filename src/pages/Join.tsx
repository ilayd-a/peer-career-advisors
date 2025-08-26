import React, { useState } from 'react'

export default function Join(){
  const [email, setEmail] = useState('')
  const [name, setName] = useState('')
  const [school, setSchool] = useState('')
  const [interest, setInterest] = useState('Resume review')
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(e: React.FormEvent){
    e.preventDefault()
    // Replace with your backend endpoint or a form service (Airtable, Supabase, Tally, Google Forms)
    console.log({ name, email, school, interest })
    localStorage.setItem('pca_waitlist', JSON.stringify({ name, email, school, interest, at: new Date().toISOString() }))
    setSubmitted(true)
  }

  return (
    <main className="bg-white border-t">
      <section className="container py-16 max-w-2xl">
        <h2 className="text-2xl font-bold">Get matched</h2>
        <p className="text-gray-700 mt-2">Tell us a bit about you and your target role. We will email you with next steps and a suggested advisor.</p>
        {!submitted ? (
          <form onSubmit={handleSubmit} className="mt-6 grid gap-4">
            <div>
              <label className="text-sm">Name</label>
              <input required value={name} onChange={(e)=>setName(e.target.value)} className="mt-1 w-full rounded-xl border px-3 py-2" placeholder="Your name" />
            </div>
            <div>
              <label className="text-sm">Email</label>
              <input required type="email" value={email} onChange={(e)=>setEmail(e.target.value)} className="mt-1 w-full rounded-xl border px-3 py-2" placeholder="you@school.edu" />
            </div>
            <div>
              <label className="text-sm">School</label>
              <input value={school} onChange={(e)=>setSchool(e.target.value)} className="mt-1 w-full rounded-xl border px-3 py-2" placeholder="e.g., NYU Tandon" />
            </div>
            <div>
              <label className="text-sm">What do you need help with?</label>
              <select value={interest} onChange={(e)=>setInterest(e.target.value)} className="mt-1 w-full rounded-xl border px-3 py-2">
                {['Resume review','Networking plan','Behavioral prep','Internship search','Other'].map(x => <option key={x}>{x}</option>)}
              </select>
            </div>
            <button type="submit" className="mt-2 w-full md:w-auto px-5 py-3 rounded-2xl bg-black text-white hover:opacity-90">Join waitlist</button>
            <p className="text-xs text-gray-500">By joining, you agree to our <a className="underline" href="#">Terms</a> and <a className="underline" href="#">Privacy</a>.</p>
          </form>
        ) : (
          <div className="mt-6 rounded-2xl border p-6 bg-gray-50">
            <p className="font-semibold">You’re on the list.</p>
            <p className="text-sm text-gray-700 mt-1">We just saved your info. We will email you soon with a suggested advisor and next steps.</p>
          </div>
        )}
      </section>
    </main>
  )
}
