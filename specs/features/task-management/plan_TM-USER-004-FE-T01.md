# TM-USER-004-FE-T01 — Implementation Plan

**Source ticket**: `specs/features/task-management/tickets.md` → **TM-USER-004-FE-T01**  
**Related user story**: TM-USER-004 (Delete Task)  
**Plan version**: v1.0 — (AI Agent, 2026-01-31 22:55)  
**Traceability**: Implements core logic for deleting tasks.

---

## 1) Context & Objective

**Ticket summary:**  
Implement the logic to permanently delete a task. This creates the "D" in CRUD. It requires event handling, array filtering, storage update, and DOM removal.

**Business value:**  
Users need to remove mistakes or clutter.

**Impacted entities/tables:**  
- `localStorage` (Remove item)
- `app.js` (Delete function)

**Impacted tests or business flows:**  
- "Delete Task" Flow.

---

## 2) Scope

### In Scope
- **Interaction:**
  - `click` event on delete button (`.btn-delete`).
  - Keyboard support (Enter/Space).
- **Data Logic:**
  - `TaskManager.delete(id)`.
  - Filter `this.tasks`.
  - Save.
- **UI Logic:**
  - Remove element from DOM.
  - Update Counter.
  - Show Empty State if list becomes empty.
  - **Focus Management**: Move focus to *next* logical element.

### Out of Scope
- **Fade-out animation:** (T02 triggers animation first, here we just remove).
- **Undo:** Out of scope.

---

## 3) Detailed Work Plan

### 3.1 Test-first sequencing

**Step 1: Event Wiring**  
- Log ID on delete click.

**Step 2: Logic**  
- Delete ID 123 -> Check array length.

**Step 3: DOM**  
- Remove `li`. Check empty state trigger.

### 3.2 NFR hooks

- **Accessibility:** 
  - `aria-label` like "Eliminar tarea [Texto de tarea]".
  - **Critical Focus Management:** When a focused element is deleted, focus is lost (goes to `body`). We MUST manually set focus to the next task or the input field.

---

## 4) Atomic Task Breakdown

### Task 1: Implement Delete Logic (Data)

**Purpose:**  
Remove from state.  
**Traceability**: `TM-USER-004-FE-T01`

**Logic:**
```javascript
TaskManager.delete = function(id) {
  this.tasks = this.tasks.filter(t => t.id !== id);
  this.save();
};
```

### Task 2: Implement Event & UI

**Purpose:**  
Handle removal.  
**Traceability**: `TM-USER-004-FE-T01`

**Steps:**
1. Delegate click on `#task-list`.
2. Map to ID.
3. **Determine Focus Target**: `nextSibling` button or `previousSibling` button?
4. Call `TaskManager.delete`.
5. `element.remove()`.
6. `renderTaskList()` (re-render might be cleaner for list integrity + empty state check).
   - If using `element.remove()`, manually call `updateCounter()` and `toggleEmptyState()`. This is better for animations (T02).
7. Apply Focus to target.

### Task 3: ARIA Announcements

**Purpose:**  
"Tarea eliminada" feedback.  
**Traceability**: `TM-USER-004-FE-T01`

**Action:**
- Update live region.

---

## 5) Risks & Mitigations

| Risk | Impact | Probability | Mitigation |
|---|---|---|---|
| Accidental deletes | Data Loss | Medium | Use `confirm()`? (Specs say "No Undo", "Rapid Delete". A confirmation dialog slows down. Maybe a Toast with "Eliminado" is enough. Ticket doesn't specify confirm dialog, implies direct action). |

---

## 6) Dependencies

**Upstream:**
- TM-USER-001-FE-T03

**Downstream:**
- TM-USER-004-FE-T02 (Animations)

---

## 7) Acceptance Criteria (From Ticket)

- [ ] Delete button removes task.
- [ ] Task removed from Storage.
- [ ] Empty state appears if last one deleted.
- [ ] Focus moves logically.
- [ ] Screen reader announces deletion.

---

## 8) Completion Criteria

**This ticket is DONE when:**
1. Deleting a task works reliably.
2. The UI state remains consistent (counters, empty message).
3. The keyboard focus is not lost.
