export const siteConfig = {
  title: 'Minimal Blog',
  description: 'Fast, minimal, static-first writing.',
  author: 'rebizzz',
  socials: [
    { label: 'GitHub', href: 'https://github.com/rebizzz' },
    { label: 'X', href: 'https://x.com/yourhandle' },
    { label: 'YouTube', href: 'https://youtube.com/@yourhandle' },
    { label: 'RSS', href: '/rss.xml' },
  ],
  analytics: {
    /** Set PUBLIC_COUNTER_API_URL to your deployed workers/visitor-counter.ts URL. */
    counterApiUrl: import.meta.env.PUBLIC_COUNTER_API_URL ?? '',
  },
} as const;
