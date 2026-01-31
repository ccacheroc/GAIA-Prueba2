# User Stories: Task Management

## Introduction

This document defines the user stories required to deliver the **Task Management** feature. These stories cover the complete lifecycle of task operations: viewing, creating, completing, and deleting tasks.

**Feature Objectives:**
- Enable users to add their first task within <5 seconds of page load
- Achieve ≥3 tasks added per session (Daily Active Usage metric)
- Deliver a "wow factor" experience in 80% of usability tests
- Maintain Lighthouse Performance Score ≥90/100

**Feature Scope:**
This feature delivers a client-side, LocalStorage-persisted task management system with premium visual design, micro-animations, and WCAG AA accessibility compliance. It explicitly excludes authentication, backend synchronization, and advanced features (categories, due dates, search).

---

## User Stories

### TM-USER-001: View Task List

**As an** individual user  
**I want** to see all my tasks in a visually organized list  
**So that** I can quickly understand what I need to do and track my progress

**Priority:** High (MVP Core)  
**Estimated Complexity:** Medium  
**Dependencies:** None

#### Acceptance Criteria

##### Scenario 1: Happy Path — View Populated Task List
```gherkin
Given I have previously created 5 tasks (3 pending, 2 completed)
And I open the application
When the page has finished loading
Then I should see a list of all 5 tasks
And pending tasks should appear before completed tasks
And each task should display:
  | Element | Requirement |
  | Task text | Full text visible |
  | Completion checkbox | Unchecked for pending, checked for completed |
  | Delete button | Visible on hover (desktop) or always visible (mobile) |
And pending tasks should have normal text styling
And completed tasks should have strikethrough text and reduced opacity
And the task counter should display "3 tareas pendientes"
And the list should be scrollable if tasks exceed viewport height
```

##### Scenario 2: Edge Case — Empty State (No Tasks)
```gherkin
Given I have no tasks in my list
And I open the application
When the page has finished loading
Then I should see an empty state illustration
And I should see the message "¡Todo listo! Añade tu primera tarea"
And the task input field should be prominently displayed
And the task counter should display "0 tareas pendientes"
And no task list container should be visible
```

##### Scenario 3: Edge Case — LocalStorage Unavailable
```gherkin
Given my browser does not support localStorage
Or localStorage is disabled by browser settings
When I attempt to load the application
Then I should see an error message "Tu navegador no soporta persistencia de tareas. Las tareas se perderán al recargar."
And the application should still allow me to use it for the current session
And a warning icon should be displayed in the header
```

##### Scenario 4: Performance — Large Task List
```gherkin
Given I have 100 tasks in my list
When I open the application
Then the page should reach First Contentful Paint in <800ms
And the Time to Interactive should be <1.5 seconds
And scrolling should be smooth (60fps)
And no visual jank should occur during rendering
```

##### Scenario 5: Accessibility — Keyboard Navigation
```gherkin
Given I am a keyboard-only user
And I have 3 tasks in my list
When I press Tab repeatedly
Then focus should move through:
  | Element | Order |
  | Task input field | 1 |
  | Add button | 2 |
  | First task checkbox | 3 |
  | First task delete button | 4 |
  | Second task checkbox | 5 |
  | Second task delete button | 6 |
  | Third task checkbox | 7 |
  | Third task delete button | 8 |
And each focused element should have a visible focus indicator
And the focus indicator should have ≥3:1 contrast ratio with background
```

##### Scenario 6: Accessibility — Screen Reader Support
```gherkin
Given I am using a screen reader
And I have 2 tasks: "Buy groceries" (pending) and "Call dentist" (completed)
When I navigate the task list
Then the screen reader should announce:
  | Element | Announcement |
  | Task count | "3 tareas pendientes" with aria-live="polite" |
  | First task | "Checkbox not checked, Buy groceries" |
  | First delete button | "Delete task: Buy groceries" |
  | Second task | "Checkbox checked, Call dentist" |
  | Second delete button | "Delete task: Call dentist" |
```

##### Scenario 7: Security — XSS Prevention
```gherkin
Given a malicious user attempts to inject HTML/JavaScript
When I create a task with text "<script>alert('XSS')</script>"
Then the task text should be rendered as plain text
And the script tag should NOT execute
And the task should display exactly: "<script>alert('XSS')</script>"
```

