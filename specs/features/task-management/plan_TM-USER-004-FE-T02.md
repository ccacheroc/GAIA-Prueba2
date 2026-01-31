# TM-USER-004-FE-T02 — Implementation Plan

**Source ticket**: `specs/features/task-management/tickets.md` → **TM-USER-004-FE-T02**  
**Related user story**: TM-USER-004 (Delete Task)  
**Plan version**: v1.0 — (AI Agent, 2026-01-31 23:20)  
**Traceability**: Delete Animation (Fade out + Collapse).

---

## 1) Context & Objective

**Ticket summary:**  
Smooth removal of tasks. Fade out opacity, then collapse height.

---

## 2) Scope

### In Scope
- **Animation:**
  - `classList.add('removing')`.
  - CSS: `opacity: 0`, `transform: scale(0.9)`.
  - On transition end -> `height: 0`, `margin: 0`, `padding: 0`.
  - On second transition end -> remove from DOM.

---

## 3) Detailed Work Plan

### Task 1: CSS Transitions

**Code:**
```css
.task-card {
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  overflow: hidden; /* Needed for height collapse */
}
.task-card.removing {
  opacity: 0;
  transform: scale(0.9);
  pointer-events: none;
}
.task-card.collapsed {
  height: 0;
  margin: 0;
  padding: 0;
  border: 0;
}
```

### Task 2: JS Logic

**Logic:**
```javascript
const deleteWithAnim = async (el) => {
  el.classList.add('removing');
  await wait(200);
  el.classList.add('collapsed');
  await wait(300); // Wait for height collapse
  el.remove();
};
```

---

## 8) Completion Criteria

**This ticket is DONE when:**
1. Tasks don't just "pop" out of existence.
2. The list slides up smoothly to fill the gap.
