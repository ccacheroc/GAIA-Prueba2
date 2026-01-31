# TM-USER-002-FE-T02 — Implementation Plan

**Source ticket**: `specs/features/task-management/tickets.md` → **TM-USER-002-FE-T02**  
**Related user story**: TM-USER-002 (Add New Task)  
**Plan version**: v1.0 — (AI Agent, 2026-01-31 22:20)  
**Traceability**: Implements core logic for adding tasks.

---

## 1) Context & Objective

**Ticket summary:**  
Implement the JavaScript logic to capture the "Add Task" intention (via form submit), validate the input, create a new task object, persist it to LocalStorage, and update the UI immediately. This is the main "Create" operation in the CRUD cycle.

**Business value:**  
Allows the user to actually use the application. This transforms the read-only view into an interactive tool. Robust validation and error handling ensure a frustration-free experience.

**Impacted entities/tables:**  
- `localStorage` (Key: `taskflow-tasks` append)
- `app.js` (Add function)

**Impacted tests or business flows:**  
- "Add Task" Flow.
- "Form Validation" Flow.

---

## 2) Scope

### In Scope
- **Event Handling:**
  - `submit` event on `#task-form`.
  - `input` event (to clear error on type).
- **Validation Logic:**
  - `trim()` whitespace.
  - Reject empty strings.
  - (Nice to have) Max length check.
- **Data Logic:**
  - Create Task Object: `{ id: UUID, text: string, completed: false, createdAt: number }`.
  - `addTask(task)` function.
  - `saveTasksToLocalStorage()`.
- **UI Logic:**
  - `showError(msg, timeout)`.
  - `hideError()`.
  - Clear input & focus.
  - Call `renderTaskList()` (or optimized append).
- **Persistence Error Handling:**
  - Quota Exceeded handling.

### Out of Scope
- **Animations:** Slide-in animations are T03.
- **Metrics:** T04.

### Assumptions
- `TaskManager` class exists (from TM-USER-001-FE-T03).
- Input UI exists (T01).

---

## 3) Detailed Work Plan (TDD + BDD)

> **Note on TDD:**
> 1. **Validation Test:** Submit empty -> Error message?
> 2. **Persistence Test:** Add task -> Reload -> Is it there?
> 3. **Format Test:** Check JSON structure of new task.

### 3.1 Test-first sequencing

**Step 1: Wire Events**  
- Console log on submit. Prevent default.

**Step 2: Implement Validation**  
- Check input value. Show error if empty.

**Step 3: Implement Add Logic**  
- Create object. Push to array. Save. Render.

**Step 4: Persistence Check**  
- Manual verification.

### 3.2 NFR hooks

- **Performance:** Ensure `addTask` takes < 50ms (logic only).
- **Security:** Sanitize input? (We use `textContent` on render, so storage can contain raw text safely, but adhering to length limits is good).
- **Resilience:** Handle `QuotaExceededError`.

---

## 4) Atomic Task Breakdown

### Task 1: DOM Elements & Event Listeners

**Purpose:**  
Connect the UI to the Logic.  
**Traceability**: `TM-USER-002-FE-T02`

**Implementation Steps:**
1. Select `#task-form`, `#new-task-input`, `#task-error`.
2. form.addEventListener('submit', handleAddTask).
3. input.addEventListener('input', hideError).

---

### Task 2: Implement Validation Logic

**Purpose:**  
Prevent bad data.  
**Traceability**: `TM-USER-002-FE-T02`

**Logic:**
```javascript
const text = input.value.trim();
if (!text) {
  showError("Por favor, escribe una tarea");
  return;
}
```

---

### Task 3: Implement Error UI Functions

**Purpose:**  
User feedback.  
**Traceability**: `TM-USER-002-FE-T02`

**Methods:**
- `showError(msg)`: set textContent, remove `.hidden`. Use `setTimeout` (3s) to define auto-hide.
- `hideError()`: clear text, add `.hidden`.

---

### Task 4: Implement Add Task (Data Layer)

**Purpose:**  
Construct and save data.  
**Traceability**: `TM-USER-002-FE-T02`

**Methods:**
1. `createTaskObject(text)`: Returns object with `id: Date.now().toString()`, `createdAt: Date.now()`.
2. `TaskManager.add(task)`:
   - `this.tasks.unshift(task)`.
   - `this.save()`.

**Persistence Upgrade:**
- Update `save()` method in `TaskManager` to catch `QuotaExceededError`.
- If error: `showError("Memoria llena. Borra tareas antiguas.")`, rollback array change.

---

### Task 5: Integrate & Render

**Purpose:**  
Update the view.  
**Traceability**: `TM-USER-002-FE-T02`

**Steps:**
1. On success:
   - Call `renderTaskList()`.
   - Clear input value.
   - `input.focus()`.
   - Update Counter.

---

## 5) Risks & Mitigations

| Risk | Impact | Probability | Mitigation |
|---|---|---|---|
| LocalStorage Full | Save Fail | Very Low (Text data is small) | Implement Quota handling. |
| User spams Enter key | Duplicate Tasks | Medium | Disable button while processing (though sync logic is fast enough usually). |

---

## 6) Dependencies

**Upstream:**
- TM-USER-002-FE-T01 (Form UI)
- TM-USER-001-FE-T03 (TaskManager base)

**Downstream:**
- TM-USER-002-FE-T03 (Animations)

---

## 7) Acceptance Criteria (From Ticket)

- [ ] Tasks can be added via button or Enter.
- [ ] Empty input shows error.
- [ ] Error hides after 3s.
- [ ] Input clears and focuses on success.
- [ ] Special chars stored correctly.
- [ ] Quota error handled.

---

## 8) Completion Criteria

**This ticket is DONE when:**
1. A user can type a task, hit Enter, and see it appear in the list.
2. The task persists after reload.
3. Empty submissions trigger a visible error message.
