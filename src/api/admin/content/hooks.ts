import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { createCmsAffiliations, createCmsBlogs, createCmsFaqs, createServices, deleteCmsFaqsById, getCmsAffiliations, getCmsBlogs, getCmsFaqs, listServices, setCmsSiteInfo, updateCmsAffiliationsById, updateCmsBlogsById, updateCmsFaqsById, updateServicesById, updateServicesByIdStatus } from './api'
import { adminContentKeys } from './keys'
import type { ListServicesSearch } from './types'

export function useUpdateServicesByIdStatus() {
  const queryClient = useQueryClient()
  return useMutation({ mutationFn: (args: Parameters<typeof updateServicesByIdStatus>[0]) => updateServicesByIdStatus(args), onSuccess: (_data, vars) => { queryClient.invalidateQueries({ queryKey: adminContentKeys.services.lists() }); queryClient.invalidateQueries({ queryKey: adminContentKeys.services.detail(vars.id) }) } })
}

export function useUpdateServicesById() {
  const queryClient = useQueryClient()
  return useMutation({ mutationFn: (args: Parameters<typeof updateServicesById>[0]) => updateServicesById(args), onSuccess: (_data, vars) => { queryClient.invalidateQueries({ queryKey: adminContentKeys.services.lists() }); queryClient.invalidateQueries({ queryKey: adminContentKeys.services.detail(vars.id) }) } })
}

export function useListServices(params: ListServicesSearch = {}) {
  return useQuery({ queryKey: adminContentKeys.services.list(params), queryFn: () => listServices(params) })
}

export function useCreateServices() {
  const queryClient = useQueryClient()
  return useMutation({ mutationFn: (args: Parameters<typeof createServices>[0]) => createServices(args), onSuccess: () => { queryClient.invalidateQueries({ queryKey: adminContentKeys.services.lists() }) } })
}

export function useUpdateCmsFaqsById() {
  const queryClient = useQueryClient()
  return useMutation({ mutationFn: (args: Parameters<typeof updateCmsFaqsById>[0]) => updateCmsFaqsById(args), onSuccess: (_data, vars) => { queryClient.invalidateQueries({ queryKey: adminContentKeys.faqs.lists() }); queryClient.invalidateQueries({ queryKey: adminContentKeys.faqs.detail(vars.id) }) } })
}

export function useDeleteCmsFaqsById() {
  const queryClient = useQueryClient()
  return useMutation({ mutationFn: (args: Parameters<typeof deleteCmsFaqsById>[0]) => deleteCmsFaqsById(args), onSuccess: (_data, vars) => { queryClient.invalidateQueries({ queryKey: adminContentKeys.faqs.lists() }); queryClient.invalidateQueries({ queryKey: adminContentKeys.faqs.detail(vars.id) }) } })
}

export function useGetCmsFaqs() {
  return useQuery({ queryKey: adminContentKeys.faqs.all, queryFn: () => getCmsFaqs() })
}

export function useCreateCmsFaqs() {
  const queryClient = useQueryClient()
  return useMutation({ mutationFn: (args: Parameters<typeof createCmsFaqs>[0]) => createCmsFaqs(args), onSuccess: () => { queryClient.invalidateQueries({ queryKey: adminContentKeys.faqs.lists() }) } })
}

export function useUpdateCmsBlogsById() {
  const queryClient = useQueryClient()
  return useMutation({ mutationFn: (args: Parameters<typeof updateCmsBlogsById>[0]) => updateCmsBlogsById(args), onSuccess: (_data, vars) => { queryClient.invalidateQueries({ queryKey: adminContentKeys.blogs.lists() }); queryClient.invalidateQueries({ queryKey: adminContentKeys.blogs.detail(vars.id) }) } })
}

export function useGetCmsBlogs() {
  return useQuery({ queryKey: adminContentKeys.blogs.all, queryFn: () => getCmsBlogs() })
}

export function useCreateCmsBlogs() {
  const queryClient = useQueryClient()
  return useMutation({ mutationFn: (args: Parameters<typeof createCmsBlogs>[0]) => createCmsBlogs(args), onSuccess: () => { queryClient.invalidateQueries({ queryKey: adminContentKeys.blogs.lists() }) } })
}

export function useUpdateCmsAffiliationsById() {
  const queryClient = useQueryClient()
  return useMutation({ mutationFn: (args: Parameters<typeof updateCmsAffiliationsById>[0]) => updateCmsAffiliationsById(args), onSuccess: (_data, vars) => { queryClient.invalidateQueries({ queryKey: adminContentKeys.affiliations.lists() }); queryClient.invalidateQueries({ queryKey: adminContentKeys.affiliations.detail(vars.id) }) } })
}

export function useGetCmsAffiliations() {
  return useQuery({ queryKey: adminContentKeys.affiliations.all, queryFn: () => getCmsAffiliations() })
}

export function useCreateCmsAffiliations() {
  const queryClient = useQueryClient()
  return useMutation({ mutationFn: (args: Parameters<typeof createCmsAffiliations>[0]) => createCmsAffiliations(args), onSuccess: () => { queryClient.invalidateQueries({ queryKey: adminContentKeys.affiliations.lists() }) } })
}

export function useSetCmsSiteInfo() {
  const queryClient = useQueryClient()
  return useMutation({ mutationFn: (args: Parameters<typeof setCmsSiteInfo>[0]) => setCmsSiteInfo(args), onSuccess: () => { queryClient.invalidateQueries({ queryKey: adminContentKeys.siteInfo.lists() }) } })
}
