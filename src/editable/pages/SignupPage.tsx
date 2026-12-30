import type { Metadata } from 'next'
import Link from 'next/link'
import { buildPageMetadata } from '@/lib/seo'
import { EditableLocalSignupForm } from '@/editable/components/EditableLocalAuthForms'
import { pagesContent } from '@/editable/content/pages.content'
import { PageHero } from '@/editable/sections/PageHero'
import { EditableSiteShell } from '@/editable/shell/EditableSiteShell'

const copy = pagesContent.auth.signup

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata({ path: '/signup', title: copy.title, description: copy.metadataDescription })
}

export default function SignupPage() {
  return (
    <EditableSiteShell>
      <main className="pb-24 sm:pb-32">
        <PageHero title={copy.title} description={copy.description} />
        <section className="zt-wrap pt-14">
          <EditableLocalSignupForm />
          <p className="mt-9 text-lg text-[var(--slot4-muted-text)]">Already have an account? <Link href="/login" className="font-semibold text-[var(--slot4-page-text)] underline underline-offset-4">{copy.loginCta}</Link></p>
        </section>
      </main>
    </EditableSiteShell>
  )
}
