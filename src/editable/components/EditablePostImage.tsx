'use client'

import { useCallback, useState } from 'react'
import Image from 'next/image'
import { EditableLogoMark } from '@/editable/components/EditableLogoMark'

/**
 * Fills its (relative) parent with the post image. If the optimizer cannot
 * process the file it retries the original URL, then falls back to a branded
 * panel, which is also what posts without any image show.
 */
export function EditablePostImage({ src, alt, sizes, priority = false, fit = 'cover', className = '' }: { src?: string; alt: string; sizes: string; priority?: boolean; fit?: 'cover' | 'contain'; className?: string }) {
  const [attempt, setAttempt] = useState(0)
  const fail = useCallback(() => setAttempt((value) => value + 1), [])
  // An image can fail before hydration, in which case onError never fires.
  const check = useCallback((node: HTMLImageElement | null) => {
    if (node?.complete && node.currentSrc && node.naturalWidth === 0) fail()
  }, [fail])

  if (!src || attempt > 1) {
    return (
      <span className="absolute inset-0 flex items-center justify-center bg-[var(--slot4-warm)] text-[#f3d98b]">
        <EditableLogoMark tone="faint" className="h-1/2 max-h-48 w-1/2" />
      </span>
    )
  }
  return (
    <Image
      key={attempt}
      ref={check}
      src={src}
      alt={alt}
      fill
      sizes={sizes}
      unoptimized={attempt === 1}
      onError={fail}
      {...(priority ? { loading: 'eager' as const, fetchPriority: 'high' as const } : {})}
      className={`${fit === 'cover' ? 'object-cover' : 'object-contain'} ${className}`}
    />
  )
}
