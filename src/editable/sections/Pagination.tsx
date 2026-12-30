import Link from 'next/link'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import type { SiteFeedPagination } from '@/lib/site-connector'

export function Pagination({ pagination, shown, hrefFor }: { pagination: SiteFeedPagination; shown: number; hrefFor: (page: number) => string }) {
  const { page, limit, total, totalPages } = pagination
  const first = (page - 1) * limit + 1
  const near = [page - 1, page, page + 1].filter((item) => item >= 1 && item <= totalPages)
  const pages = Array.from(new Set([1, ...near, totalPages])).filter((item) => item >= 1).sort((a, b) => a - b)
  const step = 'inline-flex min-w-32 items-center gap-4 border-b py-2.5'
  return (
    <div className="mt-14 flex flex-col gap-8 text-lg sm:flex-row sm:items-center sm:justify-between">
      {totalPages > 1 ? (
        <nav aria-label="Pages" className="flex flex-wrap items-center gap-x-6 gap-y-4">
          {pagination.hasPrevPage
            ? <Link href={hrefFor(page - 1)} rel="prev" className={`${step} border-current`}><ArrowLeft className="h-5 w-5" /> Previous</Link>
            : <span aria-disabled="true" className={`${step} border-[#c9c2bb] text-[#85796f]`}><ArrowLeft className="h-5 w-5" /> Previous</span>}
          <span className="flex items-center gap-1">
            {pages.map((item, index) => (
              <span key={item} className="flex items-center gap-1">
                {index > 0 && item - pages[index - 1] > 1 ? <span aria-hidden className="px-1">…</span> : null}
                <Link href={hrefFor(item)} aria-label={`Page ${item}`} aria-current={item === page ? 'page' : undefined} className="flex h-11 min-w-9 items-center justify-center text-[var(--slot4-muted-text)] hover:text-[var(--slot4-page-text)] aria-[current=page]:font-semibold aria-[current=page]:text-[var(--slot4-page-text)]">{item}</Link>
              </span>
            ))}
          </span>
          {pagination.hasNextPage
            ? <Link href={hrefFor(page + 1)} rel="next" className={`${step} justify-end border-current`}>Next <ArrowRight className="h-5 w-5" /></Link>
            : <span aria-disabled="true" className={`${step} justify-end border-[#c9c2bb] text-[#85796f]`}>Next <ArrowRight className="h-5 w-5" /></span>}
        </nav>
      ) : <span />}
      {shown ? <p>Items <strong>{first}</strong> to <strong>{first + shown - 1}</strong> of <strong>{Math.max(total, first + shown - 1)}</strong></p> : null}
    </div>
  )
}
