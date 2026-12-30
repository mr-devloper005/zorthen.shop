import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft, ArrowUpRight, Download, Globe, Mail, MapPin, Phone } from 'lucide-react'
import { buildPostMetadata, buildTaskMetadata } from '@/lib/seo'
import { fetchArticleComments, fetchPaginatedTaskPosts, fetchTaskPostBySlug } from '@/lib/task-data'
import { SITE_CONFIG, type TaskKey } from '@/lib/site-config'
import type { SitePost } from '@/lib/site-connector'
import { taskNavLabel } from '@/editable/content/task-pages.content'
import { toPlainText } from '@/editable/cards/PostCards'
import { StoryCard } from '@/editable/cards/ZorthenCards'
import { getCategoryLabel, getField, getLocation, getPostGallery, getPostLogo, getSummary, getWebsite, taskRoute } from '@/editable/cards/post-fields'
import { EditableArticleComments } from '@/editable/components/EditableArticleComments'
import { EditablePostImage } from '@/editable/components/EditablePostImage'
import { EditableSubscribeForm } from '@/editable/components/EditableSubscribeForm'
import { EditableSiteShell } from '@/editable/shell/EditableSiteShell'
import { taskThemeStyle } from '@/editable/theme/task-themes'

export const revalidate = 3

export async function generateEditableDetailMetadata(task: TaskKey, params: Promise<{ slug?: string; username?: string }>) {
  const resolved = await params
  const slug = resolved.slug || resolved.username || ''
  const post = await fetchTaskPostBySlug(task, slug)
  return post ? await buildPostMetadata(task, post) : await buildTaskMetadata(task)
}

export async function EditableTaskDetailRoute({ task, params }: { task: TaskKey; params: Promise<{ slug?: string; username?: string }> }) {
  const resolved = await params
  const slug = resolved.slug || resolved.username || ''
  const post = await fetchTaskPostBySlug(task, slug)
  if (!post) notFound()
  const [{ posts }, comments] = await Promise.all([
    fetchPaginatedTaskPosts(task, { limit: 9 }),
    task === 'article' ? fetchArticleComments(post.slug, 50) : Promise.resolve([]),
  ])
  const related = posts.filter((item) => item.slug !== post.slug).slice(0, 4)
  return <TaskDetailView task={task} post={post} related={related} comments={comments} />
}

const getBody = (post: SitePost) => getField(post, ['body', 'description', 'details']) || post.summary || ''

const escapeHtml = (value: string) => value
  .replace(/&/g, '&amp;')
  .replace(/</g, '&lt;')
  .replace(/>/g, '&gt;')
  .replace(/"/g, '&quot;')
  .replace(/'/g, '&#39;')

const safeUrl = (value: string) => /^https?:\/\//i.test(value) ? value : '#'

const linkifyMarkdown = (value: string) => value
  .replace(/\[([^\]]+)]\((https?:\/\/[^\s)]+)\)/gi, (_match, label, url) => `<a href="${safeUrl(url)}" target="_blank" rel="nofollow noopener noreferrer">${label}</a>`)

const linkifyText = (value: string) => linkifyMarkdown(value)
  .replace(/(^|[\s(>])((https?:\/\/)[^\s<)]+)/gi, (_match, prefix, url) => `${prefix}<a href="${safeUrl(url)}" target="_blank" rel="nofollow noopener noreferrer">${url}</a>`)

