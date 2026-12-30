import Link from 'next/link'
import { Building2, FileText, Newspaper } from 'lucide-react'
import type { TaskKey } from '@/lib/site-config'
import type { SitePost } from '@/lib/site-connector'
import { EditablePostImage } from '@/editable/components/EditablePostImage'
import { detailHref, getCategoryLabel, getLocation, getPostGallery, getPostLogo, getSummary, taskRoute } from '@/editable/cards/post-fields'

const taskIcons: Partial<Record<TaskKey, typeof FileText>> = { listing: Building2, pdf: FileText }

/** Round type icon, category pill (links to the filtered section) and source name. */
export function PostMeta({ post, task, showAuthor = true }: { post: SitePost; task: TaskKey; showAuthor?: boolean }) {
  const Icon = taskIcons[task] || Newspaper
  const category = getCategoryLabel(post)
  const author = showAuthor && post.authorName && post.authorName !== post.title ? post.authorName : ''
  return (
    <div className="flex min-w-0 items-center gap-2 text-[13px]">
      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#f1e4ba]"><Icon className="h-4 w-4" aria-hidden /></span>
      {category ? (
        <Link href={`${taskRoute(task)}?category=${encodeURIComponent(category)}`} className="shrink-0 rounded-full border border-[#eadfca] px-3.5 py-1.5 font-semibold uppercase leading-none transition hover:border-[#c23a12]"><span className="zt-ink-gradient">{category}</span></Link>
      ) : null}
      {author ? <span className="zt-ink-gradient min-w-0 truncate font-medium">By {author}</span> : null}
    </div>
  )
}

export function StoryCard({ post, task, size = 'md' }: { post: SitePost; task: TaskKey; size?: 'md' | 'lg' }) {
  const href = detailHref(task, post)
  const large = size === 'lg'
  return (
    <article className="group min-w-0">
      <Link href={href} tabIndex={-1} aria-hidden className={`relative block overflow-hidden bg-[var(--slot4-warm)] ${large ? 'aspect-[4/3]' : 'aspect-[256/190]'}`}>
        <EditablePostImage src={getPostGallery(post)[0]} alt="" sizes={large ? '(min-width: 1024px) 52vw, 100vw' : '(min-width: 1024px) 30vw, (min-width: 640px) 46vw, 100vw'} className="transition duration-500 group-hover:scale-[1.03]" />
      </Link>
      <div className="mt-4"><PostMeta post={post} task={task} /></div>
      <h3 className={`mt-3 break-words font-semibold leading-[1.1] ${large ? 'text-2xl sm:text-[2.1rem]' : 'text-[1.4rem] sm:text-[1.6rem]'}`}>
        <Link href={href} className="line-clamp-3 decoration-1 underline-offset-4 hover:underline">{post.title}</Link>
      </h3>
    </article>
  )
}

export function StoryRow({ post, task }: { post: SitePost; task: TaskKey }) {
  const href = detailHref(task, post)
  return (
    <article className="group grid grid-cols-[minmax(0,46%)_minmax(0,1fr)] items-center gap-5 sm:gap-6">
      <Link href={href} tabIndex={-1} aria-hidden className="relative block aspect-[160/119] overflow-hidden bg-[var(--slot4-warm)]">
        <EditablePostImage src={getPostGallery(post)[0]} alt="" sizes="(min-width: 1024px) 20vw, 46vw" className="transition duration-500 group-hover:scale-[1.03]" />
      </Link>
      <div className="min-w-0">
        <PostMeta post={post} task={task} showAuthor={false} />
        <h3 className="mt-3 break-words text-lg font-semibold leading-[1.12] sm:text-[1.6rem]">
          <Link href={href} className="line-clamp-3 decoration-1 underline-offset-4 hover:underline">{post.title}</Link>
        </h3>
      </div>
    </article>
  )
}

/** Outlined directory card that inverts to brown on hover. */
export function CompanyCard({ post, task = 'listing' }: { post: SitePost; task?: TaskKey }) {
  const category = getCategoryLabel(post)
  const location = getLocation(post)
  const summary = getSummary(post, 90)
  const label = 'text-sm text-[var(--slot4-muted-text)] transition-colors group-hover:text-[#e0c9b8]'
  return (
    <Link href={detailHref(task, post)} className="group grid min-w-0 grid-cols-[minmax(0,38%)_minmax(0,1fr)] gap-x-5 gap-y-5 border border-[#a99f97] p-5 transition-colors duration-200 hover:border-[#4b2216] hover:bg-[#4b2216] hover:text-[#fff6e4] sm:min-h-60 sm:gap-x-8 sm:p-6">
      <span className="relative block h-24 overflow-hidden bg-white sm:h-28">
        <EditablePostImage src={getPostLogo(post)} alt="" sizes="260px" fit="contain" />
      </span>
      <span className="grid content-start gap-3">
        <span className="block min-w-0">
          <span className={`block ${label}`}>Company name</span>
          <span className="line-clamp-2 break-words text-lg font-semibold leading-tight tracking-[-0.02em]">{post.title}</span>
        </span>
        <span className="grid gap-3 sm:grid-cols-2">
          {category ? <span className="block min-w-0"><span className={`block ${label}`}>Sector</span><span className="line-clamp-1 font-medium">{category}</span></span> : null}
          {location ? <span className="block min-w-0"><span className={`block ${label}`}>Location</span><span className="line-clamp-2 break-words font-medium leading-snug">{location}</span></span> : null}
        </span>
      </span>
      {summary ? <span className={`col-span-2 self-end line-clamp-2 break-words ${label}`}>{summary}</span> : null}
    </Link>
  )
}
