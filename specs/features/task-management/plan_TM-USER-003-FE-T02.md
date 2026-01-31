# TM-USER-003-FE-T02 — Implementation Plan

**Source ticket**: `specs/features/task-management/tickets.md` → **TM-USER-003-FE-T02**  
**Related user story**: TM-USER-003 (Mark Task as Completed)  
**Plan version**: v1.0 — (AI Agent, 2026-01-31 23:10)  
**Traceability**: Checkbox & Celebration Animations.

---

## 1) Context & Objective

**Ticket summary:**  
Add "Delight" to task completion. Bouncy checkbox, celebration burst, smooth strikethrough.

---

## 2) Scope

### In Scope
- **Checkbox:** Bounce animation on check.
- **Celebration:** Confetti CSS effect (using pseudo-elements or minimal JS).
- **Strikethrough:** Transition `text-decoration-color` (simulated via background-size or opacity).

---

## 3) Detailed Work Plan

### Task 1: Checkbox Bounce

**Code:**
```css
@keyframes check-bounce {
  0% { transform: scale(1); }
  50% { transform: scale(1.2); }
  100% { transform: scale(1); }
}
.task-checkbox:checked + label {
  animation: check-bounce 0.2s cubic-bezier(.17,.67,.83,.67);
}
```

### Task 2: Confetti Trigger

**Logic:**
- On toggle true:
- Spawn 5-10 `span.confetti` elements at cursor position.
- Animate them out.
- Remove from DOM after 1s.

---

## 8) Completion Criteria

**This ticket is DONE when:**
1. Completing a task feels rewarding/fun.
