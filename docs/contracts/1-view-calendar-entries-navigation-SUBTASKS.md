# Subtasks: View calendar entries with day/week/month navigation

**Source:** [1-view-calendar-entries-navigation.md](1-view-calendar-entries-navigation.md) (approved Technical Contract)  
**ClickUp Story ID:** 86d22q5z7  
**Rule:** [contract-to-subtask.mdc](.cursor/rules/contract-to-subtask.mdc)

---

## 1. [FE] Calendar view and navigation on /calendar

**Title:** `[FE] Calendar view and navigation on /calendar`

**Description:**

Implement the Calendar Entries screen per the approved Technical Contract. Single frontend subtask; all UI and behavior below belong to this subtask.

**Route**
- Path: `/calendar`
- Access: Public (no authentication)

**Deliverables**
- **Calendar Entries page** that composes header, granularity/navigation controls, and calendar grid; fetches entries for the current date range via GET `/timeEntries` with query `start_date`, `end_date` (snake_case).
- **Calendar header:** Title "Calendar Entries"; metadata line (status, date, designers) per Epic/UI Map.
- **Granularity and navigation:** Day / Week / Month selector; Next and Previous controls. Step size: one day (Day view), one week (Week view), one month (Month view).
- **Calendar grid:** Time slots and day/week/month columns; hosts entry blocks; displays current date range.
- **Entry blocks:** Display on grid with description, time, date where shown per design. Display-only or disabled in this story: Add entry button; entry action icons (delete, duplicate); click-to-edit/sidecar; drag affordance. Selection indicators (highlights, borders) per design system where in scope.
- **Data formatting:** Date and duration align with design system; time 24-hour (e.g. 18:05).
- **States:** loading, empty, error, populated. Error display per design system.
- **Frontend validation:** None (view/navigation only).

Do not add or change APIs. Match contract visual structure exactly; include all display-only/disabled elements specified in the contract.

**Done when:** UI matches contract and Figma; all states handled; display-only elements present and disabled; unit tests added.

---

## 2. [BE] GET /timeEntries for date range

**Title:** `[BE] GET /timeEntries for date range`

**Description:**

Implement the backend endpoint per the approved Technical Contract.

**Endpoint**
- **Method:** GET
- **Path:** `/timeEntries`
- **Purpose:** Return calendar entries for the requested date range for the frontend to render entry blocks.

**Request**
- **Query:** `start_date`, `end_date` (snake_case). Params: none. Body: none.

**Response**
- **Data:** List of entries; snake_case field names. Fields required for display: identifier, description (if shown), start_time, end_time (or duration), date; project/task (or task_id/project_id) if shown on entry block.
- **Meta:** Optional; no pagination required for now.

**Validation**
- Validate `start_date` ≤ `end_date`.

Do not add or change APIs beyond what is specified in the contract.

**Done when:** Endpoint returns data per contract; validation applied; contract response shape respected.

---

## 3. [DB] time_entries and related schema

**Title:** `[DB] time_entries and related schema`

**Description:**

Implement the database schema per the approved Technical Contract (Data Contract section).

**Tables**
- **time_entries:** `id`, `user_id`, `task_id`, `description`, `start_time`, `end_time`, `date`
- **users:** `id` (for relationship)
- **projects:** `id` (for relationship)
- **tasks:** `id`, `project_id` (for relationship)

**Relationships**
- One user has many entries (`users` → `time_entries`).
- One entry has one task (`time_entries` → `tasks`); task belongs to one project (`tasks` → `projects`).
- One project has many tasks; one project has many entries (via tasks).
- One task has many entries.

**Done when:** Tables and relationships exist; schema supports the GET `/timeEntries` response shape (snake_case, fields as in contract).

---

## Summary

| # | Title | Responsibility |
|---|--------|----------------|
| 1 | [FE] Calendar view and navigation on /calendar | Frontend (Angular) |
| 2 | [BE] GET /timeEntries for date range | Backend (Node.js) |
| 3 | [DB] time_entries and related schema | Database (PostgreSQL) |

Create these 3 subtasks under ClickUp Story **86d22q5z7**. Use the titles and descriptions above as-is for ClickUp.
