import { slot4BrandConfig } from '@/editable/theme/brand.config'

export const pagesContent = {
  home: {
    metadata: {
      title: 'Documents and business listings',
      description: 'Read and download published PDF documents, and find businesses with contact details, locations and websites.',
      openGraphTitle: 'Documents and business listings',
      openGraphDescription: 'Published PDF documents and business listings in one place.',
      keywords: ['pdf documents', 'business listings', 'business directory', 'pdf library'],
    },
    hero: {
      title: 'Documents and businesses in one place',
      description: 'Read published PDFs and find businesses with their contact details, location and website.',
    },
    intro: {
      paragraphs: ['Read published PDFs and find businesses with their contact details, location and website.'],
    },
    empty: {
      title: 'Nothing published yet',
      description: 'New documents and businesses appear here as soon as they are published.',
    },
  },
  about: {
    title: `About ${slot4BrandConfig.siteName}`,
    description: `${slot4BrandConfig.siteName} publishes two things: PDF documents and business listings.`,
    sections: [
      {
        title: 'Documents',
        description: 'Each document has its own page with a description, a preview where the file allows it, and a download link.',
        link: { label: 'Browse documents', href: '/pdf' },
      },
      {
        title: 'Businesses',
        description: 'Each listing shows what the business has provided: phone, email, address, website, photos and a map.',
        link: { label: 'Browse businesses', href: '/listing' },
      },
      {
        title: 'Your own content',
        description: 'Send a document or a business listing through the submission form. It goes to the team for review.',
        link: { label: 'Submit content', href: '/create' },
      },
    ],
  },
  contact: {
    title: 'Contact',
    description: 'Ask a question, correct a listing, or tell us about a problem with a document.',
    formTitle: 'Send a message',
  },
  search: {
    metadata: {
      title: 'Search',
      description: 'Search published documents and business listings.',
    },
    hero: {
      title: 'Search',
      description: 'Look through every published document and business.',
      placeholder: 'Name, topic or place',
    },
    resultsTitle: 'Latest posts',
  },
  create: {
    metadata: {
      title: 'Submit content',
      description: 'Send a document or business listing for review.',
    },
    locked: {
      title: 'Submit content',
      description: 'Log in or create an account first, so we know who the submission is from.',
    },
    hero: {
      title: 'Submit content',
      description: 'Send a document or a business listing. The team reviews it before it is published.',
    },
    formTitle: 'Your submission',
    submitLabel: 'Send for review',
    successTitle: 'Your submission was sent for review.',
  },
  auth: {
    login: {
      metadataDescription: 'Log in to submit content.',
      title: 'Log in',
      description: 'Accounts are saved in this browser. Use the one where you signed up.',
      submitLabel: 'Log in',
      noAccount: 'No account in this browser matches that email and password. Check them, or sign up first.',
      success: 'You are logged in.',
      createCta: 'Create an account',
    },
    signup: {
      metadataDescription: 'Create an account to submit content.',
      title: 'Sign up',
      description: 'Your account is saved in this browser only. Choose a password you do not use anywhere else.',
      submitLabel: 'Create account',
      passwordShort: 'Use at least 4 characters for the password.',
      success: 'Your account is ready.',
      loginCta: 'Log in',
    },
  },
  detailPages: {
    article: {
      relatedTitle: 'Related articles',
      fallbackTitle: 'Article details',
    },
    listing: {
      relatedTitle: 'Related listings',
      fallbackTitle: 'Listing details',
    },
    image: {
      relatedTitle: 'Related visuals',
      fallbackTitle: 'Image details',
    },
    profile: {
      relatedTitle: 'Suggested articles',
      fallbackDescription: 'Profile details will appear here once available.',
      visitButton: 'Visit Official Site',
    },
  },
} as const
