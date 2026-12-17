# BarangayLink

BarangayLink is a college UI prototype for a Barangay Management and E-Services System. It demonstrates resident self-service and a barangay staff workspace using fictional local data. It is a frontend-only prototype: there is no production authentication, backend, database, or external API.

## Project objectives

- Make common barangay services easier to discover and request.
- Show residents the status of document requests, concerns, and appointments.
- Give barangay staff a central interface for reviewing and managing service activity.
- Demonstrate a shared, persistent state across resident and administrator portals.

## Resident portal

- Resident dashboard with request statistics, recent activity, announcements, and quick actions.
- Request Barangay Clearance, Certificate of Residency, Certificate of Indigency, and Business Clearance.
- Track requests by reference, submission date, type, status, and admin decision note.
- Submit complaints and concerns, then view their status and staff remarks.
- Request appointments by service, date, time, and purpose; view appointment history.
- Read community announcements and advisories.
- View and simulate editing a fictional resident profile.

## Admin portal

- Dashboard with resident and service summaries, request status visualizations, and recent activity.
- Search, view, add, and edit fictional resident records.
- Search and filter document requests; view details; approve or reject with a resident-visible reason.
- Review complaints, update status, and save administrative remarks.
- Review, approve, or reject appointment requests.
- Create, edit, and delete announcements with a confirmation dialog.
- Reports page with fictional service volume, mix, complaint, and appointment summaries.

## Technology stack

- React and JavaScript
- Vite
- Tailwind CSS v4 with `@tailwindcss/vite`
- React Router
- Lucide React
- Browser `localStorage` for demo persistence

## Installation and run

Requires Node.js and npm. In Windows PowerShell, from the project folder:

```powershell
npm.cmd install
npm.cmd run dev
```

Open the local URL printed by Vite. The resident portal is at `/resident/dashboard`; the admin portal is at `/admin/dashboard`. The root URL redirects to the resident dashboard. To create a production build, run `npm.cmd run build`.

## Demonstration flow

1. Open `/resident/documents`, select Barangay Clearance, provide a purpose, and submit.
2. Confirm the success message and open `/resident/tracking`; the new reference appears as Pending.
3. Switch portals from the sidebar or open `/admin/documents`.
4. Find the new request, open its details, and approve it.
5. Return to `/resident/tracking`; the same shared request now shows Approved.

The data provider persists changes to localStorage under `barangaylink-demo-v1`. To reset the demo to its fictional seed records, clear that key in the browser's local storage and reload.

## Fictional sample data disclaimer

All residents, staff, addresses, contact details, reference numbers, announcements, and service activity are fictional and intended only for demonstration. Do not use this prototype to process real resident records or official applications.

## Requirements-to-screen checklist

| Requirement | Screen or component | Implemented interaction |
| --- | --- | --- |
| Resident welcome, statistics, recent activity, announcements, quick actions | `/resident/dashboard` — `ResidentDashboard` | Links to service screens; statistics derive from shared data |
| Four document types and complete, validated request form | `/resident/documents` | Required purpose and document type; submission confirmation; adds shared request |
| Request references, type, date, status, details | `/resident/tracking` | Status filters, selectable details, timeline, decision reason |
| Complaint category, subject, description, date, history and statuses | `/resident/complaints` | Validated submission, details dialog, shared status and staff remarks |
| Appointment service, date, time, purpose and history | `/resident/appointments` | Validated request; admin status changes appear in shared history |
| Announcement title, date, category and description | `/resident/announcements` | Reads live shared announcement list |
| Fictional resident profile and simulated edit | `/resident/profile` | Edit dialog persists changed profile fields locally |
| Admin dashboard resident/request/complaint/appointment metrics and charts | `/admin/dashboard` | Shared counts and chart summaries update from current demo data |
| Searchable resident list, view, add, edit | `/admin/residents` | Search filters rows; record forms save locally |
| Document search, status and document-type filters, details, approve, reject with reason | `/admin/documents` | Filters narrow live records; approval/rejection confirmation updates shared request immediately |
| Complaint detail, status, administrative remarks | `/admin/complaints` | Save updates the resident-visible complaint state |
| Appointment details and decisions | `/admin/appointments` | Approve/reject updates resident appointment history |
| Announcement list, create, edit, confirmed delete | `/admin/announcements` | Changes immediately update resident announcements |
| Summary cards and analytics charts | `/admin/reports` | Fictional year-to-date summaries and live demo counts |
| Independent portal navigation and shared application state | `src/app/router.jsx`, `src/app/AppState.jsx`, `PortalShell` | Portal switch links, route navigation, localStorage persistence |
| Persistence after reload and fictional demo state | `src/app/AppState.jsx` | Saves shared records under `barangaylink-demo-v1` in browser localStorage |
| Responsive navigation and narrow-screen layout | `src/components/shared/UI.jsx`, portal screens | Mobile sidebar toggle, responsive grids, and scrollable dialogs |

## Project structure

```text
src/
  app/                 Router, shared provider, and shared demo state
  components/shared/   Portal shell, forms, cards, dialogs, and badges
  features/admin/      Admin dashboard and management screens
  features/resident/   Resident dashboard and self-service screens
  styles/              Global Tailwind entry and base styles
  main.jsx             React application entry point
```
