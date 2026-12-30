'use client'

import { useState } from 'react'
import { ArrowUpRight, Loader2 } from 'lucide-react'
import { fieldInput, fieldLabel, notice, submitButton } from '@/editable/components/form-styles'

type FormStatus = 'idle' | 'submitting' | 'success' | 'error'

export function EditableContactLeadForm() {
  const [status, setStatus] = useState<FormStatus>('idle')
  const [message, setMessage] = useState('')

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setStatus('submitting')
    setMessage('')
    const form = event.currentTarget
    const formData = new FormData(form)

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(Object.fromEntries(formData.entries())),
      })
      const data = await response.json().catch(() => ({}))
      if (!response.ok) throw new Error(data?.message || 'Unable to send your message.')
      setStatus('success')
      setMessage(data?.message || 'Thanks. Your message has been received.')
      form.reset()
    } catch (error) {
      setStatus('error')
      setMessage(error instanceof Error ? error.message : 'Unable to send your message.')
    }
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-7">
      <div className="grid gap-7 sm:grid-cols-2">
        <Field name="name" label="Full name" autoComplete="name" required />
        <Field name="email" type="email" label="Email address" autoComplete="email" required />
        <Field name="phone" type="tel" label="Phone number (optional)" autoComplete="tel" />
        <Field name="subject" label="Subject (optional)" />
      </div>
      <label className={fieldLabel}>
        Message
        <textarea name="message" required rows={5} className={`${fieldInput} resize-y`} />
      </label>
      <input name="company" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
      <div role="status">{message ? <p className={notice(status === 'success')}>{message}</p> : null}</div>
      <button type="submit" disabled={status === 'submitting'} className={`${submitButton} justify-self-start`}>
        Send message {status === 'submitting' ? <Loader2 className="h-4 w-4 animate-spin" /> : <ArrowUpRight className="h-4 w-4" />}
      </button>
    </form>
  )
}

function Field({ name, label, type = 'text', autoComplete, required = false }: { name: string; label: string; type?: string; autoComplete?: string; required?: boolean }) {
  return (
    <label className={fieldLabel}>
      {label}
      <input name={name} type={type} required={required} autoComplete={autoComplete} className={fieldInput} />
    </label>
  )
}
