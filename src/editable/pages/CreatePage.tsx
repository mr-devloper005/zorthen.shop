'use client'

import { useState, type FormEvent } from 'react'
import Link from 'next/link'
import { ArrowUpRight, Loader2 } from 'lucide-react'
import { CATEGORY_OPTIONS } from '@/lib/categories'
import { SITE_CONFIG } from '@/lib/site-config'
import { EditableSiteShell } from '@/editable/shell/EditableSiteShell'
import { useEditableLocalAuthSession } from '@/editable/components/EditableLocalAuthForms'
import { fieldInput, fieldLabel, notice, submitButton } from '@/editable/components/form-styles'
import { pagesContent } from '@/editable/content/pages.content'
import { PageHero } from '@/editable/sections/PageHero'

const copy = pagesContent.create
const enabledTasks = SITE_CONFIG.tasks.filter((task) => task.enabled)

export default function CreatePage() {
  const { session } = useEditableLocalAuthSession()
  const [status, setStatus] = useState<'idle' | 'sending' | 'done' | 'error'>('idle')
  const [message, setMessage] = useState('')

  // The public API has no publishing endpoint, so a submission is delivered to
  // the team through the same contact endpoint the rest of the site uses.
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!session) return
    const form = event.currentTarget
    const data = Object.fromEntries(Array.from(new FormData(form), ([key, value]) => [key, String(value).trim()]))
    const lines = [
      ['Type', data.type], ['Title', data.title], ['Category', data.category], ['Link', data.url],
      ['Image', data.image], ['Summary', data.summary], ['Details', data.body],
    ].filter(([, value]) => value).map(([label, value]) => `${label}: ${value}`)
    setStatus('sending')
    setMessage('')
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: session.name, email: session.email, subject: `Content submission: ${data.title}`, message: lines.join('\n') }),
      })
      const result = await response.json().catch(() => ({}))
      if (!response.ok) throw new Error(result?.message)
      setStatus('done')
      setMessage(copy.successTitle)
      form.reset()
    } catch (error) {
      setStatus('error')
      setMessage((error instanceof Error && error.message) || 'Your submission did not go through. Please try again.')
    }
  }

  if (!session) {
    return (
      <EditableSiteShell>
        <main className="pb-24 sm:pb-32">
          <PageHero title={copy.locked.title} description={copy.locked.description} />
          <div className="zt-wrap flex flex-wrap items-center gap-8 pt-14">
            <Link href="/login" className={submitButton}>Log in <ArrowUpRight className="h-4 w-4" /></Link>
            <Link href="/signup" className="zt-rule-link min-w-44 text-lg">Create an account <ArrowUpRight className="h-4 w-4" /></Link>
          </div>
        </main>
      </EditableSiteShell>
    )
  }

  return (
    <EditableSiteShell>
      <main className="pb-24 sm:pb-32">
        <PageHero title={copy.hero.title} description={copy.hero.description} />
        <section className="zt-wrap grid gap-8 pt-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] lg:gap-14">
          <div>
            <h2 className="text-[clamp(1.8rem,3.4vw,2.8rem)] font-bold leading-none">{copy.formTitle}</h2>
            <p className="mt-4 break-words text-lg text-[var(--slot4-muted-text)]">Sending as {session.name}, {session.email}</p>
          </div>
          <form onSubmit={submit} className="grid gap-7">
            <div className="grid gap-7 sm:grid-cols-2">
              <label className={fieldLabel}>Type<select name="type" className={fieldInput}>{enabledTasks.map((task) => <option key={task.key}>{task.label}</option>)}</select></label>
              <label className={fieldLabel}>Category<select name="category" className={fieldInput}>{CATEGORY_OPTIONS.map((item) => <option key={item.slug}>{item.name}</option>)}</select></label>
            </div>
            <label className={fieldLabel}>Title<input name="title" required maxLength={160} className={fieldInput} /></label>
            <div className="grid gap-7 sm:grid-cols-2">
              <label className={fieldLabel}>Website or PDF link<input name="url" type="url" placeholder="https://" className={fieldInput} /></label>
              <label className={fieldLabel}>Image link (optional)<input name="image" type="url" placeholder="https://" className={fieldInput} /></label>
            </div>
            <label className={fieldLabel}>Short summary<textarea name="summary" required rows={2} className={`${fieldInput} resize-y`} /></label>
            <label className={fieldLabel}>Details<textarea name="body" required rows={6} className={`${fieldInput} resize-y`} /></label>
            <div role="status">{message ? <p className={notice(status === 'done')}>{message}</p> : null}</div>
            <button type="submit" disabled={status === 'sending'} className={`${submitButton} justify-self-start`}>{copy.submitLabel} {status === 'sending' ? <Loader2 className="h-4 w-4 animate-spin" /> : <ArrowUpRight className="h-4 w-4" />}</button>
          </form>
        </section>
      </main>
    </EditableSiteShell>
  )
}
