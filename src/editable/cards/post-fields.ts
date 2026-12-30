import { CATEGORY_OPTIONS, normalizeCategory } from '@/lib/categories'
import { getTaskConfig, type TaskKey } from '@/lib/site-config'
import type { SitePost } from '@/lib/site-connector'
import { toPlainText } from '@/editable/cards/PostCards'

/* Read-only helpers for the loosely typed post payload. */

export const getContent = (post: SitePost): Record<string, unknown> =>
  post.content && typeof post.content === 'object' ? (post.content as Record<string, unknown>) : {}

const asText = (value: unknown) => (typeof value === 'string' ? value.trim() : '')
const isImageUrl = (value: unknown): value is string => typeof value === 'string' && (value.startsWith('/') || /^https?:\/\//i.test(value))

export function getField(post: SitePost, keys: string[]) {
  const content = getContent(post)
  for (const key of keys) {
    const value = asText(content[key])
    if (value) return value
  }
  return ''
}

/** Every distinct image on the post, gallery first. */
export function getPostGallery(post: SitePost): string[] {
  const content = getContent(post)
  const images = Array.isArray(content.images) ? content.images : []
  const media = Array.isArray(post.media) ? post.media.map((item) => item?.url) : []
  const single = ['featuredImage', 'image', 'thumbnail', 'avatar', 'logo'].map((key) => asText(content[key]))
  return Array.from(new Set([...images, ...media, ...single].filter(isImageUrl)))
}

export const getPostLogo = (post: SitePost) => {
  const logo = getField(post, ['logo', 'avatar', 'featuredImage', 'image'])
  return isImageUrl(logo) ? logo : getPostGallery(post)[0] || ''
}

export function getCategoryLabel(post: SitePost) {
  const raw = asText(getContent(post).category)
  if (!raw) return ''
  const slug = normalizeCategory(raw)
  return CATEGORY_OPTIONS.find((item) => item.slug === slug)?.name || raw
}

export function getSummary(post: SitePost, limit = 160) {
  const content = getContent(post)
  const text = toPlainText(asText(content.description) || post.summary || asText(content.excerpt) || asText(content.body))
  return text.length > limit ? `${text.slice(0, limit).replace(/\s+\S*$/, '')}…` : text
}

export const getLocation = (post: SitePost) => getField(post, ['location', 'city', 'address'])

export function getWebsite(post: SitePost) {
  const value = getField(post, ['website', 'url', 'link'])
  if (!value) return ''
  if (/^https?:\/\//i.test(value)) return value
  return /^[\w-]+(\.[\w-]+)+([/?#].*)?$/.test(value) ? `https://${value}` : ''
}

export const taskRoute = (task: TaskKey) => getTaskConfig(task)?.route || `/${task}`
export const detailHref = (task: TaskKey, post: SitePost) => `${taskRoute(task)}/${encodeURIComponent(post.slug)}`
