'use client'

import { useId, useState, type FormEvent } from 'react'
import { ArrowUpRight, Loader2 } from 'lucide-react'

type Status = 'idle' | 'sending' | 'done' | 'error'

/** Sends the address through the site's existing contact endpoint. */
export function EditableSubscribeForm({ variant }: { variant: 'footer' | 'inline' }) {
  const id = useId()
  const [status, setStatus] = useState<Status>('idle')
  const [message, setMessage] = useState('')

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const data = new FormData(form)
    const email = String(data.get('email') || '').trim()
    setStatus('sending')
    setMessage('')
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: 'Newsletter subscriber',
          email,
          company: data.get('company'),
          subject: 'Newsletter subscription',
          message: `Please add ${email} to the newsletter.`,
        }),
      })
      const result = await response.json().catch(() => ({}))
      if (!response.ok) throw new Error(result?.message)
      setStatus('done')
      setMessage('Thanks. Your subscription request was sent.')
      form.reset()
    } catch (error) {
      setStatus('error')
      setMessage((error instanceof Error && error.message) || 'That did not go through. Please try again.')
    }
  }

  const footer = variant === 'footer'
  const busy = status === 'sending'
  const icon = busy ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> : <ArrowUpRight className="h-4 w-4" aria-hidden />

  return (
    <form onSubmit={submit} className="w-full">
      <label htmlFor={id} className="sr-only">Email address</label>
      <input name="company" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
      {footer ? (
        <div className="flex flex-col gap-3 sm:flex-row">
          <input id={id} name="email" type="email" required autoComplete="email" placeholder="Enter your email" className="h-13 min-w-0 rounded-full sm:flex-1 border border-[#8b867c] bg-transparent px-6 text-base text-white placeholder:text-[#b5b0a6]" />
          <button type="submit" disabled={busy} className="zt-fill-gradient inline-flex h-13 shrink-0 items-center justify-center gap-2 rounded-full px-6 text-base font-semibold text-[#2b1007] transition hover:brightness-105 active:scale-[0.98] disabled:opacity-60">
            Subscribe now {icon}
          </button>
        </div>
      ) : (
        <div className="flex items-center border-b border-current">
          <input id={id} name="email" type="email" required autoComplete="email" placeholder="Enter your email" className="h-12 min-w-0 flex-1 bg-transparent text-base placeholder:text-[var(--slot4-muted-text)]" />
          <button type="submit" disabled={busy} aria-label="Subscribe" className="flex h-12 w-11 items-center justify-center transition hover:text-[var(--slot4-accent)] disabled:opacity-60">{icon}</button>
        </div>
      )}
      <p role="status" className={`mt-3 text-sm ${message ? '' : 'sr-only'} ${footer ? (status === 'error' ? 'text-[#ffb59f]' : 'text-[#fbd27a]') : status === 'error' ? 'text-[#b3260b]' : 'text-[#2f6b32]'}`}>{message}</p>
    </form>
  )
}
