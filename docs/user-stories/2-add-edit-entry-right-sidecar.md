# Story: Add and edit calendar entry in right sidecar

Source: [EPIC-Calendar-Entries.md](../EPIC-Calendar-Entries.md) · [USER-STORIES-Calendar-Entries.md](../USER-STORIES-Calendar-Entries.md)

---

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
