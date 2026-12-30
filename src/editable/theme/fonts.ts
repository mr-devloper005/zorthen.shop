import { Inter_Tight } from 'next/font/google'

// Self-hosted at build time. The site CSP only allows styles and fonts from
// 'self', so a Google Fonts @import would be blocked in the browser.
export const siteFont = Inter_Tight({
  subsets: ['latin', 'latin-ext'],
  display: 'swap',
  variable: '--font-site',
})