const hardenLinks = (html: string) => html.replace(/<a\s+([^>]*href=["'][^"']+["'][^>]*)>/gi, (_match, attrs) => {
  let next = String(attrs).replace(/\s+on\w+=("[^"]*"|'[^']*'|[^\s>]+)/gi, '')
  if (!/\starget=/i.test(next)) next += ' target="_blank"'
  if (!/\srel=/i.test(next)) next += ' rel="nofollow noopener noreferrer"'
  return `<a ${next}>`
})

const sanitizeHtml = (html: string) => hardenLinks(html
  .replace(/<script[^>]*>[\s\S]*?<\/script>/gi, '')
  .replace(/<style[^>]*>[\s\S]*?<\/style>/gi, '')
  .replace(/<(iframe|object|embed)[^>]*>[\s\S]*?<\/\1>/gi, '')
  .replace(/\s+on\w+=("[^"]*"|'[^']*'|[^\s>]+)/gi, '')
  .replace(/(href|src)=(['"])javascript:[\s\S]*?\2/gi, '$1="#"'))

const formatPlainText = (raw: string) => {
  const value = raw.trim()
  if (!value) return ''
  if (/<[a-z][\s\S]*>/i.test(value)) return sanitizeHtml(linkifyMarkdown(value))
  return value
    .split(/\n{2,}/)
    .map((part) => `<p>${linkifyText(escapeHtml(part).replace(/\n/g, '<br />'))}</p>`)
    .join('')
}

// Hosts the site CSP (frame-src in next.config.mjs) lets us embed.
const canEmbed = (url: string) => {
  if (url.startsWith('/')) return true
  try {
    return ['api.seoparadox.com', new URL(SITE_CONFIG.baseUrl).hostname].includes(new URL(url).hostname)
  } catch {
    return false
  }
}

const mapSrcFor = (post: SitePost) => {
  const lat = getField(post, ['lat', 'latitude'])
  const lng = getField(post, ['lng', 'lon', 'longitude'])
  const query = lat && lng ? `${lat},${lng}` : getField(post, ['address', 'location', 'city'])
  return query ? `https://maps.google.com/maps?q=${encodeURIComponent(query)}&z=14&output=embed` : ''
}

const LEAD_LIMIT = 280

export function TaskDetailView({ task, post, related, comments = [] }: { task: TaskKey; post: SitePost; related: SitePost[]; comments?: Array<{ id: string; name: string; comment: string; createdAt: string }> }) {
  const fileUrl = task === 'pdf' ? getField(post, ['fileUrl', 'pdfUrl', 'documentUrl', 'url']) : ''
  const file = /^(https?:\/)?\//i.test(fileUrl) ? fileUrl : ''
  const gallery = getPostGallery(post)
  // Listings show their logo in the card, so the gallery only needs the other photos.
  const photos = task === 'listing' ? gallery.filter((url) => url !== getPostLogo(post)) : gallery
  const map = task === 'listing' || task === 'classified' ? mapSrcFor(post) : ''
  const body = getBody(post)
  const lead = getSummary(post, LEAD_LIMIT)
  const showBody = Boolean(body) && (toPlainText(body) !== lead || /<a\s/i.test(body))
  const titleSize = post.title.length > 60 ? 'text-[clamp(2.1rem,3.6vw,3.1rem)] leading-[1.02]' : post.title.length > 24 ? 'text-[clamp(2.4rem,4.6vw,4rem)] leading-[0.98]' : 'text-[clamp(3rem,6.4vw,5.6rem)] leading-[0.95]'

  return (
    <EditableSiteShell>
      <main style={taskThemeStyle(task)} className="pb-24 sm:pb-32">
        <article>
          <header className="relative">
            <div aria-hidden className="absolute inset-x-0 bottom-28 top-0 bg-[var(--slot4-cream)]" />
            <div className="zt-wrap relative grid gap-10 pt-8 sm:pt-12 lg:grid-cols-[minmax(0,1fr)_20rem] xl:min-h-[34rem] xl:gap-14 xl:pt-[7rem] 2xl:grid-cols-[minmax(0,1fr)_24rem]">
              <div className="zt-beside-logo min-w-0 lg:pb-40">
                <Link href={taskRoute(task)} className="inline-flex items-center gap-2 text-base text-[var(--slot4-muted-text)] hover:text-[var(--slot4-page-text)]"><ArrowLeft className="h-4 w-4" /> All {taskNavLabel[task].toLowerCase()}</Link>
                <p className="mt-7 text-2xl leading-none tracking-[-0.02em]">{task === 'listing' || task === 'profile' ? 'About' : getCategoryLabel(post) || taskNavLabel[task]}</p>
                <h1 className={`mt-2 hyphens-auto break-words font-bold ${titleSize}`}>{post.title}</h1>
                {lead ? <p className="mt-7 max-w-xl text-lg leading-relaxed">{lead}</p> : null}
              </div>
              <FactCard task={task} post={post} file={file} />
            </div>
          </header>

          {showBody || photos.length || map || file ? (
            <div className="zt-wrap pt-16">
              <div className="max-w-[56rem]">
                {showBody ? <div className="article-content max-w-[70ch] break-words text-lg leading-relaxed" dangerouslySetInnerHTML={{ __html: formatPlainText(body) }} /> : null}
                {file && canEmbed(file) ? (
                  <section className={showBody ? 'mt-12' : ''}>
                    <h2 className="mb-5 text-3xl font-bold">Preview</h2>
                    <iframe src={`${file}#toolbar=0&navpanes=0&view=FitH`} title={`Preview of ${post.title}`} loading="lazy" className="h-[70vh] w-full border border-[var(--editable-border)] bg-[var(--slot4-cream)] sm:h-[80vh]" />
                  </section>
                ) : null}
                {photos.length ? <Photos photos={photos} title={post.title} className={showBody || file ? 'mt-12' : ''} /> : null}
                {map ? (
                  <section className={showBody || photos.length ? 'mt-12' : ''}>
                    <h2 className="mb-5 text-3xl font-bold">Location</h2>
                    <iframe src={map} title={`Map of ${getLocation(post) || post.title}`} loading="lazy" className="h-96 w-full border-0 bg-[var(--slot4-cream)]" />
                  </section>
                ) : null}
                {task === 'article' ? <EditableArticleComments slug={post.slug} comments={comments} /> : null}
              </div>
            </div>
          ) : null}
        </article>

        <section className="zt-wrap pt-20 sm:pt-28">
          <div className="grid gap-x-7 gap-y-14 lg:grid-cols-[minmax(0,1fr)_18.5rem] xl:gap-x-14">
            {related.length ? (
              <div>
                <h2 className="mb-8 text-[clamp(2rem,4.1vw,3.6rem)] font-bold leading-none sm:mb-11">More {taskNavLabel[task].toLowerCase()}</h2>
                <div className="grid gap-x-7 gap-y-12 sm:grid-cols-2">{related.map((item) => <StoryCard key={item.id || item.slug} post={item} task={task} />)}</div>
                <Link href={taskRoute(task)} className="zt-rule-link ml-auto mt-12 flex w-36 text-lg">View more <ArrowUpRight className="h-4 w-4" /></Link>
              </div>
            ) : null}
            <aside className="max-w-md">
              <h2 className="text-[1.9rem] font-semibold leading-none">Subscribe to our<span className="mt-1 block text-[3.2rem] font-bold leading-none">Newsletter</span></h2>
              <div className="mt-6"><EditableSubscribeForm variant="inline" /></div>
            </aside>
          </div>
        </section>
      </main>
    </EditableSiteShell>
  )
}

function Photos({ photos, title, className }: { photos: string[]; title: string; className: string }) {
  const [first, ...rest] = photos.slice(0, 9)
  return (
    <section className={className}>
      <h2 className="sr-only">Photos</h2>
      <div className="grid grid-cols-2 gap-3 sm:gap-4">
        {[first, ...rest].map((url, index) => (
          <a key={url} href={url} target="_blank" rel="noreferrer" aria-label={`Open photo ${index + 1} of ${title}`} className={`relative block overflow-hidden bg-[var(--slot4-cream)] ${index === 0 ? 'col-span-2 aspect-[3/2]' : 'aspect-[4/3]'}`}>
            <EditablePostImage src={url} alt={`${title}, photo ${index + 1}`} sizes={index === 0 ? '(min-width: 1024px) 896px, 100vw' : '(min-width: 1024px) 440px, 50vw'} fit={index === 0 ? 'contain' : 'cover'} />
          </a>
        ))}
      </div>
    </section>
  )
}

/** Yellow record card. Only fields the backend actually supplied are shown. */
function FactCard({ task, post, file }: { task: TaskKey; post: SitePost; file: string }) {
  const phone = getField(post, ['phone', 'telephone', 'mobile'])
  const email = getField(post, ['email'])
  const website = getWebsite(post) === file ? '' : getWebsite(post)
  const address = getField(post, ['address', 'location', 'city'])
  const place = getLocation(post)
  const category = getCategoryLabel(post)
  const author = post.authorName && post.authorName !== post.title ? post.authorName : ''
  const price = task === 'classified' ? getField(post, ['price', 'amount', 'budget']) : ''
  const picture = task === 'pdf' ? getPostGallery(post)[0] : getPostLogo(post)
  const round = 'flex h-11 w-11 items-center justify-center rounded-full bg-[var(--slot4-cream)] transition hover:bg-white'
  const cell = 'min-w-0 break-words text-xl font-medium leading-tight tracking-[-0.02em]'

  return (
    <aside aria-label="Details" className="self-start bg-[#fff1c6] p-6 sm:p-8">
      <div className="flex items-start justify-between gap-4">
        <div className="relative h-24 min-w-0 flex-1 overflow-hidden"><EditablePostImage src={picture} alt="" sizes="260px" fit="contain" className="object-left mix-blend-multiply" /></div>
        <div className="flex shrink-0 gap-2">
          {phone ? <a href={`tel:${phone.replace(/[^\d+]/g, '')}`} aria-label={`Call ${phone}`} className={round}><Phone className="h-[18px] w-[18px]" /></a> : null}
          {email ? <a href={`mailto:${email}`} aria-label={`Email ${email}`} className={round}><Mail className="h-[18px] w-[18px]" /></a> : null}
          {website ? <a href={website} target="_blank" rel="nofollow noopener noreferrer" aria-label="Visit website" className={round}><Globe className="h-[18px] w-[18px]" /></a> : null}
        </div>
      </div>
      {place ? <p className="mt-5 flex items-center gap-3 text-base"><span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[var(--slot4-cream)]"><MapPin className="h-4 w-4" aria-hidden /></span><span className="min-w-0 break-words">{place}</span></p> : null}
      <dl className="mt-8 grid grid-cols-2 gap-x-5 gap-y-7 [&_dt]:mb-1 [&_dt]:text-base [&_dt]:text-[#6b5a4c]">
        <div className="col-span-2 min-w-0"><dt>{task === 'listing' ? 'Company name' : 'Title'}</dt><dd className={`${cell} line-clamp-3`}>{post.title}</dd></div>
        {category ? <div className="min-w-0"><dt>{task === 'listing' ? 'Sector' : 'Category'}</dt><dd className={cell}>{category}</dd></div> : null}
        {file ? <div><dt>Format</dt><dd className={cell}>PDF</dd></div> : null}
        {price ? <div><dt>Price</dt><dd className={cell}>{price}</dd></div> : null}
        {phone ? <div className="min-w-0"><dt>Phone</dt><dd className={cell}>{phone}</dd></div> : null}
        {author ? <div className="col-span-2 min-w-0"><dt>Published by</dt><dd className={cell}>{author}</dd></div> : null}
        {email ? <div className="col-span-2 min-w-0"><dt>Email</dt><dd className={cell}>{email}</dd></div> : null}
        {address && address !== place ? <div className="col-span-2 min-w-0"><dt>Address</dt><dd className="break-words text-base leading-snug">{address}</dd></div> : null}
      </dl>
      {file ? <a href={file} target="_blank" rel="noopener noreferrer" className="zt-fill-gradient mt-9 flex h-13 items-center justify-center gap-2 rounded-full px-6 text-base font-semibold transition hover:brightness-105 active:scale-[0.98]">Download PDF <Download className="h-4 w-4" /></a> : null}
      {website ? <a href={website} target="_blank" rel="nofollow noopener noreferrer" className="zt-fill-gradient mt-9 flex h-13 items-center justify-center gap-2 rounded-full px-6 text-base font-semibold transition hover:brightness-105 active:scale-[0.98]">Visit website <ArrowUpRight className="h-4 w-4" /></a> : null}
    </aside>
  )
}
