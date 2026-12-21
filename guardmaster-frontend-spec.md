# Guardmaster Securityhaus — Frontend Implementation Specification

> **Source:** Guardmaster Security Personnel Marketplace PRD, Version 1.1 (14 December 2026)  
> **Scope:** Frontend only — public website, authentication/onboarding screens, client portal, guard portal, administration workspace and Super Admin workspace.  
> **Status:** Frontend implementation blueprint. Items marked **TBC** require client confirmation and must not be hard-coded.

---

## 1. Purpose

This document translates the PRD into a practical frontend scope: route inventory, user roles, dashboard areas, page responsibilities, navigation, reusable UI, forms, states and acceptance criteria.

The frontend must support a responsive web application. Native Android/iOS applications are outside the initial scope.

### Frontend principles

- Build a clear public marketing website and separate authenticated workspaces.
- Use role-aware navigation and route guards. Hiding a menu item is not an access-control mechanism; the backend must enforce permissions too.
- Keep operational workflows explicit: request → quote → client approval → Guardmaster final assignment → booking confirmation.
- Treat internal Guardmaster personnel and independent marketplace guards as different guard types.
- Use loading, empty, error, success, disabled, pending-review and permission-denied states throughout.
- Never expose sensitive records or assignment access information to an unauthorised user.
- Do not imply that submitting a request instantly books a guard or that a client directly appoints a guard.

---

## 2. Roles and Workspaces

The PRD identifies five user categories. For frontend planning, these map to four workspace types because individual and organisation clients share the client portal but have different profile and request fields.

| Role | Workspace | Main capabilities |
|---|---|---|
| Public visitor | Public website | Browse company information and services, read FAQs/blogs, register or begin a booking request |
| Security guard | Guard portal | Register, complete verification, manage profile and availability, respond to offers, manage shifts, reports, incidents and earnings |
| Individual client | Client portal | Manage personal account, request services, review quotes, track bookings/shifts, view reports/invoices and contact support |
| Organisation client | Client portal | Organisation profile and verification, site/contact details, request services, manage quotes/bookings, view reports/invoices and support |
| Administrative personnel | Admin workspace | Perform permitted verification, request, quote, assignment, client/guard, shift-report, incident, finance and support operations |
| Super Admin | Admin workspace with elevated permissions | Full oversight, staff/permission management, service catalogue, financial configuration, platform settings, audit logs and reports |

### 2.1 Guard types

- **Marketplace guard:** Self-registers, completes KYC/licence verification and may receive eligible dispatched assignments after approval.
- **Internal guard:** Created and managed by Guardmaster administrators; assigned directly by authorised administrators.

### 2.2 Administrative roles

The PRD specifies configurable administrative roles and permissions but does **not** define a fixed list of named staff roles. Do not invent a fixed role hierarchy in the UI.

Build a permissions-based administration system that supports:
- Admin user creation and editing.
- Role assignment.
- Permission configuration by module/action.
- Account enable/disable and access revocation.
- Permission-aware navigation and action controls.
- Audit history for role and permission changes.

Suggested permission dimensions for UI planning (names are implementation suggestions, not confirmed business roles):
- View / create / edit / approve / reject / assign / dispatch / reassign / export / configure.
- Module scope: guards, clients, verification, requests, quotes, assignments, site briefs, shifts, reports, incidents, payments, payouts, services, content, support, analytics, settings and audit logs.

---

## 3. Route Inventory

The PRD describes functional areas, not a final URL map. The following is a proposed route inventory for frontend implementation. Dynamic `:id` and `:slug` routes count as one route pattern each.

### Route count summary

| Area | Proposed route patterns |
|---|---:|
| Public website and authentication | 27 |
| Client portal | 13 |
| Guard portal | 13 |
| Administration and Super Admin | 29 |
| **Total** | **82** |

Counts are route patterns, not the number of individual records or generated URLs. Combine or split routes only after confirming the final information architecture.

### 3.1 Public website — 27 routes

