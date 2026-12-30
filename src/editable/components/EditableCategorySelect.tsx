'use client'

import { ChevronDown } from 'lucide-react'

/** Applies on change; the button keeps it usable without JavaScript. */
export function CategorySelect({ basePath, category, options }: { basePath: string; category: string; options: Array<{ name: string; slug: string }> }) {
  return (
    <form action={basePath} className="flex items-center gap-4">
      <label className="relative flex min-w-0 flex-1 items-center border-b border-[#8f7d66] md:w-72 md:flex-none">
        <span className="sr-only">Category</span>
        <select name="category" defaultValue={category} onChange={(event) => event.currentTarget.form?.requestSubmit()} className="h-11 w-full min-w-0 appearance-none bg-transparent pr-8 text-base font-medium">
          <option value="all">All categories</option>
          {options.map((item) => <option key={item.slug} value={item.slug}>{item.name}</option>)}
        </select>
        <ChevronDown aria-hidden className="pointer-events-none absolute right-1 h-4 w-4" />
      </label>
      <noscript><button className="h-11 underline underline-offset-4">Apply</button></noscript>
    </form>
  )
}
