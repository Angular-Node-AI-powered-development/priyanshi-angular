# Story: View calendar entries with day/week/month navigation

Source: [EPIC-Calendar-Entries.md](../EPIC-Calendar-Entries.md) · [USER-STORIES-Calendar-Entries.md](../USER-STORIES-Calendar-Entries.md)

---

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