| Route | Page | Main content/actions |
|---|---|---|
| `/` | Home | Hero, service cards, process journeys, value proposition, CTAs, FAQs, contact/footer |
| `/about` | About Us | Company overview, mission, vision, values, approved leadership and affiliations |
| `/services` | Services | Catalogue of published security services |
| `/services/mobile-patrol` | Mobile Patrol Security | Use cases, duties, scope and enquiry CTA |
| `/services/residential-security` | Residential Security | Use cases, duties, scope and enquiry CTA |
| `/services/event-security` | Event Security | Use cases, duties, scope and enquiry CTA |
| `/services/corporate-security` | Corporate Security | Use cases, duties, scope and enquiry CTA |
| `/services/concierge-security` | Concierge Security | Use cases, duties, scope and enquiry CTA |
| `/services/private-security` | Private Security | Use cases, duties, scope and enquiry CTA |
| `/services/loss-prevention` | Loss Prevention Services | Use cases, duties, scope and enquiry CTA |
| `/services/school-security` | School Security | Use cases, duties, scope and enquiry CTA |
| `/services/hospital-security` | Hospital Security | Use cases, duties, scope and enquiry CTA |
| `/services/construction-site-security` | Construction Site Security | Use cases, duties, scope and enquiry CTA |
| `/blogs` | Blog listing | Published articles, categories and pagination |
| `/blogs/:slug` | Blog detail | Article content, metadata and related posts |
| `/faqs` | FAQs | Separate client and guard FAQ groups |
| `/contact` | Contact | Approved contact information and enquiry form |
| `/register/guard` | Guard registration | Initial guard registration form |
| `/register/client` | Client registration | Individual/organisation account selection and registration |
| `/book-guard` | Book a Guard | Start a client request or sign in/register |
| `/login` | Log in | Account login and role-based redirect |
| `/forgot-password` | Forgot password | Password recovery request |
| `/reset-password` | Reset password | Set a new password from a valid reset link |
| `/privacy` | Privacy notice | Approved privacy policy |
| `/terms` | General terms | Approved general platform terms |
| `/booking-terms` | Booking terms | Approved booking and service terms |
| `/cancellation-refund` | Cancellation and refund policy | Approved cancellation/refund rules |

**Public website content requirements**
- Use the public-facing name **Guardmaster Securityhaus™**.
- The homepage concept includes a hero/banner, ten service cards, separate client and guard process journeys, reasons to choose Guardmaster, client/guard CTAs, separate FAQ groups and contact/footer details.
- About Us includes company overview, mission, vision, core values, leadership and credentials/affiliations. Publish leadership details and affiliation logos only after factual and usage approval.
- Each of the ten service pages should explain the intended client/use case, typical duties, scope options and information required to prepare a quote.
- The concept includes eight client FAQ questions and seven guard FAQ questions. Final answers require policy approval.
- Contact details and licence wording shown in source material are subject to client confirmation before publication.
- QR codes for guard registration, client registration, booking and login must only be generated after final URLs are approved.

### 3.2 Client portal — 13 routes

| Route | Page | Main content/actions |
|---|---|---|
| `/client` | Client dashboard | Requests, quote actions, upcoming shifts, alerts and recent activity |
| `/client/requests` | My requests | Request list, filters and status |
| `/client/requests/new` | New service request | Service, site/location, schedule, duration, guard quantity and instructions |
| `/client/requests/:id` | Request details | Request timeline, details, quote and status |
| `/client/quotes` | Quotes | Quote list and status |
| `/client/quotes/:id` | Quote details | Scope, line items, charges, validity, documents and accept/decline/change request |
| `/client/shortlist/:id` | Guard shortlist | Review permitted profiles and submit a preference, where offered |
| `/client/bookings` | Bookings | Confirmed and historical bookings |
| `/client/bookings/:id` | Booking details | Approved scope, coverage, assignment updates and change/cancellation request |
| `/client/shifts` | Upcoming and past shifts | Shift schedule and status |
| `/client/reports` | Shift reports and incident updates | Released reports and permitted incident updates |
| `/client/billing` | Invoices and payments | Invoices, payment records and transaction history |
| `/client/support` | Support and complaints | Submit and track support requests/complaints |

Client profile and notification controls may be implemented as nested settings pages or account-menu panels. If separate pages are preferred, add `/client/profile`, `/client/notifications` and `/client/settings` to the route count.

**Client dashboard modules**
- Booking requests and request reference numbers.
- Quote status, quote documents/breakdowns, approval and change-request actions.
- Approved scope and confirmed coverage.
- Upcoming shifts and permitted assigned-guard profile information.
- Change/cancellation requests and history.
- Released shift reports and authorised incident information.
- Invoices, payment records and transaction history.
- Support contact and complaint/issue submission.

