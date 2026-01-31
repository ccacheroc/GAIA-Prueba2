# TM-USER-001-FE-T03 — Implementation Plan

**Source ticket**: `specs/features/task-management/tickets.md` → **TM-USER-001-FE-T03**  
**Related user story**: TM-USER-001 (View Task List)  
**Plan version**: v1.0 — (AI Agent, 2026-01-31 22:00)  
**Traceability**: Implements core logic for data loading and rendering.

---

## 1) Context & Objective

**Ticket summary:**  
Implement the JavaScript logic required to load tasks from LocalStorage, render them into the DOM ensuring security (XSS prevention), and manage the UI state (counter, empty state). This ticket connects the visual shell (T01/T02) with data persistence.

**Business value:**  
This is the "brain" of the application view. Without this, the app is just a static mockup. Correct implementation ensures data integrity, security, and performance.

**Impacted entities/tables:**  
- `app.js` (Main logic)
- `localStorage` (Key: `taskflow-tasks`)

**Impacted services/modules:**  
- `TaskManager` (New module/class)
- `TaskRenderer` (New module/functions)

**Impacted tests or business flows:**  
- "View Task List" flow.
- "Empty State" flow.

---

## 2) Scope

### In Scope
- **Data Layer:**
  - Wrapper for `localStorage` (`safeLocalStorage`).
  - Loading tasks (`loadTasks`).
  - Error handling (if storage is full or disabled).
- **Business Logic:**
  - Sorting: Pending > Completed; Newest > Oldest.
  - Counter calculation.
- **Presentation Layer (DOM):**
  - Robust `renderTaskList` function.
  - XSS-safe Element creation (`textContent`).
  - Empty state toggling.
  - Counter text update (Spanish pluralization).
- **Initialization:**
  - `DOMContentLoaded` event listener.

### Out of Scope
- **Task Interaction:** No add, delete, or toggle completion logic (handled in future tickets: TM-USER-002, 003, 004).
- **Animations:** CSS class application only, no JS-driven animations.
- **Form Handling:** No input processing yet.

### Assumptions
- `index.html` has IDs set in T01 (`#task-list`, `#task-counter`, `#empty-state`).
- `styles.css` has classes set in T02 (`.task-card`, `.task-card--completed`).
- Data structure for a task is: `{ id: string, text: string, completed: boolean, createdAt: number }`.

---

## 3) Detailed Work Plan (TDD + BDD)

> **Note on TDD for Client-Side JS:** "Test" here refers to checking the logic outputs, usually via browser console or unit-test-like inline checks during dev.
> 1. **Data Load Test:** Verify manually constructed JSON in localStorage loads correctly.
> 2. **XSS Test:** Verify `<script>` tags in task text render as string literals.
> 3. **Sort Test:** Verify order of mixed tasks.

### 3.1 Test-first sequencing

**Step 1: Mock Data Setup**  
- Create a manual entry in `localStorage` with edge cases (empty list, mixed list, XSS payload).

**Step 2: Logic Implementation**  
- Implement `TaskManager.load()`.
- Implement `render()`.
- Implement `sort()`.

**Step 3: Verification**  
- Reload page and check DOM against Expected Result.

### 3.2 NFR hooks

- **Security:** Use `document.createTextNode` or `element.textContent`. Never `innerHTML`.
- **Performance:** Use `DocumentFragment` to batch DOM insertions (1 reflow instead of N).
- **Resilience:** Try/Catch block around `JSON.parse`.

---

## 4) Atomic Task Breakdown

### Task 1: Define Task Data Structure & Constants

**Purpose:**  
Define the "Schema" for the frontend data.  
**Traceability**: `TM-USER-001-FE-T03`

**Code Contract:**
```javascript
const STORAGE_KEY = 'taskflow-tasks';

/**
 * Task Interface:
 * {
 *   id: string (UUIDv4 or Date.now string),
 *   text: string,
 *   completed: boolean,
 *   createdAt: number (timestamp)
 * }
 */
```