##### Scenario 8: i18n — Spanish UI Labels
```gherkin
Given the application uses Spanish for UI labels
When I view the task list
Then all interface text should be in Spanish (Castilian):
  | UI Element | Spanish Text |
  | Empty state message | "¡Todo listo! Añade tu primera tarea" |
  | Task counter (1 task) | "1 tarea pendiente" |
  | Task counter (multiple) | "X tareas pendientes" |
  | Input placeholder | "¿Qué necesitas hacer?" |
  | Add button | "Añadir" |
```

---

### TM-USER-002: Add New Task

**As an** individual user  
**I want** to quickly add a new task with minimal friction  
**So that** I can capture thoughts and to-dos without interrupting my workflow

**Priority:** High (MVP Core)  
**Estimated Complexity:** Medium  
**Dependencies:** TM-USER-001 (viewing)

#### Acceptance Criteria

##### Scenario 1: Happy Path — Add Task via Button Click
```gherkin
Given I am on the task management application
And the task input field is empty
When I type "Buy milk" in the input field
And I click the "Añadir" button
Then a new task should be created with:
  | Property | Value |
  | text | "Buy milk" |
  | completed | false |
  | id | Unique timestamp or UUID |
  | createdAt | Current timestamp |
And the task should appear at the top of the pending tasks list
And the input field should be cleared automatically
And I should see a slide-in animation (300ms duration)
And the task counter should increment to "1 tarea pendiente"
And the task should be persisted to localStorage
```

##### Scenario 2: Happy Path — Add Task via Enter Key
```gherkin
Given I am on the task management application
And the task input field is focused
When I type "Call dentist"
And I press the Enter key
Then a new task should be created with text "Call dentist"
And the task should appear in the list with slide-in animation
And the input field should be cleared and retain focus
And I should be able to immediately type another task
```

##### Scenario 3: Edge Case — Empty Task Submission
```gherkin
Given the task input field is empty
Or contains only whitespace characters "   "
When I attempt to submit the task (button or Enter)
Then no task should be created
And a subtle error message should appear: "Por favor, escribe una tarea"
And the error message should disappear after 3 seconds
And the input field should receive focus
And no animation should trigger
```

##### Scenario 4: Edge Case — Very Long Task Text
```gherkin
Given I type a task with 500 characters
When I submit the task
Then the full task text should be stored
And the task should display in the list with text wrapping
And the card should expand vertically to accommodate the text
And the delete button should remain visible and accessible
```

##### Scenario 5: Edge Case — Special Characters in Task
```gherkin
Given I type a task with special characters: "Review report (Q4) — priority: HIGH! ✓"
When I submit the task
Then the task should be stored exactly as typed
And all special characters should render correctly:
  | Character Type | Example |
  | Parentheses | (Q4) |
  | Em dash | — |
  | Exclamation | ! |
  | Emoji | ✓ |
And no character encoding issues should occur
```

##### Scenario 6: Performance — Add Task Responsiveness
```gherkin
Given I am on the task management application
When I submit a new task
Then visual feedback should appear within 100ms:
  | Feedback Type | Timing |
  | Input clear | Immediate (<50ms) |
  | Animation start | <100ms |
  | Counter update | <100ms |
  | localStorage write | <150ms (async, non-blocking) |
And the UI should never feel laggy or unresponsive
```

##### Scenario 7: Accessibility — Keyboard-Only Add Task
```gherkin
Given I am a keyboard-only user
When I Tab to the input field
And I type "Schedule meeting"
And I press Enter
Then the task should be created successfully
And focus should remain in the input field
And I should hear screen reader confirmation: "Tarea añadida: Schedule meeting"
```

##### Scenario 8: Security — LocalStorage Quota Exceeded
```gherkin
Given I have nearly filled the 5MB localStorage quota
When I attempt to add a new task
And the localStorage.setItem() operation fails due to quota
Then I should see an error message: "Almacenamiento lleno. Elimina tareas antiguas."
And the task should NOT appear in the visible list
And the application should remain functional for viewing existing tasks
```

##### Scenario 9: Observability — Task Creation Metrics
```gherkin
Given the application tracks usage metrics in localStorage
When I add 3 tasks in a single session
Then the following metrics should be updated:
  | Metric | Value |
  | total_tasks_created | Incremented by 3 |
  | tasks_this_session | Set to 3 |
  | first_task_added_time | Timestamp of first addition |
And metrics should persist across page reloads
```

---

### TM-USER-003: Mark Task as Completed

**As an** individual user  
**I want** to mark tasks as completed (and optionally undo)  
**So that** I can track my progress and feel a sense of accomplishment

**Priority:** High (MVP Core)  
**Estimated Complexity:** Medium  
**Dependencies:** TM-USER-001, TM-USER-002

