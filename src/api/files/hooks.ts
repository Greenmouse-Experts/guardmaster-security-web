import { useMutation, useQuery } from '@tanstack/react-query'
import { confirmUpload, getFileAccessUrl, presignRegistrationResume, presignUpload, uploadFile } from './api'
import { fileKeys } from './keys'
import type { PresignUploadRequest } from './types'

export function usePresignUpload() {
  return useMutation({ mutationFn: (body: PresignUploadRequest) => presignUpload(body) })
}

export function usePresignRegistrationResume() {
  return useMutation({ mutationFn: (body: PresignUploadRequest) => presignRegistrationResume(body) })
}

export function useConfirmUpload() {
  return useMutation({ mutationFn: (fileId: string) => confirmUpload(fileId) })
}

export function useUploadFile() {
  return useMutation({
    mutationFn: (args: { file: File; purpose?: string; registrationResume?: boolean }) =>
      uploadFile(args.file, args),
  })
}

export function useFileAccessUrl(fileId: string, enabled = true) {
  return useQuery({
    queryKey: fileKeys.accessUrl(fileId),
    queryFn: () => getFileAccessUrl(fileId),
    enabled: enabled && Boolean(fileId),
    staleTime: 30_000,
  })
}