Individual and organisation accounts share the workspace. Organisation-only fields and capabilities must be conditionally displayed.

### 3.3 Guard portal — 13 routes

| Route | Page | Main content/actions |
|---|---|---|
| `/guard` | Guard dashboard | Verification, licence alerts, offers, upcoming shifts and earnings summary |
| `/guard/profile` | Profile | Personal/professional profile and selected services |
| `/guard/verification` | Verification status | Licence details, verification outcome and next steps |
| `/guard/availability` | Availability and service area | Available days, shifts, start date, areas and travel distance |
| `/guard/offers` | Assignment offers | Dispatched opportunities and response status |
| `/guard/offers/:id` | Offer details | Permitted assignment details; accept or decline |
| `/guard/shifts` | Shifts | Confirmed/upcoming, active and past shifts |
| `/guard/shifts/:id` | Shift details | Schedule, approved site brief and assignment instructions |
| `/guard/shifts/:id/report` | Shift report | Draft and submit routine shift report |
| `/guard/reports` | Report history | Submitted reports and review status |
| `/guard/incidents/new` | Incident notification | Separate urgent incident submission |
| `/guard/earnings` | Earnings | Gross earnings, commission, net earnings and payout history |
| `/guard/notifications` | Notifications | Read/unread notification centre |

Guard dashboard must surface:
- Profile review and verification status.
- Ontario licence details, expiry date and renewal/expiry alerts.
- Availability and service-area preferences.
- Assignment offers and response status.
- Confirmed/upcoming shifts and approved site instructions.
- Shift report submission and report history.
- Earnings/payout information, subject to approved financial arrangements.

### 3.4 Administration and Super Admin — 29 routes

| Route | Page | Main content/actions |
|---|---|---|
| `/admin` | Operations dashboard | Guard/client/request/assignment statistics and operational alerts |
| `/admin/requests` | Request queue | Search, filters, pending review and request status |
| `/admin/requests/:id` | Request detail | Review, edit where authorised, approve/reject with reason |
| `/admin/quotes` | Quote management | Draft, review, issue, revise and track quotes |
| `/admin/quotes/:id` | Quote detail/editor | Scope, line items, charges, validity, send and status history |
| `/admin/shortlists` | Guard shortlists | Eligible guard matching and shortlist preparation |
| `/admin/assignments` | Assignment management | Internal assignment, marketplace dispatch, monitoring and reassignment |
| `/admin/assignments/:id` | Assignment detail | Guard responses, status, schedule, history and actions |
| `/admin/shifts` | Shift operations | Shift schedule, coverage and replacement needs |
| `/admin/site-briefs` | Site brief management | Review completeness and manage restricted assignment instructions |
| `/admin/shift-reports` | Shift report review | Review, request clarification, mark reviewed and retain history |
| `/admin/incidents` | Incident management | Triage, owner, notifications, follow-up, status and closure |
| `/admin/guards` | Guard directory | Internal and marketplace guards, search and filters |
| `/admin/guards/new` | Create internal guard | Admin-created internal guard form |
| `/admin/guards/:id` | Guard profile | Profile, services, verification, assignments and performance |
| `/admin/verification` | Verification queue | Guard/client verification review and document requests |
| `/admin/clients` | Client directory | Individual and organisation accounts |
| `/admin/clients/:id` | Client profile | Profile, verification, requests and transaction history |
| `/admin/services` | Service catalogue | Create, edit, publish and deactivate services |
| `/admin/services/:id` | Service editor | Service content, inclusions, image and publication status |
| `/admin/payments` | Transactions | Search/filter successful, pending, failed and refunded payments |
| `/admin/payouts` | Guard payouts | Payout records, statuses and filters |
| `/admin/complaints` | Complaints/support | Review and manage client complaints/support requests |
| `/admin/reports` | Reports and analytics | Operational, guard, client, quote, booking, incident and financial reports |
| `/admin/notifications` | Notification centre | Operational alerts and user notification visibility |
| `/admin/content` | Public content management | Editable service pages and approved public content/blogs/FAQs where permissioned |
| `/admin/team` | Admin users | Create, edit, enable/disable administrative accounts |
| `/admin/roles` | Roles and permissions | Configure administrative roles and module/action permissions |
| `/admin/settings` | Platform settings | Booking, notification, cancellation/refund and financial configuration |
| `/admin/audit-logs` | Audit logs | Filter administrative/system activity by actor, action and date |

