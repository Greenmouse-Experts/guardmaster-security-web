import { apiClient } from '../client'
import { cleanParams, unwrapList } from '../params'
import type { PaginatedResponse } from '../types'
import type { PublicBlog, PublicFaq, PublicFaqsSearch, PublicService, PublicSiteInfo } from './types'

const BASE = '/api/v1/public'

export async function listPublicServices() {
  const { data } = await apiClient.get<PaginatedResponse<PublicService> | PublicService[]>(`${BASE}/services`)
  return unwrapList<PublicService>(data)
}

export async function getPublicService(slug: string) {
  const { data } = await apiClient.get<PublicService>(`${BASE}/services/${slug}`)
  return data
}

export async function listPublicBlogs() {
  const { data } = await apiClient.get<PaginatedResponse<PublicBlog> | PublicBlog[]>(`${BASE}/blogs`)
  return unwrapList<PublicBlog>(data)
}

export async function getPublicBlog(slug: string) {
  const { data } = await apiClient.get<PublicBlog>(`${BASE}/blogs/${slug}`)
  return data
}

export async function listPublicFaqs(params: PublicFaqsSearch = {}) {
  const { data } = await apiClient.get<PaginatedResponse<PublicFaq> | PublicFaq[]>(`${BASE}/faqs`, {
    params: cleanParams(params),
  })
  return unwrapList<PublicFaq>(data)
}

export async function getPublicSiteInfo() {
  const { data } = await apiClient.get<PublicSiteInfo>(`${BASE}/site-info`)
  return data
}
