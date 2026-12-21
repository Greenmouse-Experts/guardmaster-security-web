import { apiClient } from '../../client'
import { cleanParams, unwrapList, type NormalizedList } from '../../params'
import type { MutationResponse } from '../../types'
import type { CreateCmsAffiliationsRequest, CreateCmsBlogsRequest, CreateCmsFaqsRequest, CreateServicesRequest, ListServicesSearch, SetCmsSiteInfoRequest, UpdateCmsAffiliationsByIdRequest, UpdateCmsBlogsByIdRequest, UpdateCmsFaqsByIdRequest, UpdateServicesByIdRequest, UpdateServicesByIdStatusRequest } from './types'

export async function updateServicesByIdStatus(args: { id: string; body: UpdateServicesByIdStatusRequest }) {
  const { id, body } = args;
  const { data } = await apiClient.patch<any>(`/api/v1/admin/services/${id}/status`, body)
  return data as MutationResponse
}

export async function updateServicesById(args: { id: string; body: UpdateServicesByIdRequest }) {
  const { id, body } = args;
  const { data } = await apiClient.patch<any>(`/api/v1/admin/services/${id}`, body)
  return data as MutationResponse
}

export async function listServices(params: ListServicesSearch = {}) {
  
  const { data } = await apiClient.get<any>(`/api/v1/admin/services` , { params: cleanParams(params) })
  return unwrapList<Record<string, unknown>>(data) as NormalizedList<Record<string, unknown>>
}

export async function createServices(args: { body: CreateServicesRequest }) {
  const { body } = args;
  const { data } = await apiClient.post<any>(`/api/v1/admin/services`, body)
  return data as MutationResponse
}

export async function updateCmsFaqsById(args: { id: string; body: UpdateCmsFaqsByIdRequest }) {
  const { id, body } = args;
  const { data } = await apiClient.patch<any>(`/api/v1/admin/cms/faqs/${id}`, body)
  return data as MutationResponse
}

export async function deleteCmsFaqsById(args: { id: string }) {
  const { id } = args;
  const { data } = await apiClient.delete<any>(`/api/v1/admin/cms/faqs/${id}`)
  return data as MutationResponse
}

export async function getCmsFaqs() {
  
  const { data } = await apiClient.get<any>(`/api/v1/admin/cms/faqs`)
  return data as Record<string, unknown>
}

export async function createCmsFaqs(args: { body: CreateCmsFaqsRequest }) {
  const { body } = args;
  const { data } = await apiClient.post<any>(`/api/v1/admin/cms/faqs`, body)
  return data as MutationResponse
}

export async function updateCmsBlogsById(args: { id: string; body: UpdateCmsBlogsByIdRequest }) {
  const { id, body } = args;
  const { data } = await apiClient.patch<any>(`/api/v1/admin/cms/blogs/${id}`, body)
  return data as MutationResponse
}

export async function getCmsBlogs() {
  
  const { data } = await apiClient.get<any>(`/api/v1/admin/cms/blogs`)
  return data as Record<string, unknown>
}

export async function createCmsBlogs(args: { body: CreateCmsBlogsRequest }) {
  const { body } = args;
  const { data } = await apiClient.post<any>(`/api/v1/admin/cms/blogs`, body)
  return data as MutationResponse
}

export async function updateCmsAffiliationsById(args: { id: string; body: UpdateCmsAffiliationsByIdRequest }) {
  const { id, body } = args;
  const { data } = await apiClient.patch<any>(`/api/v1/admin/cms/affiliations/${id}`, body)
  return data as MutationResponse
}

export async function getCmsAffiliations() {
  
  const { data } = await apiClient.get<any>(`/api/v1/admin/cms/affiliations`)
  return data as Record<string, unknown>
}

export async function createCmsAffiliations(args: { body: CreateCmsAffiliationsRequest }) {
  const { body } = args;
  const { data } = await apiClient.post<any>(`/api/v1/admin/cms/affiliations`, body)
  return data as MutationResponse
}

export async function setCmsSiteInfo(args: { body: SetCmsSiteInfoRequest }) {
  const { body } = args;
  const { data } = await apiClient.put<any>(`/api/v1/admin/cms/site-info`, body)
  return data as MutationResponse
}
