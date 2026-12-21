import { useQuery } from '@tanstack/react-query'
import { getPublicBlog, getPublicService, getPublicSiteInfo, listPublicBlogs, listPublicFaqs, listPublicServices } from './api'
import { publicKeys } from './keys'
import type { PublicFaqsSearch } from './types'

export function usePublicServices() {
  return useQuery({
    queryKey: publicKeys.services(),
    queryFn: listPublicServices,
  })
}

export function usePublicService(slug: string) {
  return useQuery({
    queryKey: publicKeys.service(slug),
    queryFn: () => getPublicService(slug),
    enabled: Boolean(slug),
  })
}

export function usePublicBlogs() {
  return useQuery({
    queryKey: publicKeys.blogs(),
    queryFn: listPublicBlogs,
  })
}

export function usePublicBlog(slug: string) {
  return useQuery({
    queryKey: publicKeys.blog(slug),
    queryFn: () => getPublicBlog(slug),
    enabled: Boolean(slug),
  })
}

export function usePublicFaqs(params: PublicFaqsSearch = {}) {
  return useQuery({
    queryKey: publicKeys.faqs(params),
    queryFn: () => listPublicFaqs(params),
  })
}

export function usePublicSiteInfo() {
  return useQuery({
    queryKey: publicKeys.siteInfo(),
    queryFn: getPublicSiteInfo,
  })
}
