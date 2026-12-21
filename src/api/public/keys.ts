import type { PublicFaqsSearch } from './types'

export const publicKeys = {
  all: ['public'] as const,
  services: () => [...publicKeys.all, 'services'] as const,
  service: (slug: string) => [...publicKeys.services(), slug] as const,
  blogs: () => [...publicKeys.all, 'blogs'] as const,
  blog: (slug: string) => [...publicKeys.blogs(), slug] as const,
  faqs: (params: PublicFaqsSearch) => [...publicKeys.all, 'faqs', params] as const,
  siteInfo: () => [...publicKeys.all, 'site-info'] as const,
}
