import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { buildPageMetadata } from '@/lib/seo'
import { pagesContent } from '@/editable/content/pages.content'
import { PageHero } from '@/editable/sections/PageHero'
import { EditableSiteShell } from '@/editable/shell/EditableSiteShell'

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata({ path: '/about', title: 'About', description: pagesContent.about.description })
}

export default function AboutPage() {
  return (
    <EditableSiteShell>
      <main className="pb-24 sm:pb-32">
        <PageHero title={pagesContent.about.title} description={pagesContent.about.description} />
        <div className="zt-wrap pt-6 sm:pt-10">
          {pagesContent.about.sections.map((section) => (
            <section key={section.title} className="grid gap-5 border-b border-[var(--editable-border)] py-12 last:border-0 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-14">
              <h2 className="text-[clamp(2rem,4.1vw,3.6rem)] font-bold leading-none">{section.title}</h2>
              <div>
                <p className="max-w-xl text-xl leading-normal">{section.description}</p>
                <Link href={section.link.href} className="zt-rule-link mt-7 min-w-52 text-lg">{section.link.label} <ArrowUpRight className="h-4 w-4" /></Link>
              </div>
            </section>
          ))}
        </div>
      </main>
    </EditableSiteShell>
  )
}
