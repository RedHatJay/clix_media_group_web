'use client'

import { useState, FormEvent } from 'react'

type Status = 'idle' | 'sending' | 'sent' | 'error'

const sessionTypes = [
  'Wedding Photography',
  'Wedding Videography',
  'Wedding Photo + Film',
  'Maternity',
  'Portrait',
  'Commercial / Brand',
  'Other',
]

export default function ContactForm() {
  const [status, setStatus] = useState<Status>('idle')

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setStatus('sending')

    const form = e.currentTarget
    const data = new FormData(form)

    try {
      // Replace YOUR_FORM_ID with your Formspree form ID after signing up at formspree.io
      const res = await fetch('https://formspree.io/f/YOUR_FORM_ID', {
        method: 'POST',
        body: data,
        headers: { Accept: 'application/json' },
      })

      if (res.ok) {
        setStatus('sent')
        form.reset()
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col gap-6"
      aria-label="Booking inquiry form"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="firstName" className="font-accent text-[9px] tracking-widest uppercase text-muted mb-2 block">
            First Name *
          </label>
          <input
            id="firstName"
            name="firstName"
            type="text"
            required
            className="w-full bg-surface border border-border text-text font-sans text-sm px-4 py-3 focus:outline-none focus:border-gold transition-colors duration-300 placeholder:text-muted/40"
            placeholder="Sarah"
          />
        </div>
        <div>
          <label htmlFor="lastName" className="font-accent text-[9px] tracking-widest uppercase text-muted mb-2 block">
            Last Name *
          </label>
          <input
            id="lastName"
            name="lastName"
            type="text"
            required
            className="w-full bg-surface border border-border text-text font-sans text-sm px-4 py-3 focus:outline-none focus:border-gold transition-colors duration-300 placeholder:text-muted/40"
            placeholder="Johnson"
          />
        </div>
      </div>

      <div>
        <label htmlFor="email" className="font-accent text-[9px] tracking-widest uppercase text-muted mb-2 block">
          Email *
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          className="w-full bg-surface border border-border text-text font-sans text-sm px-4 py-3 focus:outline-none focus:border-gold transition-colors duration-300 placeholder:text-muted/40"
          placeholder="sarah@example.com"
        />
      </div>

      <div>
        <label htmlFor="sessionType" className="font-accent text-[9px] tracking-widest uppercase text-muted mb-2 block">
          Session Type *
        </label>
        <select
          id="sessionType"
          name="sessionType"
          required
          className="w-full bg-surface border border-border text-text font-sans text-sm px-4 py-3 focus:outline-none focus:border-gold transition-colors duration-300"
          defaultValue=""
        >
          <option value="" disabled>Select a service...</option>
          {sessionTypes.map((t) => (
            <option key={t} value={t}>{t}</option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="date" className="font-accent text-[9px] tracking-widest uppercase text-muted mb-2 block">
          Preferred Date
        </label>
        <input
          id="date"
          name="date"
          type="date"
          className="w-full bg-surface border border-border text-text font-sans text-sm px-4 py-3 focus:outline-none focus:border-gold transition-colors duration-300"
        />
      </div>

      <div>
        <label htmlFor="message" className="font-accent text-[9px] tracking-widest uppercase text-muted mb-2 block">
          Tell Us Your Story *
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          className="w-full bg-surface border border-border text-text font-sans text-sm px-4 py-3 focus:outline-none focus:border-gold transition-colors duration-300 placeholder:text-muted/40 resize-none"
          placeholder="Share some details about your vision, location ideas, or any questions you have..."
        />
      </div>

      <button
        type="submit"
        disabled={status === 'sending' || status === 'sent'}
        className="font-accent text-[11px] tracking-widest uppercase px-10 py-4 bg-gold text-bg hover:bg-gold-light transition-colors duration-300 disabled:opacity-60 disabled:cursor-not-allowed self-start"
      >
        {status === 'sending' ? 'Sending...' : status === 'sent' ? 'Message Sent ✓' : 'Send Inquiry'}
      </button>

      {status === 'sent' && (
        <p className="font-sans text-sm text-gold">
          Thank you! We&apos;ll be in touch within 24–48 hours.
        </p>
      )}
      {status === 'error' && (
        <p className="font-sans text-sm text-red-400">
          Something went wrong. Please email us directly at{' '}
          <a href="mailto:info@clixmediagroup.com" className="underline">
            info@clixmediagroup.com
          </a>
          .
        </p>
      )}
    </form>
  )
}
