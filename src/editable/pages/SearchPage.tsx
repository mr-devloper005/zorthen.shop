import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowUpRight, ChevronDown, Search } from 'lucide-react'
import { buildPageMetadata } from '@/lib/seo'
import { CATEGORY_OPTIONS, normalizeCategory } from '@/lib/categories'
import { fetchSiteFeed, type SitePost } from '@/lib/site-connector'
import { getPostTaskKey } from '@/lib/task-data'
import { SITE_CONFIG, type TaskKey } from '@/lib/site-config'
import { StoryCard } from '@/editable/cards/ZorthenCards'
import { pagesContent } from '@/editable/content/pages.content'
import { taskNavLabel } from '@/editable/content/task-pages.content'
import { PageHero } from '@/editable/sections/PageHero'
import { EditableSiteShell } from '@/editable/shell/EditableSiteShell'

export const revalidate = 3

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata({
    path: '/search',
    title: pagesContent.search.metadata.title,
    description: pagesContent.search.metadata.description,
  })
}

const stripHtml = (value: string) => value.replace(/<[^>]*>/g, ' ')
const compactText = (value: unknown) => typeof value === 'string' ? stripHtml(value).replace(/\s+/g, ' ').trim().toLowerCase() : ''
const getContent = (post: SitePost) => post.content && typeof post.content === 'object' ? post.content as Record<string, unknown> : {}
const matches = (post: SitePost, query: string, category: string, task: string) => {
  const content = getContent(post)
  const typeText = compactText(content.type)
  if (typeText === 'comment') return false
  const derivedTask = getPostTaskKey(post) || typeText
  if (task && derivedTask !== task) return false
  const categoryText = compactText(content.category)
  const tagsText = compactText(Array.isArray(post.tags) ? post.tags.join(' ') : '')
  if (category && normalizeCategory(categoryText || tagsText) !== category) return false
  if (!query) return true
  return [post.title, post.summary, content.description, content.body, content.excerpt, content.category, content.location, content.address, post.authorName, Array.isArray(post.tags) ? post.tags.join(' ') : '']
    .some((value) => compactText(value).includes(query))
}

export default async function SearchPage({ searchParams }: { searchParams?: Promise<{ q?: string; category?: string; task?: string }> }) {
  const resolved = (await searchParams) || {}
  const query = String(resolved.q || '').trim()
  const category = resolved.category && resolved.category !== 'all' ? normalizeCategory(String(resolved.category)) : ''
  const task = String(resolved.task || '').trim().toLowerCase()
  const enabledTasks = SITE_CONFIG.tasks.filter((item) => item.enabled)
  const enabledKeys = new Set<TaskKey>(enabledTasks.map((item) => item.key))

  const feed = await fetchSiteFeed(1000, { fresh: true, category: category || undefined, task: task || undefined })
  const results = (feed?.posts || [])
    .map((post) => ({ post, key: getPostTaskKey(post) }))
    .filter((item): item is { post: SitePost; key: TaskKey } => Boolean(item.key && enabledKeys.has(item.key)))
    .filter(({ post }) => matches(post, query.toLowerCase(), category, task))
  const shown = results.slice(0, query ? 90 : 36)
  const field = 'h-13 w-full min-w-0 appearance-none bg-transparent text-base font-medium'

  return (
    <EditableSiteShell>
      <main className="pb-24 sm:pb-32">
        <PageHero
          title={pagesContent.search.hero.title}
          description={pagesContent.search.hero.description}
          band={
            <form action="/search" className="grid items-center gap-x-8 gap-y-3 md:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)_minmax(0,1fr)_auto]">
              <label className="flex items-center gap-3 border-b border-[#8f7d66]"><Search aria-hidden className="h-[18px] w-[18px] shrink-0" /><span className="sr-only">Search for</span><input name="q" type="search" defaultValue={query} placeholder={pagesContent.search.hero.placeholder} className={`${field} placeholder:text-[var(--slot4-muted-text)]`} /></label>
              <label className="relative flex items-center border-b border-[#8f7d66]"><span className="sr-only">Type</span><select name="task" defaultValue={task} className={field}><option value="">All types</option>{enabledTasks.map((item) => <option key={item.key} value={item.key}>{taskNavLabel[item.key]}</option>)}</select><ChevronDown aria-hidden className="pointer-events-none absolute right-1 h-4 w-4" /></label>
              <label className="relative flex items-center border-b border-[#8f7d66]"><span className="sr-only">Category</span><select name="category" defaultValue={category || 'all'} className={field}><option value="all">All categories</option>{CATEGORY_OPTIONS.map((item) => <option key={item.slug} value={item.slug}>{item.name}</option>)}</select><ChevronDown aria-hidden className="pointer-events-none absolute right-1 h-4 w-4" /></label>
              <button type="submit" className="zt-fill-gradient mt-2 h-13 rounded-full px-8 text-base font-semibold transition hover:brightness-105 active:scale-[0.98] md:mt-0">Search</button>
            </form>
          }
        />
        <section className="zt-wrap pt-14">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <h2 className="min-w-0 break-words text-[clamp(1.8rem,3.4vw,2.8rem)] font-bold leading-tight">{query ? `Results for “${query}”` : pagesContent.search.resultsTitle}</h2>
            <p className="text-lg">{shown.length < results.length ? `Showing ${shown.length} of ${results.length}` : `${results.length} ${results.length === 1 ? 'result' : 'results'}`}</p>
          </div>
          {shown.length ? (
            <div className="grid gap-x-7 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">{shown.map(({ post, key }) => <StoryCard key={post.id || post.slug} post={post} task={key} />)}</div>
          ) : (
            <div>
              <p className="max-w-xl text-lg text-[var(--slot4-muted-text)]">{query || category || task ? 'Nothing matches that search. Try a shorter word, or remove a filter.' : 'Nothing has been published yet.'}</p>
              <div className="mt-8 flex flex-wrap gap-8">{enabledTasks.map((item) => <Link key={item.key} href={item.route} className="zt-rule-link min-w-36 text-lg">{taskNavLabel[item.key]}<ArrowUpRight className="h-4 w-4" /></Link>)}</div>
            </div>
          )}
        </section>
      </main>
    </EditableSiteShell>
  )
}
