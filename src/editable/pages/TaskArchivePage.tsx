import Link from 'next/link'
import { Search } from 'lucide-react'
import { buildTaskMetadata } from '@/lib/seo'
import { CATEGORY_OPTIONS, normalizeCategory } from '@/lib/categories'
import { fetchPaginatedTaskPosts } from '@/lib/task-data'
import { getTaskConfig, type TaskKey } from '@/lib/site-config'
import type { SiteFeedPagination, SitePost } from '@/lib/site-connector'
import { taskNavLabel, taskPageIntro } from '@/editable/content/task-pages.content'
import { CompanyCard, StoryCard } from '@/editable/cards/ZorthenCards'
import { EditableMagazineSplit } from '@/editable/sections/HomeSections'
import { CategorySelect } from '@/editable/components/EditableCategorySelect'
import { PageHero } from '@/editable/sections/PageHero'
import { Pagination } from '@/editable/sections/Pagination'
import { EditableSiteShell } from '@/editable/shell/EditableSiteShell'
import { taskThemeStyle } from '@/editable/theme/task-themes'

export const revalidate = 3

export const taskMetadata = (task: TaskKey, path: string) =>
  buildTaskMetadata(task, { path, title: taskNavLabel[task], description: taskPageIntro[task] })

function pageHref(basePath: string, category: string, page: number) {
  const params = new URLSearchParams()
  if (category !== 'all') params.set('category', category)
  if (page > 1) params.set('page', String(page))
  const query = params.toString()
  return query ? `${basePath}?${query}` : basePath
}

export async function EditableTaskArchiveRoute({
  task,
  searchParams,
  basePath,
}: {
  task: TaskKey
  searchParams?: Promise<{ category?: string; page?: string }>
  basePath?: string
}) {
  const resolved = (await searchParams) || {}
  const page = Math.max(1, Math.floor(Number(resolved.page) || 1))
  const category = resolved.category ? normalizeCategory(String(resolved.category)) : 'all'
  const { posts, pagination } = await fetchPaginatedTaskPosts(task, { page, limit: 24, category })
  return <TaskArchiveView task={task} posts={posts} pagination={pagination} category={category} basePath={basePath || getTaskConfig(task)?.route || `/${task}`} />
}

export function TaskArchiveView({ task, posts, pagination, category, basePath }: { task: TaskKey; posts: SitePost[]; pagination: SiteFeedPagination; category: string; basePath: string }) {
  const label = taskNavLabel[task]
  const noun = label.toLowerCase()
  const page = pagination.page || 1
  const categoryName = CATEGORY_OPTIONS.find((item) => item.slug === category)?.name || category
  // Page one of the full archive opens with a lead story, as on the homepage.
  const featured = task !== 'listing' && page === 1 && category === 'all' && posts.length >= 7 ? posts.slice(0, 4) : []
  const gridPosts = posts.slice(featured.length)

  const filters = (
    <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between md:gap-10">
      <CategorySelect key={category} basePath={basePath} category={category} options={CATEGORY_OPTIONS} />
      <form action="/search" className="flex items-center border-b border-[#8f7d66] md:w-80">
        <input type="hidden" name="task" value={task} />
        <button aria-label={`Search ${noun}`} className="flex h-11 w-9 items-center"><Search className="h-[18px] w-[18px]" /></button>
        <input name="q" type="search" aria-label={`Search ${noun}`} placeholder={`Search ${noun}`} className="h-11 min-w-0 flex-1 bg-transparent text-base placeholder:text-[var(--slot4-muted-text)]" />
      </form>
    </div>
  )

  return (
    <EditableSiteShell>
      <main style={taskThemeStyle(task)} className="pb-24 sm:pb-32">
        <PageHero title={label} description={taskPageIntro[task]} band={filters} />
        {posts.length ? (
          <>
            {featured.length ? <EditableMagazineSplit title={`Latest ${noun}`} task={task} posts={featured} href="#all" /> : null}
            <section id="all" className={`zt-wrap ${featured.length ? 'pt-20 sm:pt-28' : 'pt-14'}`}>
              <h2 className={featured.length ? 'mb-11 text-[clamp(2rem,4.1vw,3.6rem)] font-bold leading-none' : 'sr-only'}>{category === 'all' ? `All ${noun}` : `${label} in ${categoryName}`}</h2>
              {task === 'listing' ? (
                <div className="grid gap-5 lg:grid-cols-2">{gridPosts.map((post) => <CompanyCard key={post.id || post.slug} post={post} />)}</div>
              ) : (
                <div className="grid gap-x-7 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">{gridPosts.map((post) => <StoryCard key={post.id || post.slug} post={post} task={task} />)}</div>
              )}
              <Pagination pagination={pagination} shown={posts.length} hrefFor={(next) => pageHref(basePath, category, next)} />
            </section>
          </>
        ) : (
          <section className="zt-wrap pt-20">
            <h2 className="text-[clamp(1.8rem,3.4vw,2.8rem)] font-bold leading-tight">{category === 'all' && page === 1 ? `No ${noun} published yet` : page > 1 ? 'There is nothing on this page' : `No ${noun} in ${categoryName}`}</h2>
            <p className="mt-4 max-w-xl text-lg text-[var(--slot4-muted-text)]">{category === 'all' && page === 1 ? 'New ones appear here as soon as they are published.' : 'Try another category, or go back to the full list.'}</p>
            {category === 'all' && page === 1
              ? <Link href="/create" className="zt-rule-link mt-8 min-w-44 text-lg">Submit content</Link>
              : <Link href={basePath} className="zt-rule-link mt-8 min-w-44 text-lg">All {noun}</Link>}
          </section>
        )}
      </main>
    </EditableSiteShell>
  )
}
