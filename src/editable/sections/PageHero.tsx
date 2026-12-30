import type { ReactNode } from 'react'

/** Cream masthead shared by every inner page. `band` is the yellow strip below it. */
export function PageHero({ title, description, band }: { title: string; description?: string; band?: ReactNode }) {
  return (
    <header className="bg-gradient-to-b from-[var(--slot4-cream)] from-60% to-[var(--slot4-warm)]">
      <div className="zt-wrap flex flex-col gap-6 pb-12 pt-10 sm:pt-14 xl:min-h-[21.5rem] xl:flex-row xl:items-start xl:justify-between xl:gap-12 xl:pt-[8.25rem]">
        <h1 className="zt-beside-logo break-words text-[clamp(3rem,7vw,5.9rem)] font-bold leading-[0.95]">{title}</h1>
        {description ? <p className="max-w-md text-lg leading-snug text-[var(--slot4-muted-text)] xl:mt-3 xl:w-72 xl:shrink-0">{description}</p> : null}
      </div>
      {band ? <div className="bg-[var(--slot4-warm)]"><div className="zt-wrap py-5">{band}</div></div> : null}
    </header>
  )
}