#### Acceptance Criteria

##### Scenario 1: Happy Path — Mark Task as Completed
```gherkin
Given I have a pending task "Buy groceries"
When I click the checkbox next to the task
Then the task's completed property should change to true
And the task text should have strikethrough styling
And the task opacity should reduce to 60%
And I should see a subtle celebration animation (checkmark with bounce)
And the checkbox should display a checked state with animation
And the change should persist to localStorage immediately
And the task counter should decrement: "2 tareas pendientes" → "1 tarea pendiente"
```

##### Scenario 2: Happy Path — Undo Task Completion
```gherkin
Given I have a completed task "Call dentist"
And the task has strikethrough styling
When I click the checkbox again
Then the task's completed property should change to false
And the strikethrough styling should be removed
And the task opacity should return to 100%
And the checkbox should uncheck with reverse animation
And the change should persist to localStorage
And the task counter should increment: "1 tarea pendiente" → "2 tareas pendientes"
```

##### Scenario 3: Edge Case — Rapid Toggle (Click Spam)
```gherkin
Given I have a pending task
When I click the checkbox 5 times rapidly within 1 second
Then each click should toggle the state correctly
And no race conditions should occur
And the final persisted state should match the visible UI state
And no animation glitches should occur
```

##### Scenario 4: Performance — Toggle Responsiveness
```gherkin
Given I have a task in any state
When I toggle the completion status
Then visual feedback should occur within 100ms:
  | Feedback Element | Timing |
  | Checkbox animation | <100ms |
  | Text styling change | <50ms |
  | Counter update | <100ms |
  | localStorage write | <150ms (async) |
```

##### Scenario 5: Accessibility — Keyboard Toggle
```gherkin
Given I am a keyboard-only user
And focus is on a task checkbox
When I press the Space key
Then the task completion status should toggle
And a screen reader should announce: "Tarea marcada como completada" or "Tarea marcada como pendiente"
And the visual focus indicator should remain visible
```

##### Scenario 6: Accessibility — ARIA Live Region Update
```gherkin
Given I am using a screen reader
And I have 3 pending tasks
When I mark one task as completed
Then the screen reader should announce:
  | Announcement Type | Content |
  | Task status change | "Tarea marcada como completada" |
  | Counter update (aria-live) | "2 tareas pendientes" |
And announcements should be polite (non-interrupting)
```

##### Scenario 7: Observability — Completion Rate Tracking
```gherkin
Given the application tracks completion metrics
And I have 5 tasks (2 completed, 3 pending)
When I mark 1 more task as completed
Then the completion_rate metric should update to 60% (3/5)
And the metric should persist in localStorage
```

---

### TM-USER-004: Delete Task

**As an** individual user  
**I want** to permanently remove tasks I no longer need  
**So that** I can keep my list clean and focused on relevant items

**Priority:** High (MVP Core)  
**Estimated Complexity:** Low  
**Dependencies:** TM-USER-001

#### Acceptance Criteria

##### Scenario 1: Happy Path — Delete Pending Task
```gherkin
Given I have 3 tasks in my list
And one task is "Old meeting notes"
When I hover over the task (desktop)
Or view the task card (mobile)
Then a delete button (trash icon) should appear
When I click the delete button
Then the task should fade out with scale animation (250ms)
And the task should be removed from the DOM
And the remaining tasks should smoothly reposition
And the task should be removed from localStorage
And the task counter should update correctly
```

##### Scenario 2: Happy Path — Delete Completed Task
```gherkin
Given I have a completed task "Finished project"
When I delete the task
Then the task should be removed with the same fade-out animation
And the completed task count should decrement
And the pending task counter should remain unchanged
```

##### Scenario 3: Edge Case — Delete Last Task
```gherkin
Given I have exactly 1 task remaining
When I delete that task
Then the empty state should appear with fade-in animation
And the message "¡Todo listo! Añade tu primera tarea" should display
And the task counter should show "0 tareas pendientes"
```

##### Scenario 4: Edge Case — Rapid Delete (Multiple Tasks)
```gherkin
Given I have 5 tasks
When I rapidly click delete on 3 tasks in quick succession
Then all 3 tasks should delete correctly
And all animations should complete without overlap glitches
And localStorage should reflect the final state accurately
And the remaining 2 tasks should reposition smoothly
```

