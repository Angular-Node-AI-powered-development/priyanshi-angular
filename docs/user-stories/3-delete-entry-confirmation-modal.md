# Story: Delete calendar entry with confirmation modal

Source: [EPIC-Calendar-Entries.md](../EPIC-Calendar-Entries.md) · [USER-STORIES-Calendar-Entries.md](../USER-STORIES-Calendar-Entries.md)

---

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
