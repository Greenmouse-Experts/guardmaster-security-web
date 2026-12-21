import { isAxiosError } from 'axios'

export interface ExtractedApiMessage {
  message: string
  fieldErrors: Record<string, string>
  status?: number
}

/**
 * Message extraction tailored to the live-probed Guardmaster error envelope
 * (2026-12-21, https://guardmaster-security-api.onrender.com):
 *   `{ statusCode, error, message: string | string[], path, timestamp }`
 * where validation failures return `message` as an array of
 * `"<field> <constraint>"` strings (see docs/api/README.md). The earlier
 * `{ errors: { field: ... } }` and `detail` shapes are kept as fallbacks.
 */
function parseBody(body: unknown): { message?: string; fieldErrors: Record<string, string> } {
  const fieldErrors: Record<string, string> = {}
  if (typeof body === 'string' && body.trim()) {
    return { message: body.trim(), fieldErrors }
  }
  if (!body || typeof body !== 'object') {
    return { fieldErrors }
  }

  const record = body as Record<string, unknown>

  const errorMap = record.errors ?? record.data
  if (errorMap && typeof errorMap === 'object' && !Array.isArray(errorMap)) {
    for (const [field, value] of Object.entries(errorMap as Record<string, unknown>)) {
      if (typeof value === 'string' && value) fieldErrors[field] = value
      else if (Array.isArray(value) && typeof value[0] === 'string') fieldErrors[field] = value[0]
      else if (value && typeof value === 'object' && typeof (value as { message?: unknown }).message === 'string') {
        fieldErrors[field] = (value as { message: string }).message
      }
    }
  }

  if (Array.isArray(record.detail)) {
    for (const item of record.detail) {
      if (item && typeof item === 'object') {
        const entry = item as { loc?: unknown[]; msg?: string }
        const field = entry.loc?.at(-1)
        if (typeof field === 'string' && typeof entry.msg === 'string') {
          fieldErrors[field] = entry.msg
        }
      }
    }
  }

  // Probed validation envelope: message is string[] of "<field> <constraint>".
  if (Array.isArray(record.message)) {
    for (const entry of record.message) {
      if (typeof entry !== 'string') continue
      const match = entry.match(/^([A-Za-z][A-Za-z0-9_]*)\s+(.+)$/)
      if (match && !fieldErrors[match[1]]) fieldErrors[match[1]] = entry
    }
  }

  const directMessage =
    typeof record.message === 'string'
      ? record.message
      : Array.isArray(record.message)
        ? record.message.filter((m): m is string => typeof m === 'string').join(' ')
        : typeof record.detail === 'string'
          ? record.detail
          : typeof record.error === 'string'
            ? record.error
            : typeof record.title === 'string'
              ? record.title
              : undefined

  const firstFieldMessages = Object.values(fieldErrors)
  return {
    message: directMessage || (firstFieldMessages.length > 0 ? firstFieldMessages.join(' ') : undefined),
    fieldErrors,
  }
}

/** Auto-extract a user-facing message and field errors from any API response or error. */
export function extractMessage(
  input: unknown,
  fallback = 'Something went wrong. Please try again.',
): ExtractedApiMessage {
  if (isAxiosError(input)) {
    const parsed = parseBody(input.response?.data)
    return {
      message:
        parsed.message ||
        (input.code === 'ECONNABORTED' ? 'Request timed out. Please try again.' : undefined) ||
        (!input.response ? 'Network error. Check your connection and try again.' : undefined) ||
        input.message ||
        fallback,
      fieldErrors: parsed.fieldErrors,
      status: input.response?.status,
    }
  }

  if (input instanceof Error) {
    return { message: input.message || fallback, fieldErrors: {} }
  }

  const parsed = parseBody(input)
  return {
    message: parsed.message || fallback,
    fieldErrors: parsed.fieldErrors,
  }
}
