# Story: Duplicate calendar entry

Source: [EPIC-Calendar-Entries.md](../EPIC-Calendar-Entries.md) · [USER-STORIES-Calendar-Entries.md](../USER-STORIES-Calendar-Entries.md)

---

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
