# TM-USER-002-FE-T03 — Implementation Plan

**Source ticket**: `specs/features/task-management/tickets.md` → **TM-USER-002-FE-T03**  
**Related user story**: TM-USER-002 (Add New Task)  
**Plan version**: v1.0 — (AI Agent, 2026-01-31 22:25)  
**Traceability**: Enhances Add Task with Animations and Performance.

---

## 1) Context & Objective

**Ticket summary:**  
Enhance the "Add Task" experience by implementing a smooth slide-in animation for new items and optimizing the UI response time (optimistic updates, async storage).

**Business value:**  
Micro-interactions like this build the "Premium" feel. It gives visual confirmation of the action.

**Impacted entities/tables:**  
- `styles.css` (Animations)
- `app.js` (Async logic)

**Impacted tests or business flows:**  
- "Add Task" visual flow.

---

## 2) Scope

### In Scope
- **CSS Animations:**
  - `@keyframes slideIn`: TranslateY -10px -> 0, Opacity 0 -> 1.
  - Class `.task-enter-active` (or similar).
- **JS Optimization:**
  - Optimistic UI: Render immediately, save in background.
  - `requestAnimationFrame` for smooth frame start.

### Out of Scope
- **List Re-ordering animations** (FLIP technique is complex, scoped out for MVP unless library used). Only animating the *new* element.

---

## 3) Detailed Work Plan (TDD + BDD)

> **Note on TDD:**
> 1. **Visual Test:** Add task -> Does it slide in?
> 2. **Performance Test:** Measure time from "Enter" to "Paint".

### 3.1 Test-first sequencing

**Step 1: CSS Keyframes**  
- Define animation.

**Step 2: JS Modification**  
- Modify `addTask` to apply class to ONLY the new element.
- Ensure `renderTaskList` doesn't blow away the animation (i.e. use `prepend` instead of full re-render for this specific action).

### 3.2 NFR hooks

- **Performance:** Animation matches 60fps (transform/opacity only).

---

## 4) Atomic Task Breakdown

### Task 1: Define Animation Keyframes

**Purpose:**  
Create the visual movement.  
**Traceability**: `TM-USER-002-FE-T03`

**Code:**
```css
@keyframes slideInFromTop {
  0% {
    opacity: 0;
    transform: translateY(-20px);
  }
  100% {
    opacity: 1;
    transform: translateY(0);
  }
}

.anim-enter {
  animation: slideInFromTop 0.3s cubic-bezier(0.2, 0.8, 0.2, 1) forwards;
}
```

---

### Task 2: Implement Optimistic Rendering (Prepend)

**Purpose:**  
Avoid full list re-render which kills animations.  
**Traceability**: `TM-USER-002-FE-T03`

**Logic:**
Instead of `renderTaskList(allTasks)`, implement `prependTask(task)`:
1. Create element `li`.
2. Add `.anim-enter` class.
3. `ul.prepend(li)`.
4. Then calls `saveTasksToLocalStorage` (Async).

---

### Task 3: Performance Tuning

**Purpose:**  
Ensure UI is unblocked.  
**Traceability**: `TM-USER-002-FE-T03`

**Logic:**
- Wrap `localStorage.setItem` in `setTimeout(..., 0)` or `Promise.resolve().then(...)` to allow UI paint to happen first.

---

## 5) Risks & Mitigations

| Risk | Impact | Probability | Mitigation |
|---|---|---|---|
| Animation jank | Bad Feel | Low | Use GPU props. |
| Sync issues (Save fails but UI showed success) | User Trust | Low | If save fails (Quota), remove the element and show error (Rollback UI). |

---

## 6) Dependencies

**Upstream:**
- TM-USER-002-FE-T02 (Logic base)

---

## 7) Acceptance Criteria (From Ticket)

- [ ] New tasks slide in (300ms).
- [ ] Input clears < 50ms.
- [ ] Storage is async.
- [ ] No layout shifts.

---

## 8) Completion Criteria

**This ticket is DONE when:**
1. Adding a task looks smooth.
2. The UI feels instant.