---

### Task 2: Implement Storage Wrapper

**Purpose:**  
Safe interaction with LocalStorage (handle quotas, parse errors).  
**Traceability**: `TM-USER-001-FE-T03`

**Implementation Steps:**
1. `getStoredTasks()`: Returns Array. Try/Catch `JSON.parse`. Returns `[]` on error.
2. Handling: If `localStorage` is undefined (private mode), return empty array and log warning.

---

### Task 3: Implement Sorting Logic

**Purpose:**  
Ensure tasks appear in the correct business order.  
**Traceability**: `TM-USER-001-FE-T03`

**Logic:**
```javascript
function sortTasks(tasks) {
  return tasks.sort((a, b) => {
    // 1. Pending (false) before Completed (true)
    if (a.completed !== b.completed) return a.completed ? 1 : -1;
    // 2. Newest (larger timestamp) first
    return b.createdAt - a.createdAt;
  });
}
```

---

### Task 4: Implement DOM Renderer (Security Critical)

**Purpose:**  
Convert data to XSS-safe DOM elements.  
**Traceability**: `TM-USER-001-FE-T03`

**Implementation Steps:**
1. `createTaskElement(task)`:
   - Create `li.task-card`.
   - Add `.task-card--completed` if `task.completed`.
   - Create Checkbox (input type checkbox).
   - Create Text Span: `span.textContent = task.text`. **(CRITICAL)**.
   - Create Delete Button (Icon from SVG string).
2. Use `DocumentFragment` to append all elements.
3. Clear `#task-list` (`innerHTML = ''`) before appending fragment.

---

### Task 5: Implement UI State Management

**Purpose:**  
Update Counter and Empty State visibility.  
**Traceability**: `TM-USER-001-FE-T03`

**Implementation Steps:**
1. `updateCounter(tasks)`:
   - Count `!t.completed`.
   - Text: `pendingCount === 1 ? '1 tarea pendiente' : '${pendingCount} tareas pendientes'`.
2. `toggleEmptyState(count)`:
   - If `count === 0`: Show `#empty-state`, Hide `#task-list`.
   - Else: Hide `#empty-state`, Show `#task-list`.

---

### Task 6: Main Initialization

**Purpose:**  
Boot the app.  
**Traceability**: `TM-USER-001-FE-T03`

**Implementation Steps:**
1. Listen for `DOMContentLoaded`.
2. Call `loadTasks()`.
3. Call `sortTasks()`.
4. Call `renderTaskList()`.
5. Call `toggleEmptyState()`.
6. Call `updateCounter()`.

---

## 5) Risks & Mitigations

| Risk | Impact | Probability | Mitigation |
|---|---|---|---|
| XSS vulnerability | Security Breach | Low (if plan followed) | Strict use of `textContent`. Audit this specific line code. |
| corrupted localStorage data | App Crash | Low | Robust Try/Catch in JSON parsing. Fallback to empty array. |

---

## 6) Dependencies

**Upstream:**
- TM-USER-001-FE-T01 (DOM elements must exist)
- TM-USER-001-FE-T02 (CSS classes must exist)

**Downstream:**
- TM-USER-002, 003, 004 (Will reuse `render` logic logic)

---

## 7) Acceptance Criteria (From Ticket)

- [ ] Tasks load from localStorage.
- [ ] Sorting is correct (Pending > Completed, Newest > Oldest).
- [ ] XSS Safe (Checked via manual test payload).
- [ ] Empty state toggles correctly.
- [ ] Counter grammar is correct in Spanish.
- [ ] No console errors.

---

## 8) Completion Criteria

**This ticket is DONE when:**
1. `app.js` contains the complete rendering logic.
2. Manually adding a task to `localStorage` (via Console) and reloading the page displays it correctly with proper styling.
3. The empty state appears when storage is cleared.
