import { slot4BrandConfig } from '@/editable/theme/brand.config'

export const globalContent = {
  site: {
    name: slot4BrandConfig.siteName,
    tagline: slot4BrandConfig.tagline || 'Documents and business listings',
    domain: slot4BrandConfig.domain,
    baseUrl: slot4BrandConfig.baseUrl,
  },
  nav: {
    tagline: 'Documents and business listings',
    primaryLinks: [
      { label: 'Documents', href: '/pdf' },
      { label: 'Businesses', href: '/listing' },
      { label: 'Contact', href: '/contact' },
    ],
    actions: {
      primary: { label: 'Subscribe', href: '#subscribe' },
      secondary: { label: 'Submit content', href: '/create' },
    },
  },
  footer: {
    tagline: 'Documents and business listings',
    description: 'Published documents and business listings in one place.',
    subscribeNote: 'Leave your email to hear about new documents and businesses.',
    columns: [
      {
        title: 'Browse',
        links: [
          { label: 'Home', href: '/' },
          { label: 'Documents', href: '/pdf' },
          { label: 'Businesses', href: '/listing' },
          { label: 'Search', href: '/search' },
        ],
      },
      {
        title: 'Site',
        links: [
          { label: 'About', href: '/about' },
          { label: 'Contact', href: '/contact' },
          { label: 'Submit', href: '/create' },
          { label: 'Log in', href: '/login' },
        ],
      },
    ],
    bottomNote: '',
  },
  commonLabels: {
    readMore: 'Read more',
    viewAll: 'View all',
    explore: 'Explore',
    latest: 'Latest',
    related: 'Related',
    published: 'Published',
  },
} as const
