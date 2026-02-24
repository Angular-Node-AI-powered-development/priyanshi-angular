# Story: Drag entry to change time slot within calendar

Source: [EPIC-Calendar-Entries.md](../EPIC-Calendar-Entries.md) · [USER-STORIES-Calendar-Entries.md](../USER-STORIES-Calendar-Entries.md)

---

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
