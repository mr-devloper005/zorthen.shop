import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import type { TaskKey } from '@/lib/site-config'
import type { SitePost } from '@/lib/site-connector'
import { pagesContent } from '@/editable/content/pages.content'
import { taskNavLabel } from '@/editable/content/task-pages.content'
import { CompanyCard, PostMeta, StoryCard, StoryRow } from '@/editable/cards/ZorthenCards'
import { detailHref, getPostGallery, getSummary, taskRoute } from '@/editable/cards/post-fields'
import { EditablePostImage } from '@/editable/components/EditablePostImage'
import { EditableLogoMark } from '@/editable/components/EditableLogoMark'

export type HomeEntry = { task: TaskKey; post: SitePost }
export type HomeCollection = { task: TaskKey; posts: SitePost[]; total: number }

const heroGrid = 'zt-wrap relative pt-4 sm:pt-6 xl:grid xl:grid-cols-[8.75rem_minmax(0,1fr)_7.5rem] xl:gap-x-5 xl:pt-[6.5rem]'

function VerticalWord({ children }: { children: string }) {
  return <p aria-hidden className="hidden select-none self-end justify-self-end whitespace-nowrap text-[4.6rem] font-bold leading-[0.8] tracking-[-0.03em] text-[#d6d3cf] [writing-mode:vertical-rl] rotate-180 xl:block">{children}</p>
}

/** Lead post, set like a cover: image over the cream band with the mark overlapping it. */
export function EditableHomeHero({ entry }: { entry: HomeEntry | null }) {
  const hero = pagesContent.home.hero
  const href = entry ? detailHref(entry.task, entry.post) : ''
  return (
    <section className="relative">
      <div aria-hidden className="absolute inset-x-0 top-0 h-56 bg-[var(--slot4-cream)] sm:h-80 xl:h-[30.5rem]" />
      <div className={heroGrid}>
        <div className="hidden xl:flex xl:justify-end"><VerticalWord>{entry ? taskNavLabel[entry.task] : 'Zorthen'}</VerticalWord></div>
        {entry ? (
          <Link href={href} tabIndex={-1} aria-hidden className="relative block aspect-[4/3] overflow-hidden bg-[var(--slot4-warm)] sm:aspect-[624/412]">
            <EditablePostImage src={getPostGallery(entry.post)[0]} alt="" sizes="(min-width: 1280px) 1000px, 100vw" priority />
          </Link>
        ) : (
          <div aria-hidden className="relative flex aspect-[4/3] items-center justify-center overflow-hidden bg-[var(--slot4-warm)] sm:aspect-[624/412]">
            <EditableLogoMark tone="faint" className="absolute -right-[12%] top-[8%] w-[92%] text-[#fbe19a]" />
          </div>
        )}
        {entry ? <div className="hidden xl:block"><Link href={taskRoute(entry.task)} className="zt-rule-link w-full text-lg">View all <ArrowUpRight className="h-4 w-4" /></Link></div> : null}
        <div className="mt-6 xl:col-start-2 xl:mt-7">
          {entry ? (
            <>
              <h1 className="sr-only">{hero.title}</h1>
              <PostMeta post={entry.post} task={entry.task} />
              <h2 className="mt-5 max-w-[22ch] break-words text-[clamp(2.1rem,4vw,3.35rem)] font-semibold leading-[1.02] sm:max-w-[26ch]">
                <Link href={href} className="decoration-2 underline-offset-[6px] hover:underline">{entry.post.title}</Link>
              </h2>
              {getSummary(entry.post) ? <p className="mt-4 max-w-2xl text-lg leading-normal text-[var(--slot4-muted-text)]">{getSummary(entry.post)}</p> : null}
              <Link href={taskRoute(entry.task)} className="zt-rule-link mt-6 min-w-32 text-lg xl:hidden">View all <ArrowUpRight className="h-4 w-4" /></Link>
            </>
          ) : (
            <>
              <h1 className="max-w-[18ch] text-[clamp(2.5rem,4.6vw,4rem)] font-semibold leading-[1]">{hero.title}</h1>
              <p className="mt-5 max-w-xl text-lg leading-normal text-[var(--slot4-muted-text)]">{hero.description}</p>
            </>
          )}
        </div>
      </div>
    </section>
  )
}

export function SectionHeading({ title, href, linkLabel = 'View all' }: { title: string; href?: string; linkLabel?: string }) {
  return (
    <div className="mb-8 flex items-end justify-between gap-6 sm:mb-11">
      <h2 className="text-[clamp(2rem,4.1vw,3.6rem)] font-bold leading-none">{title}</h2>
      {href ? <Link href={href} className="zt-rule-link shrink-0 text-base sm:min-w-32 sm:text-lg">{linkLabel} <ArrowUpRight className="h-4 w-4" /></Link> : null}
    </div>
  )
}

/** One large card beside up to three compact rows. */
export function EditableMagazineSplit({ title, task, posts, href = taskRoute(task) }: { title: string; task: TaskKey; posts: SitePost[]; href?: string }) {
  const [lead, ...rest] = posts
  if (!lead) return null
  if (rest.length < 2) return <StoryGrid title={title} task={task} posts={posts} href={href} />
  return (
    <section className="zt-wrap pt-20 sm:pt-28">
      <SectionHeading title={title} href={href} />
      <div className="grid gap-x-6 gap-y-10 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
        <StoryCard post={lead} task={task} size="lg" />
        <div className="grid content-start gap-6">{rest.slice(0, 3).map((post) => <StoryRow key={post.id || post.slug} post={post} task={task} />)}</div>
      </div>
    </section>
  )
}

export function StoryGrid({ title, task, posts, href }: { title: string; task: TaskKey; posts: SitePost[]; href?: string }) {
  if (!posts.length) return null
  return (
    <section className="zt-wrap pt-20 sm:pt-28">
      <SectionHeading title={title} href={href} />
      <div className="grid gap-x-7 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">{posts.map((post) => <StoryCard key={post.id || post.slug} post={post} task={task} />)}</div>
    </section>
  )
}

export function CompanyGrid({ title, posts, total, task = 'listing' }: { title: string; posts: SitePost[]; total: number; task?: TaskKey }) {
  if (!posts.length) return null
  return (
    <section className="zt-wrap pt-20 sm:pt-28">
      <SectionHeading title={title} href={taskRoute(task)} />
      <div className="grid gap-5 lg:grid-cols-2">{posts.map((post) => <CompanyCard key={post.id || post.slug} post={post} task={task} />)}</div>
      {total > posts.length ? <p className="mt-9 text-right text-lg">Showing <strong>{posts.length}</strong> of <Link href={taskRoute(task)} className="font-semibold underline underline-offset-4">{total} {taskNavLabel[task].toLowerCase()}</Link></p> : null}
    </section>
  )
}

/** Every enabled section that has posts, in site order. */
export function EditableTimeCollections({ collections }: { collections: HomeCollection[] }) {
  return (
    <>
      {collections.map(({ task, posts, total }) => {
        const label = taskNavLabel[task]
        if (task === 'listing') {
          return <CompanyGrid key={task} title={label} posts={posts.slice(0, 12)} total={total} />
        }
        return (
          <div key={task}>
            <EditableMagazineSplit title={`Latest ${label.toLowerCase()}`} task={task} posts={posts.slice(0, 4)} />
            <StoryGrid title={`More ${label.toLowerCase()}`} task={task} posts={posts.slice(4, 13)} href={taskRoute(task)} />
          </div>
        )
      })}
    </>
  )
}
