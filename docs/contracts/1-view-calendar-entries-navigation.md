# Technical Contract

## Story Reference
- JIRA Key: NEEDS CLARIFICATION
- Story Title: View calendar entries with day/week/month navigation

---

## Scope Boundary

### In Scope
- Display Calendar Entries screen with header, calendar grid, and entry blocks.
- Support day, week, and month granularity; user can switch between them.
- Next/Previous navigation: step by one day (in Day view), one week (in Week view), or one month (in Month view).
- Display entry blocks on the calendar grid with visible data (description, time, date where shown per design).
- Loading, empty, and populated states for the calendar view.

### Out of Scope
- Add entry, Edit entry (right sidecar), Delete, Duplicate, and drag-and-drop behavior are out of scope for this story.
- **Note**: If Epic/UI Map specifies UI elements (Add entry button, entry action icons, sidecar trigger, drag affordances), they are still included in the Visual Structure section as **display only** or **disabled**.

---

## Frontend Contract (Angular)

### Route
- Path: `/calendar`
- Access: Public (no authentication in the system)

### Components
| Component | Responsibility |
|-----------|----------------|
| Calendar Entries Page | Owns route; composes header, granularity/navigation controls, and calendar grid; fetches entries for current date range. |
| Calendar Grid | Renders time slots and day/week/month columns; hosts entry blocks; displays current date range. |
| Entry Block | Displays a single entry on the grid (description, time, date where shown); click to edit is out of scope but element is present (display-only or disabled). |
| Calendar Header | Title "Calendar Entries" and metadata line (status, date, designers). |
| Granularity / Navigation | Day / Week / Month selector and Next / Previous arrows; advances or goes back by one day, week, or month based on selection. |

### Visual Structure (MANDATORY for tables/lists/forms)

#### Calendar View Structure
- **Header (top centre):** Title "Calendar Entries"; metadata line (status, date, designers) per Epic/UI Map.
- **Calendar grid:** Days/weeks/months with time slots; entry blocks (rectangular time entries) placed on the grid.
- **Granularity:** Day, Week, Month options; user can switch between them.
- **Navigation:** Next and Previous controls; step size = one day (Day view), one week (Week view), or one month (Month view).
- **Entry blocks:** Visible on grid with description, time, date where shown per design; no click-to-edit or actions in scope (display-only or disabled for this story).

#### Visual Elements (in scope and display-only/disabled)
- **Icons/buttons present in UI but non-functional in this story:** Add entry button; entry action icons (delete, duplicate); control to open edit/sidecar (e.g. click on entry); drag affordance on entries. All marked **display only** or **disabled**.
- **Selection indicators:** Highlights, borders for selected entry or date per design system (if in scope for view).

#### Data Formatting
- **Date format:** Align with design system.
- **Time format:** 24-hour (e.g. "18:05").
- **Duration format:** If shown on entry blocks, align with design system.
- **Header metadata:** Status, date, designers per UI Map.

#### Styling Requirements
- Follow design system for default/idle calendar view and selected entry or date (highlight state).
- Colors, grouping, and alignment per Epic/UI Map and design system.
- Hover/focus/error/disabled states: out of scope per UI Map clarifications; do not add.

### State Handling
- **loading:** Calendar grid is loading entries for the current date range.
- **empty:** No entries for the current date range; grid shows empty state.
- **error:** Error state when fetch fails; display per design system.
- **populated:** Entry blocks visible on grid with description/time/date where shown.

### Frontend Validation
- No rules for this story (view/navigation only).

---

## Backend Contract (Node.js)

### Endpoints
| Method | Path | Purpose |
|--------|------|--------|
| GET | `/timeEntries` | Return calendar entries for the requested date range so the frontend can render entry blocks. |

### Request Shape
- **Query:** `start_date`, `end_date` (snake_case).
- **Params:** None.
- **Body:** None.

### Response Shape
- **Data:** List of entries; snake_case field names. Fields required for display: identifier, description (if shown), start_time, end_time (or duration), date; project/task (or task_id/project_id) if shown on entry block.
- **Meta:** Optional; no pagination required for now.

### Backend Validation
- Validate `start_date` ≤ `end_date`.

---

## Data Contract (PostgreSQL)

### Tables
| Table | Required Fields |
|-------|-----------------|
| `time_entries` | `id`, `user_id`, `task_id`, `description`, `start_time`, `end_time`, `date` |
| `users` | `id` (for relationship) |
| `projects` | `id` (for relationship) |
| `tasks` | `id`, `project_id` (for relationship) |

Schema for **time_entries** (fields needed for view): `id`, `user_id`, `task_id`, `description`, `start_time`, `end_time`, `date`. Projects and tasks support project/task display on entry blocks.

### Relationships
- One user has many entries (`users` → `time_entries`).
- One entry has one task (`time_entries` → `tasks`); task belongs to one project (`tasks` → `projects`).
- One project has many tasks; one project has many entries (via tasks).
- One task has many entries.

---

## Cross-Layer Agreements
- **Shared identifiers:** Follow standards (e.g. `id` for entry, user, project, task).
- **Date/time format:** Follow standard (e.g. ISO 8601 for API/DB; display per design system and time format above).
- **Pagination:** No pagination needed for now.

---

## Explicit Unknowns
- None.

---

## Contract Rules
- This contract is read-only once approved.
- Code must follow this contract exactly.
- Changes require contract update first.