**Super Admin access:** The Super Admin uses the admin workspace with the highest permission set. The Super Admin can access all administrative modules, manage admin users/permissions, oversee services/guards/clients/requests/assignments, configure approved financial parameters, manage platform settings and review audit logs.

Some admin modules may be hidden or read-only for ordinary administrative personnel depending on assigned permissions. The route list does not imply every admin user can access all 29 routes.

---

## 4. Dashboard Information Architecture

### 4.1 Public website

**Primary navigation**
- Home
- About Us
- Services
- Blogs
- Contact
- Register as a Guard
- Register as a Client
- Book a Guard
- Log In

Use clear CTAs but avoid promising instant booking or guaranteed availability.

### 4.2 Client dashboard

**Overview cards**
- Open requests
- Quotes awaiting action
- Confirmed bookings
- Upcoming shifts

**Dashboard sections**
- Recent requests and current status.
- Quote actions requiring attention.
- Upcoming shifts and permitted guard information.
- Recent assignment updates.
- Recently released reports.
- Recent invoices/payment activity.
- Support shortcut.

### 4.3 Guard dashboard

**Overview cards**
- Verification status
- Licence expiry/renewal status
- New assignment offers
- Upcoming shifts
- Earnings summary

**Dashboard sections**
- Profile completion/review notice.
- Assignment offers with response deadlines only if provided by backend.
- Upcoming shift schedule.
- Approved site-brief access.
- Reports awaiting submission or review.
- Recent notifications.

### 4.4 Admin operations dashboard

**Overview cards**
- Total registered guards
- Verified and unverified guards
- Individual clients
- Organisation clients
- Pending and approved requests
- Active, completed and cancelled assignments

**Operational queues**
- Pending guard/client verification.
- New requests awaiting review.
- Quotes awaiting preparation/approval or client response.
- Guard shortlist and assignment actions.
- Declined/unfulfilled assignments and replacement coverage.
- Site briefs awaiting completion/review.
- Shift reports awaiting review.
- Incident notifications requiring action.
- Complaints/support requests requiring attention.

### 4.5 Super Admin dashboard

Includes the admin dashboard plus:
- Total transactions and platform revenue.
- Commission revenue and client service-charge revenue.
- Pending guard payouts.
- Financial summaries by date range.
- Recent administrative activity.
- Platform-wide alerts.
- Admin user and permission management shortcuts.
- Platform configuration shortcuts.

---

## 5. Core Frontend Workflows

### 5.1 Guard registration and verification

1. Visitor opens Register as a Guard.
2. Guard submits the initial registration form.
3. Show a registration acknowledgement: registration is free and does not guarantee an assignment.
4. Show profile-under-review state and explain that Guardmaster will contact the applicant about next steps.
5. Guard accesses the verification/onboarding workflow when enabled.
6. Guardmaster reviews licence information and required documents.
7. Guard sees pending, approved, rejected or additional-information-required status.
8. Only an active, validly licensed, verified, eligible and available marketplace guard can receive/accept eligible dispatches.

**Initial registration required fields**
- Full legal name (must match Ontario security licence).
- Email address.
- Mobile number.
- City or municipality (do not request full home address without operational justification).
- Ontario individual security licence number.
- Licence type: security guard or dual licence.
- Licence expiry date.
- Updated résumé upload (the PRD treats it as required but flags a conflicting source statement; client confirmation required).
- Security experience: years, assignment types and brief duties summary; include “Newly Licensed”.
- Multiple assignment preferences.
- Availability: earliest start date, available days, preferred shifts and occasional/recurring preference.
- Service area: cities/areas and maximum travel distance.
- Applicant declaration: accuracy, privacy notice acknowledgement and licence-verification authorisation.

**Optional initial registration fields**
- Training/certifications and expiry dates.
- Languages.
- Résumé supplement if the main résumé is confirmed optional.
- Driving availability for mobile patrol applicants.

**Verification/onboarding only — not initial public registration**
- Photo ID or licence copy where required.
- References and screening records where relevant/authorised.
- Assignment-readiness confirmation.
- Payroll/banking details, SIN and emergency contact.

Do not request medical history in the registration form. Sensitive documents and personal data must use restricted, secure UI flows.

### 5.2 Client registration

- Allow the user to select Individual or Organisation.
- Capture account/profile information appropriate to the selected type.
- Organisation users provide organisation information and required business verification documents.
- Support verification status and additional-document requests.
- Exact client registration fields are not fully specified in the available PRD; obtain the approved field list before finalising the form.

