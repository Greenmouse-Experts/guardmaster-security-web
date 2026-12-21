const base = ['admin/content'] as const

export const adminContentKeys = {
  all: base,
  affiliations: {
    all: [...base, 'affiliations'] as const,
    lists: () => [...adminContentKeys.affiliations.all, 'list'] as const,
    list: (params?: unknown) => [...adminContentKeys.affiliations.lists(), params] as const,
    details: () => [...adminContentKeys.affiliations.all, 'detail'] as const,
    detail: (id: string) => [...adminContentKeys.affiliations.details(), id] as const,
  },
  blogs: {
    all: [...base, 'blogs'] as const,
    lists: () => [...adminContentKeys.blogs.all, 'list'] as const,
    list: (params?: unknown) => [...adminContentKeys.blogs.lists(), params] as const,
    details: () => [...adminContentKeys.blogs.all, 'detail'] as const,
    detail: (id: string) => [...adminContentKeys.blogs.details(), id] as const,
  },
  faqs: {
    all: [...base, 'faqs'] as const,
    lists: () => [...adminContentKeys.faqs.all, 'list'] as const,
    list: (params?: unknown) => [...adminContentKeys.faqs.lists(), params] as const,
    details: () => [...adminContentKeys.faqs.all, 'detail'] as const,
    detail: (id: string) => [...adminContentKeys.faqs.details(), id] as const,
  },
  services: {
    all: [...base, 'services'] as const,
    lists: () => [...adminContentKeys.services.all, 'list'] as const,
    list: (params?: unknown) => [...adminContentKeys.services.lists(), params] as const,
    details: () => [...adminContentKeys.services.all, 'detail'] as const,
    detail: (id: string) => [...adminContentKeys.services.details(), id] as const,
  },
  siteInfo: {
    all: [...base, 'site-info'] as const,
    lists: () => [...adminContentKeys.siteInfo.all, 'list'] as const,
    list: (params?: unknown) => [...adminContentKeys.siteInfo.lists(), params] as const,
    details: () => [...adminContentKeys.siteInfo.all, 'detail'] as const,
    detail: (id: string) => [...adminContentKeys.siteInfo.details(), id] as const,
  },
}
