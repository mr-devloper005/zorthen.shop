import type { Metadata } from 'next'
import { buildPageMetadata } from '@/lib/seo'
import { pagesContent } from '@/editable/content/pages.content'
import { EditableContactLeadForm } from '@/editable/components/EditableContactLeadForm'
import { PageHero } from '@/editable/sections/PageHero'
import { EditableSiteShell } from '@/editable/shell/EditableSiteShell'

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata({ path: '/contact', title: 'Contact', description: pagesContent.contact.description })
}

export default function ContactPage() {
  return (
    <EditableSiteShell>
      <main className="pb-24 sm:pb-32">
        <PageHero title={pagesContent.contact.title} description={pagesContent.contact.description} />
        <section className="zt-wrap grid gap-8 pt-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] lg:gap-14">
          <h2 className="text-[clamp(1.8rem,3.4vw,2.8rem)] font-bold leading-none">{pagesContent.contact.formTitle}</h2>
          <EditableContactLeadForm />
        </section>
      </main>
    </EditableSiteShell>
  )
}
