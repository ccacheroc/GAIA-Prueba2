# TM-USER-003-FE-T01 — Implementation Plan

**Source ticket**: `specs/features/task-management/tickets.md` → **TM-USER-003-FE-T01**  
**Related user story**: TM-USER-003 (Mark Task as Completed)  
**Plan version**: v1.0 — (AI Agent, 2026-01-31 22:50)  
**Traceability**: Implements core logic for toggling task state.

---

## 1) Context & Objective

**Ticket summary:**  
Implement the logic to toggle a task's completion status. This involves listening for user interaction (checkbox click or Space key), updating the data model, persisting changes, and updating the visual state (counter and task style).

**Business value:**  
Completing tasks is the primary reward mechanism for the user. It must feel responsive and reliable.

**Impacted entities/tables:**  
- `localStorage` (Update `completed` flag)
- `app.js` (Toggle function)

**Impacted tests or business flows:**  
- "Complete Task" Flow.
- "Undo Completion" Flow.

---

## 2) Scope

### In Scope
- **Interaction:**
  - `change` event on `.task-checkbox`.
  - Delegation pattern (listener on `#task-list`).
- **Data Logic:**
  - Find task by ID.
  - Invert `completed` boolean.
  - Re-sort tasks (Completed move to bottom).
  - Save to LocalStorage.
- **UI Updates:**
  - Toggle `.task-card--completed` class.
  - Update Counter.
  - ARIA Live announcement ("Tarea completada").

### Out of Scope
- **Advanced Animations:** Confetti/Sparkles are T02.
- **Metrics:** Completion rate metrics are T03.

### Assumptions
- Task ID is stored in `data-id` attribute of the task card or checkbox.

---

## 3) Detailed Work Plan

### 3.1 Test-first sequencing

**Step 1: Event Delegation**  
- Verify clicking a checkbox logs the ID.

**Step 2: Data Update**  
- Toggle boolean -> Check LocalStorage.

**Step 3: Render Update**  
- Verify class is added/removed.
- Verify counter updates.

### 3.2 NFR hooks

- **Accessibility:** Use `aria-checked` on custom checkboxes (if not using native input). If native input, `checked` attribute suffices. Live Region update is critical.
- **Performance:** Debounce checking if user clicks rapidly? (Actually, native checkbox handles this well, but data sync should be debounced or just fast enough).

---

## 4) Atomic Task Breakdown

### Task 1: Implement Toggle Logic (Data)

**Purpose:**  
Update state.  
**Traceability**: `TM-USER-003-FE-T01`

**Logic:**
```javascript
TaskManager.toggle = function(id) {
  const task = this.tasks.find(t => t.id === id);
  if (task) {
    task.completed = !task.completed;
    this.sort(); // Re-sort to move completed to bottom
    this.save();
    return task; // Return updated task for UI
  }
};
```

### Task 2: Implement Event Handler & UI

**Purpose:**  
Connect DOM to Logic.  
**Traceability**: `TM-USER-003-FE-T01`

**Steps:**
1. Listener on `#task-list` for `change`.
2. Get ID from `e.target.closest('.task-card').dataset.id`.
3. Call `TaskManager.toggle(id)`.
4. Call `renderTaskList()` (Full re-render needed for re-sorting).
5. **Optimized approach:** If we want animation (T02), full re-render hurts.
   - *Refinement:* For T01, full re-render is acceptable MVP. T02 will introduce "FLIP" or transition delay.

### Task 3: ARIA Announcements

**Purpose:**  
Screen reader feedback.  
**Traceability**: `TM-USER-003-FE-T01`

**Steps:**
- Use a hidden live region (`#a11y-announcer`).
- Set text: "Tarea 'X' marcada como completada/pendiente".

---

## 5) Risks & Mitigations

| Risk | Impact | Probability | Mitigation |
|---|---|---|---|
| Re-render kills focus | Usability Fail | High | Store `document.activeElement.id` before render, restore focus after. |

---

## 6) Dependencies

**Upstream:**
- TM-USER-001-FE-T03 (Base Render)

**Downstream:**
- TM-USER-003-FE-T02 (Animations)

---

## 7) Acceptance Criteria (From Ticket)

- [ ] Checkbox toggles state.
- [ ] Task styling updates (opacity/strikethrough).
- [ ] Counter updates.
- [ ] Changes persist.
- [ ] Focus is managed (if re-rendering).

---

## 8) Completion Criteria

**This ticket is DONE when:**
1. Clicking a task's checkbox updates its state in visual and storage.
2. Completed tasks move to the bottom (via sort logic).
