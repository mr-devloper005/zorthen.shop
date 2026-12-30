import Link from 'next/link'
import { Building2, FileText, Mail, Search } from 'lucide-react'
import { SITE_CONFIG } from '@/lib/site-config'
import { globalContent } from '@/editable/content/global.content'
import { taskNavLabel } from '@/editable/content/task-pages.content'
import { EditableLogoMark } from '@/editable/components/EditableLogoMark'
import { EditableSubscribeForm } from '@/editable/components/EditableSubscribeForm'

const enabledTasks = SITE_CONFIG.tasks.filter((task) => task.enabled)

const quickLinks = [
  { label: 'Send us a message', href: '/contact', icon: Mail },
  { label: 'Search the site', href: '/search', icon: Search },
  ...enabledTasks.map((task) => ({ label: taskNavLabel[task.key], href: task.route, icon: task.key === 'listing' ? Building2 : FileText })),
]

export function EditableFooter() {
  return (
    <footer className="zt-dark overflow-hidden bg-[var(--slot4-dark-bg)] text-[var(--slot4-dark-text)]">
      <section id="subscribe" aria-labelledby="subscribe-title" className="relative mx-auto grid max-w-[var(--editable-container)] scroll-mt-6 gap-10 pt-16 sm:pt-24 lg:grid-cols-[minmax(0,35%)_minmax(0,1fr)] lg:gap-12">
        <div aria-hidden className="relative mr-12 h-56 sm:h-80 lg:mr-0">
          <div className="absolute inset-y-0 left-0 right-0 translate-x-10 translate-y-10 rounded-r-[2.5rem] bg-[#48423a] lg:right-10" />
          <div className="absolute inset-y-0 left-0 right-0 translate-x-5 translate-y-5 rounded-r-[2.5rem] bg-[#5c554c] lg:right-10" />
          <div className="absolute inset-y-0 left-0 right-0 flex items-center justify-center overflow-hidden rounded-r-[2.5rem] bg-[var(--slot4-warm)] lg:right-10">
            <EditableLogoMark className="w-[58%] max-w-64" />
          </div>
        </div>
        <div className="px-[clamp(1.25rem,5.2vw,4.75rem)] pt-10 lg:pl-0 lg:pt-8">
          <div className="flex flex-col justify-between gap-5 xl:flex-row xl:gap-12">
            <h2 id="subscribe-title" className="text-[clamp(2.5rem,4.6vw,4.1rem)] font-bold leading-[0.98]">Subscribe to<br />the newsletter</h2>
            <p className="max-w-60 text-lg leading-snug text-[#c9c4ba]">{globalContent.footer.subscribeNote}</p>
          </div>
          <div className="mt-9 max-w-xl"><EditableSubscribeForm variant="footer" /></div>
        </div>
      </section>

      <div className="zt-wrap pb-10 pt-24">
        <div className="flex flex-col gap-12 md:flex-row md:justify-between">
          <div className="min-w-0">
            <nav aria-label="Footer sections" className="flex flex-wrap gap-x-8 gap-y-3 text-base">
              {enabledTasks.map((task) => <Link key={task.key} href={task.route} className="hover:underline hover:underline-offset-4">{taskNavLabel[task.key]}</Link>)}
              <Link href="/create" className="hover:underline hover:underline-offset-4">Submit content</Link>
            </nav>
            <Link href="/" aria-label={`${SITE_CONFIG.name} home`} className="mt-12 flex items-center gap-5 sm:gap-7">
              <EditableLogoMark tone="mono" className="h-16 w-auto shrink-0 sm:h-28" />
              <span className="text-[clamp(2.4rem,6vw,5rem)] font-bold uppercase leading-none tracking-[-0.01em] text-[#c9c6bf]">{SITE_CONFIG.name}</span>
            </Link>
          </div>
          <div className="shrink-0">
            <p className="text-base">Contact</p>
            <div className="mt-4 flex gap-3">
              {quickLinks.map((item) => (
                <Link key={item.href} href={item.href} aria-label={item.label} title={item.label} className="flex h-11 w-11 items-center justify-center rounded-full bg-[#575147] transition hover:bg-[#fbb216] hover:text-[#2b1007]"><item.icon className="h-[18px] w-[18px]" /></Link>
              ))}
            </div>
            <div className="mt-9 flex gap-14">
              {globalContent.footer.columns.map((column) => (
                <nav key={column.title} aria-label={column.title} className="flex flex-col gap-3 text-base">
                  {column.links.map((link) => <Link key={link.href} href={link.href} className="text-[#d5d1c8] hover:text-white hover:underline hover:underline-offset-4">{link.label}</Link>)}
                </nav>
              ))}
            </div>
          </div>
        </div>
        <p className="mt-14 text-sm text-[#aaa59b]">© {new Date().getFullYear()} {SITE_CONFIG.name}. All rights reserved.</p>
      </div>
    </footer>
  )
}
