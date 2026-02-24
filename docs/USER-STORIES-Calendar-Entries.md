# User Stories: Calendar Entries

Source: [EPIC-Calendar-Entries.md](EPIC-Calendar-Entries.md) · Max 5 stories per epic.

---

### Story: View calendar entries with day/week/month navigation

As a **user**,
I want **to view calendar entries and navigate between day/week/month using next/previous arrows**,
so that **I can see my scheduled time entries across different time ranges**.

**Design Reference**
- Screen: Calendar Entries
- Interaction: Switch granularity (day/week/month) and use next/previous arrows to navigate; view entry blocks on the calendar grid

**Acceptance Criteria**
- Given I am on the Calendar Entries screen, when I switch to **Day** view and click **Next**, then the calendar advances by **one day**
- Given I am on the Calendar Entries screen, when I switch to **Week** view and click **Previous**, then the calendar goes back by **one week**
- Given I am on the Calendar Entries screen, when I switch to **Month** view and click **Next**, then the calendar advances by **one month**
- Given entries exist for the current date range, when the calendar renders, then **entry blocks** are visible on the grid with their visible data (description/time/date where shown)
- Visual state matches design (including all UI elements from Epic/UI Map, even if non-functional)
- NEEDS CLARIFICATION: Any REQ:/RULE:/EDGE notes in Figma affecting calendar behavior (not currently visible in extracted node)

**Visual Structure Reference**
- Epic specifies: header (title + metadata), calendar grid with time slots, entry blocks, granularity day/week/month, next/previous navigation
- UI Map specifies: header with metadata, calendar view grid (days/weeks/months), entry blocks, calendar navigation controls, selection indicators
- **Note**: Add entry, Edit entry (right sidecar), Delete/Duplicate actions, and drag-and-drop affordances should be present visually but may be **display-only** in this story if implemented in other stories

**Definition of Done**
- UI matches Figma
- Interaction works as described
- No unresolved assumptions

---

### Story: Add and edit calendar entry in right sidecar

As a **user**,
I want **to add a new entry and edit an existing entry using the right sidecar form**,
so that **I can record and update my time entries with the required details**.

**Design Reference**
- Screen: Calendar Entries
- Interaction: Click "Add entry" to open **right sidecar**; click an existing entry to open the **right sidecar** for edit; Save/Cancel

**Acceptance Criteria**
- Given I am on the Calendar Entries screen, when I click **Add entry**, then a **right sidecar** opens
- Given the right sidecar is open, when I enter values for **description**, **project:task**, **feature**, **billable**, **start time**, **end time**, and **date**, then the **duration is auto-calculated** from start/end and displayed as read-only/display-only
- Given the right sidecar is open, when I click **Save**, then the sidecar closes and the entry is shown on the calendar grid at the appropriate time slot (based on the saved time/date)
- Given the right sidecar is open, when I click **Cancel**, then the sidecar closes and no changes are applied
- Given I click an existing entry block, when the sidecar opens, then the sidecar shows the entry's current values for the same fields and allows updating them
- Visual state matches design (including all UI elements from Epic/UI Map, even if non-functional)
- NEEDS CLARIFICATION: Any REQ:/RULE:/EDGE notes in Figma affecting form fields/behavior (not currently visible in extracted node)

**Visual Structure Reference**
- Epic specifies: right sidecar; fields = description, project:task (dropdown), feature, billable, time (start, end, duration auto), date; Save/Cancel buttons
- UI Map specifies: side panels, inputs, dropdown/selects, date pickers, time pickers, buttons (Add entry, Save, Cancel), entry blocks on calendar
- **Note**: Delete/Duplicate actions and confirmation modal should be present visually but may be **disabled/display-only** in this story if implemented in other stories

**Definition of Done**
- UI matches Figma
- Interaction works as described
- No unresolved assumptions

---

### Story: Delete calendar entry with confirmation modal

As a **user**,
I want **to delete a calendar entry with a confirmation modal**,
so that **I can remove incorrect entries without accidental deletion**.