### 5.3 Request → quote → booking

1. Client selects a published service.
2. Client submits site/location, schedule, duration, number of guards, role/experience needs and initial instructions.
3. Request receives a unique reference and enters administrative review.
4. Guardmaster reviews and clarifies requirements as needed.
5. Guardmaster prepares/revises and sends a quote.
6. Client reviews quote, scope and breakdown; accepts, declines or requests changes.
7. Guardmaster prepares a curated guard shortlist where offered.
8. Client may express a preference from that shortlist; this is not direct appointment.
9. Guardmaster retains suitability checks and final assignment authority.
10. Booking becomes confirmed only when the approved confirmation conditions are met.
11. After confirmation, the post-booking site/assignment brief workflow opens.

**Quote statuses:** Draft, Sent, Viewed (if tracked), Changes Requested, Accepted, Declined, Expired, Superseded.

**Important:** Exact booking-confirmation trigger (e.g. quote acceptance, deposit/payment or written confirmation) is TBC. Do not mark a request as a confirmed booking merely because it was submitted or internally approved.

### 5.4 Assignment and service delivery

- Admin can assign internal guards directly.
- Admin can dispatch approved requests to eligible marketplace guards.
- Marketplace guards can accept or decline available offers.
- Prevent duplicate/conflicting acceptance in UI feedback and rely on backend validation.
- Guard-facing service lifecycle: Accepted → Actively Serving/Securing → Completed.
- Admin can monitor, cancel or reassign according to approved rules.
- Client sees only permitted status and assignment information.

### 5.5 Post-confirmation site brief

Capture, where applicable:
- Reporting point, parking and check-in procedure.
- Post orders and site-specific duties.
- Authorised contacts and escalation procedures.
- Key/badge/access-code issue and return arrangements.
- Named persons authorised to approve overtime, request extra guards, amend duties or release a guard early.
- Billing name, invoice email, billing address and PO number where applicable.
- Shift-report recipients, incident contacts, preferred contact method and escalation expectations.

Sensitive access instructions must only be visible to assigned personnel and other specifically authorised users.

### 5.6 Shift reports and incidents

**Shift report**
- Linked to an assigned shift.
- Shift date/time, site, assignment reference, attendance/coverage, duties performed, observations, handover notes and permitted attachments.
- Save draft and submit.
- Admin can review, request clarification and mark reviewed.
- Client sees reports only after release and only when designated.

**Incident**
- Separate workflow from routine shift reporting.
- Capture assignment/site, date/time, category, description, immediate actions, persons notified and permitted attachments.
- Admin can assign an owner, update status, record follow-up and close with audit trail.
- Urgent escalation channel and response expectations are TBC; do not present an ordinary in-app form as a substitute for emergency contact instructions.

---

## 6. Service Catalogue

The ten service categories named in the PRD are:

1. Mobile Patrol Security
2. Residential Security
3. Event Security
4. Corporate Security
5. Concierge Security
6. Private Security
7. Loss Prevention Services
8. School Security
9. Hospital Security
10. Construction Site Security

Each service detail page should have:
- Service title and approved summary.
- Intended client/use case.
- Typical duties and inclusions.
- Scope options or quote information.
- Service-specific enquiry fields where useful.
- CTA to submit a request / book a guard.
- Related services where useful.

Public catalogue should only show published/active services. Deactivated services must not be selectable for new requests, while historical requests retain their original service reference.

---

## 7. Shared UI Components

### Application shell
- Public header/navigation and footer.
- Authenticated sidebar/navigation.
- Responsive mobile navigation.
- Breadcrumbs.
- Page title/action area.
- Account menu and role indicator.
- Notification menu.
- Permission-aware navigation.

### Data display
- KPI/stat cards.
- Data table with search, filters, sorting and pagination.
- Status badge.
- Timeline/activity feed.
- Detail summary panel.
- Empty state.
- Loading skeleton.
- Error/retry state.
- Confirmation dialog.
- File/document preview where authorised.

### Forms
- Text, email, phone, number and date inputs.
- Select and multi-select.
- Checkbox/radio groups.
- Date/time and schedule controls.
- Address/site fields.
- File upload with validation and progress.
- Rich text/description fields where needed.
- Form-level and field-level validation.
- Save draft / submit patterns.
- Consent/declaration checkbox.

