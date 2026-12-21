// Status presentation maps (frontend-spec §8).
// Labels/tones for backend-provided statuses. Unknown values fall back to a
// title-cased neutral badge — do not invent transitions here.

export type StatusTone = 'neutral' | 'info' | 'success' | 'warning' | 'danger'

export interface StatusMeta {
  label: string
  tone: StatusTone
}

export const guardVerificationStatuses: Record<string, StatusMeta> = {
  pending: { label: 'Pending', tone: 'warning' },
  under_review: { label: 'Under review', tone: 'warning' },
  approved: { label: 'Approved', tone: 'success' },
  rejected: { label: 'Rejected', tone: 'danger' },
  additional_information_required: { label: 'Additional information required', tone: 'warning' },
}

export const guardAccountStatuses: Record<string, StatusMeta> = {
  active: { label: 'Active', tone: 'success' },
  inactive: { label: 'Inactive', tone: 'neutral' },
  deactivated: { label: 'Deactivated', tone: 'neutral' },
  suspended: { label: 'Suspended', tone: 'danger' },
}

export const requestStatuses: Record<string, StatusMeta> = {
  // Backend enum probed 2026-12-21 on POST /client/requests.
  PENDING_ADMIN_REVIEW: { label: 'Pending administrative review', tone: 'warning' },
  pending_review: { label: 'Pending administrative review', tone: 'warning' },
  approved: { label: 'Approved', tone: 'success' },
  rejected: { label: 'Rejected', tone: 'danger' },
  cancelled: { label: 'Cancelled', tone: 'neutral' },
}

export const quoteStatuses: Record<string, StatusMeta> = {
  draft: { label: 'Draft', tone: 'neutral' },
  sent: { label: 'Sent', tone: 'info' },
  viewed: { label: 'Viewed', tone: 'info' },
  changes_requested: { label: 'Changes requested', tone: 'warning' },
  accepted: { label: 'Accepted', tone: 'success' },
  declined: { label: 'Declined', tone: 'danger' },
  expired: { label: 'Expired', tone: 'neutral' },
  superseded: { label: 'Superseded', tone: 'neutral' },
}

export const assignmentStatuses: Record<string, StatusMeta> = {
  dispatched: { label: 'Dispatched', tone: 'info' },
  accepted: { label: 'Accepted', tone: 'success' },
  declined: { label: 'Declined', tone: 'danger' },
  reassignment_required: { label: 'Reassignment required', tone: 'warning' },
  cancelled: { label: 'Cancelled', tone: 'neutral' },
}

export const serviceLifecycleStatuses: Record<string, StatusMeta> = {
  accepted: { label: 'Accepted', tone: 'info' },
  actively_serving: { label: 'Actively serving/securing', tone: 'success' },
  completed: { label: 'Completed', tone: 'neutral' },
}

export const paymentStatuses: Record<string, StatusMeta> = {
  pending: { label: 'Pending', tone: 'warning' },
  successful: { label: 'Successful', tone: 'success' },
  failed: { label: 'Failed', tone: 'danger' },
  refunded: { label: 'Refunded', tone: 'neutral' },
}

export const shiftReportStatuses: Record<string, StatusMeta> = {
  draft: { label: 'Draft', tone: 'neutral' },
  submitted: { label: 'Submitted', tone: 'info' },
  clarification_requested: { label: 'Clarification requested', tone: 'warning' },
  reviewed: { label: 'Reviewed', tone: 'success' },
  released: { label: 'Released', tone: 'success' },
}

export const incidentStatuses: Record<string, StatusMeta> = {
  open: { label: 'Open', tone: 'warning' },
  under_review: { label: 'Under review', tone: 'warning' },
  in_progress: { label: 'In progress', tone: 'info' },
  closed: { label: 'Closed', tone: 'neutral' },
}

export const notificationStatuses: Record<string, StatusMeta> = {
  unread: { label: 'Unread', tone: 'info' },
  read: { label: 'Read', tone: 'neutral' },
}

export type StatusDomain =
  | 'guardVerification'
  | 'guardAccount'
  | 'request'
  | 'quote'
  | 'assignment'
  | 'serviceLifecycle'
  | 'payment'
  | 'shiftReport'
  | 'incident'
  | 'notification'

export const statusDomains: Record<StatusDomain, Record<string, StatusMeta>> = {
  guardVerification: guardVerificationStatuses,
  guardAccount: guardAccountStatuses,
  request: requestStatuses,
  quote: quoteStatuses,
  assignment: assignmentStatuses,
  serviceLifecycle: serviceLifecycleStatuses,
  payment: paymentStatuses,
  shiftReport: shiftReportStatuses,
  incident: incidentStatuses,
  notification: notificationStatuses,
}

export function getStatusMeta(domain: StatusDomain, value: string): StatusMeta {
  const hit = statusDomains[domain][value]
  if (hit) return hit
  const label = value
    .split(/[_\s]+/)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ')
  return { label, tone: 'neutral' }
}
