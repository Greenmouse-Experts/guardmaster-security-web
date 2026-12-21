# Files API

- **Folder:** `src/api/files/`
- **Last updated:** 2026-12-21
- **Related features:** [API integration](../features/api-integration.md)
- **Related flows:** [Visitor journey](../flows/visitor-journey.md)
- **Known bugs:** None

## Endpoints

| Method | Path | Auth | Query / Body Params | Response | Hook |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `POST` | `/api/v1/files/presign-upload` | Bearer | `{ purpose, originalName, mimeType, sizeBytes }` | `PresignResponse` (unprobed) | `usePresignUpload()` |
| `POST` | `/api/v1/files/presign-registration-resume` | — | same body | `PresignResponse` | `usePresignRegistrationResume()` |
| `POST` | `/api/v1/files/:fileId/confirm` | — (per contract) | — | `ConfirmUploadResponse` | `useConfirmUpload()` |
| `GET` | `/api/v1/files/:fileId/access-url` | Bearer | — | `AccessUrlResponse` (60s URL, RBAC + audit-logged) | `useFileAccessUrl(fileId)` |

## Relations & Dependencies

- **Used by:** guard registration résumé upload (`uploadFile(..., { registrationResume: true })` → `resumeFileId`), and (once wired) service images, certifications, report/incident attachments (`attachmentFileIds`).
- **Invalidates:** none.

## Flow

```text
Pick file
  └─► useUploadFile → presign (auth or public résumé) → PUT bytes to presigned R2 URL (no auth header)
        └─► POST /files/:fileId/confirm → submit owning form with returned fileId
```

## Notes & Edge Cases

- Presign response field names are unprobed; pickers accept `uploadUrl|presignedUrl|url` and `fileId|id`. Tighten after probing.
- Downloads must go through `access-url` (Bearer required) — never construct storage URLs client-side. PDF endpoints in other domains follow the same Bearer rule.