**Design Reference**
- Screen: Calendar Entries
- Interaction: Trigger delete (icon/button) → confirmation modal → confirm/cancel

**Acceptance Criteria**
- Given I can see an entry on the calendar, when I trigger the **delete** action for that entry, then a **confirmation modal** appears
- Given the confirmation modal is shown, when I click **Cancel**, then the modal closes and the entry remains unchanged
- Given the confirmation modal is shown, when I click **Confirm**, then the modal closes and the entry is removed from the calendar view
- Visual state matches design (including all UI elements from Epic/UI Map, even if non-functional)
- **Clarified:** Button labels are basic as expected in that scenario (e.g. Confirm / Cancel). The modal does **not** display any entry-identifying info.

**Visual Structure Reference**
- Epic specifies: delete icon/button, confirmation modal, confirm + cancel actions; states follow design system
- UI Map specifies: delete action, modal/side panels, active/open modal state, confirmation state (not explicitly shown in UI map)
- **Note**: Add/Edit right sidecar and Duplicate action should be present visually but may be **disabled/display-only** in this story if implemented in other stories

**Definition of Done**
- UI matches Figma
- Interaction works as described
- No unresolved assumptions

---

### Story: Duplicate calendar entry

As a **user**,
I want **to duplicate a calendar entry using the duplicate action**,
so that **I can quickly create a similar entry without re-entering details**.

**Design Reference**
- Screen: Calendar Entries
- Interaction: Trigger duplicate (icon/button) and observe a duplicated entry on the calendar

**Acceptance Criteria**
- Given I can see an entry on the calendar, when I trigger the **duplicate** action for that entry, then a **duplicated entry** appears on the calendar
- Given a duplicated entry is created, when it is displayed, then it is placed in the **same time slot** and **all fields** (description, project:task, feature, billable, time, date) are duplicated from the original
- Visual state matches design (including all UI elements from Epic/UI Map, even if non-functional)
- **Clarified:** Duplicated entry is placed in the same time slot. All fields are duplicated.

**Visual Structure Reference**
- Epic specifies: duplicate icon/button; duplicated entry visible in calendar view
- UI Map specifies: duplicate action, entry blocks, calendar grid; "Delete, Duplicate, Add entries" section
- **Note**: Delete confirmation modal and drag-and-drop affordances should be present visually but may be **disabled/display-only** in this story if implemented in other stories

**Definition of Done**
- UI matches Figma
- Interaction works as described
- No unresolved assumptions

---

### Story: Drag entry to change time slot within calendar

As a **user**,
I want **to drag an entry to a different time slot anywhere within the calendar**,
so that **I can reschedule entries quickly by moving them on the grid**.

**Design Reference**
- Screen: Calendar Entries
- Interaction: Drag entry block → drop anywhere inside the calendar grid → time slot position changes

**Acceptance Criteria**
- Given I can see an entry block on the calendar, when I drag it, then the entry shows a **dragging state** per the design system
- Given I am dragging an entry, when I move over the calendar grid, then valid drop targets within the calendar show a **drop-target state** per the design system
- Given I drop the entry anywhere inside the calendar, when the drop completes, then the entry's **time slot position changes** to the dropped position
- Given I drag and drop an entry, when the drop completes, then only **time slot position** changes (not task/project assignment)
- Visual state matches design (including all UI elements from Epic/UI Map, even if non-functional)
- NEEDS CLARIFICATION: Any REQ:/RULE:/EDGE notes in Figma affecting drag constraints (not currently visible in extracted node)

**Visual Structure Reference**
- Epic specifies: drag affects time slot position; valid drop = anywhere inside calendar; dragging and drop-target states follow design system
- UI Map specifies: dragging entries section, dragging state, drop-target state, calendar grid with time slots, entry blocks
- **Note**: Add/Edit right sidecar, Delete confirmation modal, and Duplicate action should be present visually but may be **disabled/display-only** in this story if implemented in other stories

**Definition of Done**
- UI matches Figma
- Interaction works as described
- No unresolved assumptions
