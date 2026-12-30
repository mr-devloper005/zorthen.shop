import type { Metadata } from 'next'
import Link from 'next/link'
import { buildPageMetadata } from '@/lib/seo'
import { EditableLocalLoginForm } from '@/editable/components/EditableLocalAuthForms'
import { pagesContent } from '@/editable/content/pages.content'
import { PageHero } from '@/editable/sections/PageHero'
import { EditableSiteShell } from '@/editable/shell/EditableSiteShell'

const copy = pagesContent.auth.login

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata({ path: '/login', title: copy.title, description: copy.metadataDescription })
}

export default function LoginPage() {
  return (
    <EditableSiteShell>
      <main className="pb-24 sm:pb-32">
        <PageHero title={copy.title} description={copy.description} />
        <section className="zt-wrap pt-14">
          <EditableLocalLoginForm />
          <p className="mt-9 text-lg text-[var(--slot4-muted-text)]">New here? <Link href="/signup" className="font-semibold text-[var(--slot4-page-text)] underline underline-offset-4">{copy.createCta}</Link></p>
        </section>
      </main>
    </EditableSiteShell>
  )
}
