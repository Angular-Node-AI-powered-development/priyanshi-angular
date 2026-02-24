# Epic: Calendar Entries

### Goal
Users can view, add, edit, delete, duplicate, and reorder time entries on a single Calendar Entries screen so that tracked time is manageable from one place.

### In Scope
- **Layout:** Single screen with header (title "Calendar Entries", metadata line), calendar view (grid with days/weeks/months and time slots), and areas for dragging entries, entry actions (delete, duplicate, add), and entry edit flows.
- **Calendar view:** Grid showing days/weeks/months with time slots; calendar entry blocks (rectangular time entries); calendar navigation (dates or next/previous controls).
- **Entry data:** Entry titles and descriptions; start/end times; dates; project/task names via **dropdowns**; user selections in dropdowns and date pickers; placeholder text; header metadata (status, date, designers).
- **Actions:** Click Add entry; Click Save/Cancel in flows/panels; Click Delete (with **confirmation modal**); Click Duplicate; Click entry to open edit (pop-ups/side panels); Input in text fields and dropdowns/selects; **Drag** entries through project tasks.
- **UI components:** Calendar view; calendar entry blocks; text inputs (title, description, time); dropdown/select controls (project, task, category); buttons (Add entry, Save, Cancel; icon buttons for delete/duplicate); date pickers; time pickers; modals/side panels (entry details, edit forms); confirmation modal for delete; checkboxes/radio buttons; selection indicators (highlights, borders).
- **Visual states:** Default/idle; Selected (entries or dates); Dragging (entry being moved); Drop target; Active/open (modals, panels, dropdowns); Filled/empty (inputs); Confirmation modal before delete. All visual states (including any hover, focus, error, or disabled) must follow the **design system** where defined.

### Out of Scope
- Ad-hoc hover, focus, error, or disabled states not specified in the design system.

### Known Unknowns
- NEEDS CLARIFICATION: Any REQ:/RULE:/EDGE: notes on child nodes or other frames in the Figma file (not visible in the extracted node); if found, must be quoted verbatim and conflicts with UI marked NEEDS CLARIFICATION.

### User Stories (max 5)
1. **View calendar and entries**
   - **User intent:** As a user, I can open the Calendar Entries screen and see the calendar grid (days/weeks/months with time slots), entry blocks, and the header with title and metadata.
   - **UI areas/components involved:**
     - Header: title “Calendar Entries” + metadata line (status/date/designers).
     - Calendar view: grid for days/weeks/months with time slots.
     - Calendar entry blocks shown on the grid (rectangular entries).
     - Calendar navigation controls: **next/previous arrows**; they move to the previous or next **day**, **week**, or **month** based on the currently selected granularity (day view → step by day; week view → step by week; month view → step by month).
     - **Calendar granularity:** Day, week, and month views are all supported; user can switch between them.
   - **Data visible on screen:**
     - Entry description and time/date (where displayed on entry blocks).
     - Start/end time and date context (where displayed on grid/entries).
     - Header metadata line content (status/date/designers).
   - **Visual states in scope:** Follow the design system. Default/idle calendar view; selected entry or selected date (highlight state).
   - **Out of scope for this story:** Visual states not defined in the design system.
   - **Resolved:** Granularity = day, week, month. Navigation = next/previous arrows; step size = day or week or month based on selected granularity.

2. **Add and edit entries**
   - **User intent:** As a user, I can add a new entry and edit an existing entry using the entry form in a **sidecar open to the right**, then Save or Cancel.
   - **Entry creation (visible actions):**
     - Click "Add entry" to open the entry form in a **right sidecar**.
     - Fill fields: description; project:task (dropdown); feature; billable; time (start time, end time, **duration auto-calculated**); date.
     - Click "Save" to confirm, or "Cancel" to discard/close.
   - **Entry editing (visible actions):**
     - Click an existing entry block to open its details/edit UI in the **right sidecar**.
     - Adjust the same fields (description, project:task, feature, billable, time, date).
     - Save or Cancel.
   - **Form fields (right sidecar):**
     - **Description** (text input).
     - **Project : Task** (dropdown, single selection for project:task).
     - **Feature** (as per design).
     - **Billable** (toggle/checkbox as per design).
     - **Time:** Start time, End time, **Duration** (auto-calculated from start/end, read-only or display).
     - **Date** (date picker).
   - **UI components involved:** Right sidecar container; text input (description); dropdown (project:task); feature control; billable control; start time, end time, duration (auto-calculated), date picker; Save, Cancel buttons.
   - **Data displayed/entered:** Description, project:task, feature, billable, start/end time, duration (auto), date; placeholder text in empty fields.
   - **Visual states in scope:** Follow the design system. Active/open sidecar; filled vs empty inputs.
   - **Out of scope for this story:** Visual states not defined in the design system.
   - **Resolved:** Add and edit open a sidecar to the right. Fields: description, project:task, feature, billable, time (start, end, duration auto-calculated), date.

3. **Delete entry with confirmation**
   - **User intent:** As a user, I can delete an entry via a delete action, and I must confirm the delete in a confirmation modal before it is performed.
   - **Visible actions/components:**
     - Trigger delete from the entry actions UI (delete button/icon).
     - Confirmation modal appears.
     - Confirmation modal provides explicit confirm and cancel actions (button labels NEEDS CLARIFICATION).
   - **Data displayed:**
     - The confirmation modal content (message text, referenced entry) — NEEDS CLARIFICATION (exact copy and whether the entry name/time is shown).
   - **Visual states in scope:** Follow the design system. Confirmation modal active/open state.
   - **Out of scope for this story:** Visual states not defined in the design system.

4. **Duplicate entry**
   - **User intent:** As a user, I can duplicate an entry using the duplicate action (button/icon).
   - **Visible actions/components:**
     - Trigger duplicate from the entry actions UI (duplicate button/icon).
     - A duplicated entry appears in the calendar view — NEEDS CLARIFICATION (placement and what fields are duplicated).
   - **Data considerations (UI-only):**
     - Duplicated entry should visually match the original’s displayed data (title/description/time/date) to the extent those are shown on the entry block — NEEDS CLARIFICATION (exact duplication behavior).
   - **Visual states in scope:** Follow the design system. Default/idle calendar view after duplication.
   - **Out of scope for this story:** Visual states not defined in the design system.

5. **Drag entries through project tasks**
   - **User intent:** As a user, I can drag calendar entry blocks to change their **time slot position** within the calendar.
   - **Visible actions/components:**
     - Drag an entry block.
     - While dragging, the entry shows a dragging state (e.g., ghost/outline) per design system.
     - **Valid drop target:** Anywhere **inside the calendar** (any time slot/position in the grid).
     - Valid drop targets show a drop-target state (highlighted area) per design system.
     - Drop the entry; it moves to the new **time slot position** (drag affects **time slot position** only, not task/project assignment).
   - **Data displayed (UI-only):**
     - Entry block content remains visible during/after drag (description/time where shown). Position in calendar reflects the new time slot.
   - **Visual states in scope:** Follow the design system. Dragging state, drop-target state, selected state (if shown).
   - **Out of scope for this story:** Visual states not defined in the design system.
   - **Resolved:** Valid drop target = anywhere inside the calendar. Drag affects **time slot position** only.
