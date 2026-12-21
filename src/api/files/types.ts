export interface PresignUploadRequest {
  purpose: string
  originalName: string
  mimeType: string
  sizeBytes: number
}

/**
 * Presign response envelope is unprobed — the pickers in `api.ts` accept the
 * common field names (`uploadUrl`/`presignedUrl`/`url`, `fileId`/`id`).
 */
export interface PresignResponse {
  uploadUrl?: string
  presignedUrl?: string
  url?: string
  fileId?: string
  id?: string
  [key: string]: unknown
}

export interface ConfirmUploadResponse {
  message?: string
  fileId?: string
  id?: string
  [key: string]: unknown
}

export interface AccessUrlResponse {
  accessUrl?: string
  url?: string
  [key: string]: unknown
}