### Workflow components
- Request status timeline.
- Quote breakdown and approval panel.
- Guard shortlist/profile card.
- Assignment response panel.
- Shift schedule.
- Site brief section with access-controlled fields.
- Shift report editor.
- Incident submission and status panel.
- Payment/invoice summary.
- Audit log viewer.

---

## 8. Frontend State and Status Presentation

The frontend must display backend-provided statuses consistently. Do not invent transitions that are not supported by business rules.

| Domain | Statuses / states identified in PRD |
|---|---|
| Guard verification | Under review, pending, approved, rejected, additional information required (confirm exact enum with backend) |
| Guard account | Active, inactive/deactivated, suspended |
| Request | Pending administrative review, approved, rejected, cancelled; further states may be required by quote/booking workflow |
| Quote | Draft, Sent, Viewed (if tracked), Changes Requested, Accepted, Declined, Expired, Superseded |
| Assignment | Dispatched, accepted, declined, reassignment/cancellation states; confirm exact backend enum |
| Guard service lifecycle | Accepted, Actively Serving/Securing, Completed |
| Payment | Pending, successful, failed, refunded |
| Shift report | Draft, submitted, clarification requested, reviewed/released (confirm exact enum) |
| Incident | Open/under review, assigned/in progress, closed (confirm exact enum) |
| Notification | Read, unread |

Every status must have:
- Clear human-readable label.
- Consistent visual treatment.
- Relevant timestamp where available.
- Allowed actions for the current role.
- Explanation for disabled actions where useful.

---

## 9. Privacy and Access-Control Requirements

Frontend requirements:
- Never show identity documents, screening records, private contact details, payroll information or other restricted guard information to clients.
- Client shortlist cards may show only approved attributes such as relevant experience, training/certifications and verification status.
- Site keys, badges, access codes and detailed post orders must be restricted to assigned personnel and authorised users.
- Restrict SIN, banking data, emergency contacts, identity documents, screening records, site access information and incident records by role and assignment.
- Use masked values where full values are not needed.
- Do not put sensitive data into URLs, query strings, client-side logs or analytics events.
- Do not rely on frontend-only checks. Backend must enforce record-level and field-level permissions.
- Show an access-denied state when a user lacks permission.
- High-risk record access and administrative actions must be auditable.

---

## 10. Notifications

Provide an in-app notification centre with read/unread state and links to relevant authorised records.

Notification UI must support:
- Registration confirmation.
- Verification and licence-expiry updates.
- New assignment offers and guard responses.
- Request and quote issued/updated/accepted/declined/expired.
- Client change requests.
- Booking confirmation.
- Shift commencement/completion.
- Shift-report availability.
- Payment confirmation/failure.
- Payout updates where supported.
- Complaints/support updates.
- Urgent incident escalation.
- Administrative operational alerts.

Email/SMS delivery depends on approved integrations and backend events. Frontend should display delivery state only when supplied by the API.

---

## 11. Reports and Analytics Screens

Provide filterable report views for:
- Guard registrations, verification and licence expiry.
- Client registrations and account activity.
- Requests, quotes and quote conversion.
- Bookings, changes and cancellations.
- Assignments, coverage and replacement coverage.
- Shift-report submission and review.
- Incident notifications and resolution.
- Payments, commissions, service charges, earnings and payouts.
- Complaints/support activity.

Support date-range filters and export actions only where the backend/API and user permission allow them.

---

## 12. Content and Data Dependencies

The following must come from approved API/CMS content rather than hard-coded frontend copy:
- Published service catalogue and service details.
- Blog posts and categories.
- FAQ questions and answers.
- Company overview, mission, vision and leadership biography.
- Licence statement and public contact details.
- Certification, partnership and affiliation logos/labels.
- Pricing/quote breakdowns, taxes and charges.
- Booking/cancellation/refund policies.
- Service coverage areas.
- Guard profiles and shortlist-visible attributes.
- Notification templates and event content.

Do not publish unverified legal, licensing, insurance, certification, partnership or leadership claims.

---

## 13. Client Decisions / TBC Items

The PRD explicitly lists these as decisions required before final build. Keep affected UI configurable and avoid hard-coded assumptions.