##### Scenario 5: Performance — Delete Responsiveness
```gherkin
Given I have a task
When I click the delete button
Then the following should occur within specified times:
  | Action | Timing |
  | Fade-out animation start | <50ms |
  | DOM removal | After 250ms animation |
  | localStorage update | <150ms (async) |
  | Counter update | <100ms |
And the total operation should feel instantaneous to the user
```

##### Scenario 6: Accessibility — Keyboard Delete
```gherkin
Given I am a keyboard-only user
And focus is on a delete button
When I press Enter or Space
Then the associated task should be deleted
And focus should move to the next delete button (or input if no tasks remain)
And a screen reader should announce: "Tarea eliminada: [task text]"
```

##### Scenario 7: Accessibility — Delete Button Labeling
```gherkin
Given I am using a screen reader
And I navigate to a delete button for task "Buy milk"
When the button receives focus
Then the screen reader should announce: "Botón, Eliminar tarea: Buy milk"
And the aria-label should be descriptive enough to identify which task will be deleted
```

##### Scenario 8: Security — No Undo After Delete (v1.0)
```gherkin
Given I delete a task
When the task is removed from localStorage
Then there should be NO way to recover it in v1.0
And the deletion should be permanent and immediate
And no "undo" functionality should be present (out of scope)
```

##### Scenario 9: Error Handling — localStorage Write Failure on Delete
```gherkin
Given localStorage.setItem() fails (browser storage locked)
When I attempt to delete a task
Then the task should remain in the visible list
And an error toast should appear: "No se pudo eliminar la tarea. Inténtalo de nuevo."
And the application should not enter an inconsistent state
```

---

## Traceability Matrix

| User Story ID | Feature Objective Alignment | NFR Coverage | Gherkin Scenarios |
|---|---|---|---|
| TM-USER-001 | Instant Engagement, Visual Impact | Performance (FCP <800ms, TTI <1.5s), Accessibility (WCAG AA), Security (XSS prevention) | 8 scenarios (Happy Path, Empty State, Performance, A11y, Security, i18n) |
| TM-USER-002 | Instant Engagement (Time to first task <5s), Daily Active Usage (≥3 tasks/session) | Performance (Response <100ms), Accessibility (Keyboard nav), Observability (Metrics tracking) | 9 scenarios (Button/Enter submit, Validation, Performance, A11y, Security, Metrics) |
| TM-USER-003 | Daily Active Usage, Visual Impact (Celebration animations) | Performance (Toggle <100ms), Accessibility (Keyboard, ARIA), Observability (Completion rate) | 7 scenarios (Toggle, Undo, Performance, A11y, Metrics) |
| TM-USER-004 | Daily Active Usage (Clean list maintenance) | Performance (Delete <250ms animation), Accessibility (Keyboard, SR), Error Handling | 9 scenarios (Delete pending/completed, Edge cases, Performance, A11y, Error handling) |

---

## Definition of Ready (DoR)

A user story is ready for implementation when:
- ✅ All acceptance criteria are written in valid Gherkin
- ✅ NFRs are mapped to specific scenarios (performance budgets, a11y requirements)
- ✅ Dependencies on other stories are identified
- ✅ Story follows INVEST principles (Independent, Negotiable, Valuable, Estimable, Small, Testable)
- ✅ Story ID follows naming convention: `TM-USER-<SEQUENCE>`

---

## Definition of Done (DoD)

A user story is complete when:
- ✅ All Gherkin scenarios pass (manual testing for v1.0)
- ✅ Code is implemented following security constraints (XSS prevention via textContent)
- ✅ Performance budgets are met (Lighthouse ≥90, interaction <100ms)
- ✅ Accessibility tested with keyboard navigation and NVDA/VoiceOver
- ✅ LocalStorage persistence verified across page reloads
- ✅ Works in Chrome 90+, Firefox 88+, Safari 14+, Edge 90+
- ✅ Animations are smooth (60fps, GPU-accelerated properties only)
- ✅ Spanish UI labels verified
- ✅ No console errors

---

## Notes

### Story Prioritization Rationale
All 4 stories are marked **High Priority (MVP Core)** because:
- They represent the minimal viable feature set (CRUD operations)
- Each story is dependent on or enhances the others
- Removing any story would break the core value proposition
- They map directly to the 4 primary KPIs in the feature description

### Future Story Candidates (Post-v1.0)
- **TM-USER-005**: Edit existing task text
- **TM-USER-006**: Reorder tasks via drag-and-drop
- **TM-USER-007**: Filter tasks (All/Pending/Completed)
- **TM-USER-008**: Export tasks to JSON
- **TM-USER-009**: Dark mode toggle
