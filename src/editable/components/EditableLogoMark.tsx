import { useId } from 'react'

/** The Zorthen "Z" ribbon. public/logo.svg and the favicons use the same paths. */
export function EditableLogoMark({ className = '', tone = 'color', title }: { className?: string; tone?: 'color' | 'mono' | 'faint'; title?: string }) {
  const id = useId()
  const fill = tone === 'faint' ? 'currentColor' : `url(#${id})`
  const stops = tone === 'mono' ? ['#d6d3cc', '#9d9a93'] : ['#e5341a', '#fbb216']
  return (
    <svg viewBox="-31 0 152 120" className={className} role={title ? 'img' : undefined} aria-hidden={title ? undefined : true} aria-label={title}>
      {tone === 'faint' ? null : (
        <defs>
          <linearGradient id={id} x1="0" y1="60" x2="120" y2="40" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor={stops[0]} />
            <stop offset="1" stopColor={stops[1]} />
          </linearGradient>
        </defs>
      )}
      <g fill={fill} transform="skewX(-14)">
        <path d="M14 0H120V18Q120 32 106 32H0V14Q0 0 14 0Z" />
        <path d="M60 38H116L60 82H4Z" />
        <path d="M14 88H120V106Q120 120 106 120H0V102Q0 88 14 88Z" />
      </g>
    </svg>
  )
}
