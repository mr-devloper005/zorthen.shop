'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { ArrowUpRight, Search, X } from 'lucide-react'
import { SITE_CONFIG } from '@/lib/site-config'
import { taskNavLabel } from '@/editable/content/task-pages.content'
import { useEditableLocalAuthSession } from '@/editable/components/EditableLocalAuthForms'
import { EditableLogoMark } from '@/editable/components/EditableLogoMark'

const sectionLinks = [
  { label: 'Home', href: '/' },
  ...SITE_CONFIG.tasks.filter((task) => task.enabled).map((task) => ({ label: taskNavLabel[task.key], href: task.route })),
]

const isActive = (pathname: string, href: string) => (href === '/' ? pathname === '/' : pathname === href || pathname.startsWith(`${href}/`))

const roundButton = 'flex h-11 w-11 items-center justify-center rounded-full border border-[#8f7d66] text-[var(--slot4-page-text)] transition hover:border-[var(--slot4-page-text)] hover:bg-white'

export function EditableNavbar() {
  const pathname = usePathname() || '/'
  const { session, logout } = useEditableLocalAuthSession()
  const dialog = useRef<HTMLDialogElement>(null)
  const [open, setOpen] = useState(false)

  const show = () => { dialog.current?.showModal(); setOpen(true) }
  const close = () => dialog.current?.close()

  useEffect(() => { dialog.current?.close() }, [pathname])

  const menuLinks = [
    ...sectionLinks,
    { label: 'Search', href: '/search' },
    { label: `About ${SITE_CONFIG.name}`, href: '/about' },
    { label: 'Contact', href: '/contact' },
    { label: 'Submit content', href: '/create' },
    ...(session ? [] : [{ label: 'Log in', href: '/login' }, { label: 'Sign up', href: '/signup' }]),
  ]

  return (
    <header className="relative z-30 bg-[var(--slot4-cream)] xl:absolute xl:inset-x-0 xl:top-0 xl:bg-transparent">
      <a href="#content" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:bg-white focus:px-4 focus:py-2">Skip to content</a>
      <div className="zt-wrap relative flex h-20 items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-3 xl:hidden">
          <EditableLogoMark className="h-10 w-auto" />
          <span className="text-xl font-bold tracking-[-0.035em]">{SITE_CONFIG.name}</span>
        </Link>

        <nav aria-label="Sections" className="hidden items-center gap-6 md:flex xl:hidden">
          {sectionLinks.map((item) => (
            <Link key={item.href} href={item.href} aria-current={isActive(pathname, item.href) ? 'page' : undefined} className="border-b border-transparent py-2 text-base hover:border-current aria-[current=page]:border-current aria-[current=page]:font-medium">{item.label}</Link>
          ))}
        </nav>

        <div className="flex items-center gap-3 xl:ml-auto xl:gap-4">
          <Link href="/search" aria-label="Search" className={roundButton}><Search className="h-[18px] w-[18px]" /></Link>
          <span className="hidden h-5 w-px bg-[#c9b99a] xl:block" />
          <Link href="/about" className="hidden text-[15px] uppercase text-[var(--slot4-muted-text)] transition hover:text-[var(--slot4-page-text)] xl:block">About {SITE_CONFIG.name}</Link>
          <span className="hidden h-5 w-px bg-[#c9b99a] xl:block" />
          <a href="#subscribe" className="zt-rule-link hidden min-w-32 pt-2 text-[15px] font-semibold uppercase lg:inline-flex">Subscribe <ArrowUpRight className="h-4 w-4" /></a>
          <span className="hidden h-5 w-px bg-[#c9b99a] xl:block" />
          <button type="button" onClick={show} aria-label="Open menu" aria-haspopup="dialog" aria-expanded={open} className={roundButton}>
            <svg viewBox="0 0 20 20" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden><path d="M4 7.5h9M7 12.5h9" /></svg>
          </button>
        </div>

        {/* Wide screens: oversized mark overlapping the page hero, with side navigation. */}
        <Link href="/" aria-label={`${SITE_CONFIG.name} home`} className="absolute left-[calc(clamp(1.25rem,5.2vw,4.75rem)+5rem)] top-5 z-10 hidden xl:block">
          <EditableLogoMark className="w-[13rem]" />
        </Link>
        <nav aria-label="Sections" className="absolute left-[clamp(1.25rem,5.2vw,4.75rem)] top-[12.25rem] hidden w-[7.75rem] flex-col gap-2 xl:flex">
          {sectionLinks.map((item) =>
            isActive(pathname, item.href) ? (
              <Link key={item.href} href={item.href} aria-current="page" className="flex items-center gap-2.5 border-b border-current py-2 text-lg tracking-[-0.02em]"><ArrowUpRight className="h-[18px] w-[18px] shrink-0" />{item.label}</Link>
            ) : (
              <Link key={item.href} href={item.href} className="py-2 text-base text-[var(--slot4-muted-text)] transition hover:text-[var(--slot4-page-text)]">{item.label}</Link>
            ),
          )}
        </nav>
      </div>

      <dialog
        ref={dialog}
        onClose={() => setOpen(false)}
        onClick={(event) => { if (event.target === event.currentTarget) close() }}
        aria-label="Menu"
        className="m-0 ml-auto h-dvh max-h-none w-full max-w-md overflow-y-auto bg-[var(--slot4-cream)] text-[var(--slot4-page-text)] backdrop:bg-[#25221c]/60"
      >
        <div className="flex min-h-full flex-col p-6 sm:p-8">
          <div className="flex items-center justify-between">
            <EditableLogoMark className="h-11 w-auto" />
            <button type="button" onClick={close} aria-label="Close menu" className={roundButton}><X className="h-5 w-5" /></button>
          </div>
          <form action="/search" className="mt-8 flex items-center border-b border-current">
            <input name="q" type="search" aria-label="Search the site" placeholder="Search" className="h-12 min-w-0 flex-1 bg-transparent text-lg placeholder:text-[var(--slot4-muted-text)]" />
            <button aria-label="Search" className="flex h-12 w-11 items-center justify-center"><Search className="h-5 w-5" /></button>
          </form>
          <nav aria-label="Menu" className="mt-6 flex flex-col">
            {menuLinks.map((item) => (
              <Link key={item.href} href={item.href} onClick={close} aria-current={isActive(pathname, item.href) ? 'page' : undefined} className="flex items-center justify-between py-2.5 text-2xl font-semibold tracking-[-0.035em] hover:text-[var(--slot4-accent)] aria-[current=page]:text-[var(--slot4-accent)]">{item.label}</Link>
            ))}
            <a href="#subscribe" onClick={close} className="py-2.5 text-2xl font-semibold tracking-[-0.035em] hover:text-[var(--slot4-accent)]">Subscribe</a>
          </nav>
          {session ? (
            <div className="mt-auto flex items-center justify-between gap-4 pt-8 text-base">
              <span className="min-w-0 truncate">Signed in as {session.name}</span>
              <button type="button" onClick={() => { logout(); close() }} className="shrink-0 underline underline-offset-4">Log out</button>
            </div>
          ) : null}
        </div>
      </dialog>
    </header>
  )
}
