export const fileKeys = {
  all: ['files'] as const,
  accessUrl: (fileId: string) => [...fileKeys.all, 'access-url', fileId] as const,
}