1. Ontario service coverage areas and out-of-area request handling.
2. Exact booking confirmation trigger.
3. Pricing model, minimum billable hours, travel charges, taxes, overtime, holiday rates, extensions and quote validity.
4. Same-day/short-notice booking availability, cut-off and urgent contact route.
5. Change/cancellation windows, fees, refunds, no-show rules, early release, overtime approval and replacement coverage.
6. Deposits, payment due dates, payment methods, refund handling and invoice terms.
7. Shift report mandatory fields, deadline, recipients, review/release and frequency.
8. Incident severity levels, escalation channels, recipients and response expectations.
9. Whether guard shortlists are available for all services and which profile attributes clients can see.
10. Whether résumé upload is mandatory at initial guard registration.
11. Verification/screening checks, consent, responsibility and retention.
12. Payroll onboarding timing and authorised access.
13. Final company/legal name, address, public contact details and licence wording.
14. Verification and permitted use of credentials, affiliations and leadership biography.
15. Approved FAQs, privacy notice, booking terms, guard participation terms and cancellation/refund terms.
16. Final live URLs for registration, booking and login, including QR code destinations.

---

## 14. Frontend Acceptance Checklist

### Routing and access
- [ ] All public, client, guard and admin routes render the correct page.
- [ ] Unauthenticated users are redirected to login where required.
- [ ] Login redirects users to the correct workspace based on account role.
- [ ] Users cannot access another user's records through route parameters.
- [ ] Admin routes and actions respect granular permissions.
- [ ] Unknown routes show a branded 404 page.

### Responsive and accessibility
- [ ] Public pages work on mobile, tablet and desktop.
- [ ] Dashboard navigation is usable on narrow screens.
- [ ] Forms have labels, keyboard support and accessible validation feedback.
- [ ] Tables have responsive layouts or usable mobile alternatives.
- [ ] Focus, error, loading and disabled states are visible.

### Functional workflows
- [ ] Guard can register and see the under-review acknowledgement.
- [ ] Guard can view verification and licence-expiry states.
- [ ] Client can submit a request and see its reference/status.
- [ ] Admin can review a request and manage quote workflow.
- [ ] Client can accept/decline/request quote changes.
- [ ] Client can view a curated shortlist and submit a preference where enabled.
- [ ] Guardmaster final assignment confirmation is represented separately from client preference.
- [ ] Guard can accept/decline eligible offers and update shift status.
- [ ] Post-confirmation site brief is restricted to authorised users.
- [ ] Guard can draft/submit a shift report.
- [ ] Guard can submit a separate incident notification.
- [ ] Admin can review reports and manage incidents.
- [ ] Client can access released reports and permitted booking/billing information.
- [ ] Financial views show backend-provided amounts and statuses without inventing payment rules.

### Data and security
- [ ] Loading, empty, error and retry states exist for every data-driven screen.
- [ ] Forms validate required fields and file types/sizes based on API rules.
- [ ] Sensitive fields are masked/restricted.
- [ ] No unapproved public claims, prices, policies or affiliations are displayed.
- [ ] Actions show success/failure feedback and update the visible state.

---

## 15. Suggested Frontend Delivery Order

1. **Foundation:** app shell, typography/tokens, responsive layout, shared components, routing and auth states.
2. **Public website:** home, about, services index/detail pages, blogs, FAQs, contact and legal pages.
3. **Registration and authentication:** guard/client registration, login and password recovery.
4. **Client portal:** dashboard, request, quote, shortlist, booking, shifts, reports, billing and support.
5. **Guard portal:** dashboard, profile, verification, availability, offers, shifts, reports, incidents and earnings.
6. **Admin operations:** dashboards, verification, requests, quotes, shortlists, assignments, shifts, site briefs, reports and incidents.
7. **Super Admin:** staff/permissions, service/content management, finance, settings, analytics and audit logs.
8. **Integration and QA:** API wiring, permission testing, responsive QA, accessibility and end-to-end workflow testing.

---

## 16. Important Scope Notes

- This document defines frontend pages and interactions, not backend endpoints, database schema or server-side business logic.
- The 82-route inventory is a proposed implementation breakdown based on the PRD; it is not a route count explicitly stated by the client.
- Individual and organisation clients share a portal, with conditional organisation-specific fields.
- Administrative personnel are permission-configured; named admin job titles remain undefined.
- Some account settings may be implemented as nested pages or panels. The route count should be updated when the final navigation and client decisions are approved.
- The PRD contains unresolved commercial and operational policies. Do not fill those gaps with invented defaults.
