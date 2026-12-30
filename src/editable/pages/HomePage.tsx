import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { SchemaJsonLd } from '@/components/seo/schema-jsonld'
import { SITE_CONFIG } from '@/lib/site-config'
import { buildPageMetadata } from '@/lib/seo'
import { fetchPaginatedTaskPosts } from '@/lib/task-data'
import { pagesContent } from '@/editable/content/pages.content'
import { taskNavLabel, taskPageIntro } from '@/editable/content/task-pages.content'
import { getPostGallery } from '@/editable/cards/post-fields'
import { EditableHomeHero, EditableTimeCollections, type HomeCollection, type HomeEntry } from '@/editable/sections/HomeSections'
import { EditableSiteShell } from '@/editable/shell/EditableSiteShell'
import { Ads } from '@/lib/ads'

export const revalidate = 300

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata({
    path: '/',
    title: pagesContent.home.metadata.title,
    description: pagesContent.home.metadata.description,
    openGraphTitle: pagesContent.home.metadata.openGraphTitle,
    openGraphDescription: pagesContent.home.metadata.openGraphDescription,
    image: SITE_CONFIG.defaultOgImage,
    keywords: [...pagesContent.home.metadata.keywords],
  })
}

const publishedTime = (entry: HomeEntry) => Date.parse(entry.post.publishedAt || entry.post.createdAt || '') || 0

export default async function HomePage() {
  const tasks = SITE_CONFIG.tasks.filter((task) => task.enabled)
  // Documents lead, the directory follows.
  const ordered = [...tasks].sort((a, b) => Number(a.key === 'listing') - Number(b.key === 'listing'))
  const collections: HomeCollection[] = await Promise.all(
    ordered.map(async ({ key }) => {
      const { posts, pagination } = await fetchPaginatedTaskPosts(key, { limit: 24 })
      return { task: key, posts, total: pagination.total }
    }),
  )

  // The newest post with a picture leads; without pictures, simply the newest.
  const entries = collections.flatMap(({ task, posts }) => posts.map((post): HomeEntry => ({ task, post }))).sort((a, b) => publishedTime(b) - publishedTime(a))
  const lead = entries.find((entry) => getPostGallery(entry.post).length) || entries[0] || null
  const remaining = collections.map((item) => ({ ...item, posts: item.posts.filter((post) => post !== lead?.post) }))
  const baseUrl = SITE_CONFIG.baseUrl.replace(/\/$/, '')

  return (
    <EditableSiteShell>
      <main className="pb-24 sm:pb-32">
        <SchemaJsonLd
          data={{
            '@context': 'https://schema.org',
            '@type': 'WebSite',
            name: SITE_CONFIG.name,
            url: baseUrl,
            potentialAction: {
              '@type': 'SearchAction',
              target: `${baseUrl}/search?q={search_term_string}`,
              'query-input': 'required name=search_term_string',
            },
          }}
        />
        <EditableHomeHero entry={lead} />
        <div className="zt-wrap"><Ads slot="header" showLabel eager className="mx-auto mt-12 w-full" /></div>
        {lead ? <EditableTimeCollections collections={remaining} /> : <EmptyHome tasks={ordered.map((task) => task.key)} />}
        <div className="zt-wrap"><Ads slot="sidebar" showLabel className="mx-auto mt-16 w-full" /></div>
      </main>
    </EditableSiteShell>
  )
}

function EmptyHome({ tasks }: { tasks: Array<(typeof SITE_CONFIG.tasks)[number]['key']> }) {
  const { title, description } = pagesContent.home.empty
  return (
    <section className="zt-wrap pt-20 sm:pt-28">
      <h2 className="text-[clamp(2rem,4.1vw,3.6rem)] font-bold leading-none">{title}</h2>
      <p className="mt-5 max-w-xl text-lg leading-normal text-[var(--slot4-muted-text)]">{description}</p>
      <div className="mt-10 grid gap-5 lg:grid-cols-2">
        {tasks.map((task) => (
          <Link key={task} href={SITE_CONFIG.taskViews[task] || `/${task}`} className="group flex min-h-48 flex-col justify-between gap-8 border border-[#a99f97] p-6 transition-colors duration-200 hover:border-[#4b2216] hover:bg-[#4b2216] hover:text-[#fff6e4]">
            <span className="flex items-start justify-between text-3xl font-semibold tracking-[-0.035em]">{taskNavLabel[task]} <ArrowUpRight className="h-6 w-6" /></span>
            <span className="text-base text-[var(--slot4-muted-text)] transition-colors group-hover:text-[#e0c9b8]">{taskPageIntro[task]}</span>
          </Link>
        ))}
      </div>
    </section>
  )
}
