import axios from 'axios'
import { apiClient } from '../client'
import type { AccessUrlResponse, ConfirmUploadResponse, PresignResponse, PresignUploadRequest } from './types'

const BASE = '/api/v1/files'

export function pickUploadUrl(res: PresignResponse | undefined): string | undefined {
  if (!res) return undefined
  return res.uploadUrl ?? res.presignedUrl ?? res.url
}

export function pickFileId(res: PresignResponse | ConfirmUploadResponse | undefined): string | undefined {
  if (!res) return undefined
  return res.fileId ?? res.id
}

/** Authenticated presigned upload URL (e.g. purpose `SERVICE_IMAGE`). */
export async function presignUpload(body: PresignUploadRequest) {
  const { data } = await apiClient.post<PresignResponse>(`${BASE}/presign-upload`, body)
  return data
}

/** Public presigned URL for a Stage-1 guard registration résumé (pre-account). */
export async function presignRegistrationResume(body: PresignUploadRequest) {
  const { data } = await apiClient.post<PresignResponse>(`${BASE}/presign-registration-resume`, body)
  return data
}

/** PUT the file bytes directly to the presigned R2 URL (no auth header). */
export async function uploadToPresignedUrl(uploadUrl: string, file: File) {
  await axios.put(uploadUrl, file, {
    headers: { 'Content-Type': file.type || 'application/octet-stream' },
    timeout: 60_000,
  })
}

export async function confirmUpload(fileId: string) {
  const { data } = await apiClient.post<ConfirmUploadResponse>(`${BASE}/${fileId}/confirm`)
  return data
}

/** Short-lived (60s) RBAC-checked download URL. Access is audit-logged. */
export async function getFileAccessUrl(fileId: string) {
  const { data } = await apiClient.get<AccessUrlResponse>(`${BASE}/${fileId}/access-url`)
  return data
}

/**
 * End-to-end upload: presign → PUT bytes → confirm. Returns the stored file id
 * to reference as e.g. `resumeFileId` / `attachmentFileIds` in other payloads.
 */
export async function uploadFile(
  file: File,
  opts: { purpose?: string; registrationResume?: boolean } = {},
): Promise<string> {
  const body: PresignUploadRequest = {
    purpose: opts.purpose ?? 'SERVICE_IMAGE',
    originalName: file.name,
    mimeType: file.type || 'application/octet-stream',
    sizeBytes: file.size,
  }
  const presigned = opts.registrationResume ? await presignRegistrationResume(body) : await presignUpload(body)
  const uploadUrl = pickUploadUrl(presigned)
  const fileId = pickFileId(presigned)
  if (!uploadUrl || !fileId) {
    throw new Error('Upload presign response did not include a URL/file id (response shape unprobed — see docs/api/files.md).')
  }
  await uploadToPresignedUrl(uploadUrl, file)
  await confirmUpload(fileId)
  return fileId
}
