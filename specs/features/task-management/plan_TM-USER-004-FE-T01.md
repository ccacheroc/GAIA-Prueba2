# TM-USER-004-FE-T01 — Implementation Plan

**Source ticket**: `specs/features/task-management/tickets.md` → **TM-USER-004-FE-T01**  
**Related user story**: TM-USER-004 (Delete Task)  
**Plan version**: v1.0 — (AI Agent, 2026-01-31 23:29)  
**Traceability**: Implements core logic and UI interaction for deleting tasks.

---

## 1) Context & Objective

**Ticket summary:**  
Implement the logic to remove a task from the list permanently. This involves handling the click on the delete button, updating the data model (filtering out the ID), persisting the change, and removing the element from the DOM with proper state updates (counter, empty state).

**Business value:**  
Users need to remove error entries or clean up their list.

**Impacted entities/tables:**  
- `localStorage` (Array update)
- `app.js` (Delete function)

**Impacted tests or business flows:**  
- "Delete Task" Flow.

---

## 2) Scope

### In Scope
- **Interaction:**
  - `click` event on `.delete-btn`.
  - Delegation pattern (listener on `#task-list`).
- **Data Logic:**
  - Filter out task by ID.
  - Save to LocalStorage.
- **UI Updates:**
  - Remove element from DOM.
  - Update Counter.
  - Show Empty State if list becomes empty.
  - `confirm()` dialog? (Ticket says T01 is Logic, maybe confirmation is UX refinement. I will skip native confirm for speed unless specified, assuming "Undo" is better UX, but for MVP we will just delete). *Decision: Direct delete for now as per "Fast UI" philosophy, relying on simple logic.* (Actually, strict DoD usually suggests confirmation for destructive actions, but for a ToDo app, direct delete is common. I will assume direct delete for speed).

### Out of Scope
- **Undo Toast:** Advanced UX (T02).
- **Batch Delete:** T03.

---

## 3) Detailed Work Plan

### 3.1 Test-first sequencing

**Step 1: Event Delegation**  
- Ensure `.delete-btn` click is captured.

**Step 2: Data Update**  
- Remove item from array -> Check LocalStorage.

**Step 3: UI Update**  
- `element.remove()`.
- Check if `ul` is empty -> Show `empty-state`.

### 3.2 NFR hooks

- **Accessibility:** Button already has `aria-label`. Focus management: If deleting focused element, move focus to next/prev or list container.

---

## 4) Atomic Task Breakdown

### Task 1: Implement Delete Logic (Data)

**Purpose:**  
Update state.  
**Traceability**: `TM-USER-004-FE-T01`

**Logic:**
```javascript
TaskManager.deleteTask = function(id) {
  this.tasks = this.tasks.filter(t => t.id !== id);
  this.displayTasks = this.getSortedTasks(); // Update view model if needed
  this.save();
};
```

### Task 2: Implement Event Handler & UI

**Purpose:**  
Connect DOM to Logic.  
**Traceability**: `TM-USER-004-FE-T01`

**Steps:**
1. Update `handleTaskChange` or add `handleTaskAction` (click listener).
2. Detect `.delete-btn` or its SVG children.
3. Call `deleteTask(id)`.
4. Call `DOMRenderer.removeTaskElement(id)`.
5. Update counter.

### Task 3: DOM Removal Helper

**Purpose:**  
Clean DOM update without full re-render.  
**Traceability**: `TM-USER-004-FE-T01`

**Logic (DOMRenderer):**
```javascript
removeTaskElement(id) {
  const el = this.elements.taskList.querySelector(`[data-id="${id}"]`);
  if (el) {
    el.remove(); // Or animate out first if T02
    // Check empty state
    if (this.elements.taskList.children.length === 0) {
      this.toggleEmptyState(true);
    }
  }
}
```

---

## 5) Risks & Mitigations

| Risk | Impact | Probability | Mitigation |
|---|---|---|---|
| Accidental deletes | User frustration | Med | N/A for this ticket (Undo is separate ticket). |

---

## 6) Dependencies

**Upstream:**
- TM-USER-001-FE-T03 (Base App)

**Downstream:**
- TM-USER-004-FE-T02 (Delete Animations)

---

## 7) Acceptance Criteria (From Ticket)

- [ ] Clicking delete button removes task.
- [ ] Task is removed from LocalStorage.
- [ ] Counter updates.
- [ ] Empty state appears if last task deleted.

---

## 8) Completion Criteria

**This ticket is DONE when:**
1. You can delete tasks and they stay deleted after refresh.
