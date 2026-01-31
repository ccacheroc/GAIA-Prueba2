# Task Management — Implementation Tickets

## Feature Overview

**Feature Name:** Task Management  
**Feature Path:** `specs/features/task-management/`  
**Architecture:** Frontend-only Single Page Application (SPA)  
**Tech Stack:** HTML5, CSS3 (Vanilla), JavaScript (ES6+), LocalStorage  
**Status:** Ready for Implementation

### Global Dependencies
- **Google Fonts CDN**: Inter, Poppins, or Outfit (fallback to system sans-serif)
- **LocalStorage API**: Web Storage API support (universally available in modern browsers)
- **No Backend/Database**: All data persists client-side only

### Cross-Cutting Concerns (All Tickets)
- **Performance Budget**: FCP <800ms, TTI <1.5s, JS <50KB gzipped, CSS <20KB gzipped
- **Accessibility**: WCAG AA compliance, keyboard navigation, screen reader support
- **Security**: XSS prevention via `textContent` (never use `innerHTML` for user data)
- **i18n**: Spanish (Castilian) UI labels, English code/variables
- **Browser Support**: Chrome 90+, Firefox 88+, Safari 14+, Edge 90+

---

## Story: TM-USER-001 — View Task List

**Source:** `user-stories.md` (Line 20-136)  
**Key Scenarios:**
- Happy Path: View Populated Task List (5 tasks, pending before completed)
- Edge Case: Empty State (illustration + message)
- Edge Case: LocalStorage Unavailable (error message + session-only mode)
- Performance: Large Task List (100 tasks, FCP <800ms, TTI <1.5s)
- Accessibility: Keyboard Navigation (Tab order through all elements)
- Accessibility: Screen Reader Support (ARIA labels, live regions)
- Security: XSS Prevention (render text safely)
- i18n: Spanish UI Labels

### Tickets for TM-USER-001

#### - [x] TM-USER-001-FE-T01 — Create Base HTML Structure & Layout (2026-01-31)

**Type:** FE  
**Priority:** High (Blocking)  
**Estimated Effort:** Small (2-4 hours)

**Description:**  
Create the foundational HTML structure with semantic markup for the task management application. This includes the overall page layout, header, task list container, and empty state placeholder. Must establish accessibility landmarks and responsive grid/flexbox layout.

**Scope:**
- **Included:**
  - Semantic HTML5 structure (`<main>`, `<section>`, `<ul>`, `<li>`)
  - Header with app title and task counter placeholder
  - Task list container (`<ul role="main">`)
  - Empty state container (hidden by default)
  - Responsive meta tags and viewport configuration
  - ARIA landmarks (`role="main"`, `aria-live="polite"` for counter)
  
- **Excluded:**
  - Styling (handled in T02)
  - JavaScript logic (handled in T03)
  - Task input form (handled in TM-USER-002 tickets)

**Dependencies:** None (first ticket)

**Deliverables:**
- `index.html` with:
  - DOCTYPE, charset, viewport meta
  - Google Fonts link (Inter/Poppins/Outfit)
  - Semantic structure for header, main task list, empty state
  - Accessibility ARIA attributes (role, aria-live, aria-label placeholders)
  - Comments indicating where dynamic content will be injected

**Acceptance Criteria:**
- [ ] HTML validates without errors (W3C Validator)
- [ ] All interactive elements have proper ARIA roles
- [ ] Page structure is logical when viewed without CSS (progressive enhancement)
- [ ] Task counter has `aria-live="polite"` attribute

---

#### - [x] TM-USER-001-FE-T02 — Implement Visual Design System & Task List Styling (2026-01-31)

**Type:** FE  
**Priority:** High (Blocking)  
**Estimated Effort:** Medium (6-8 hours)

**Description:**  
Implement the complete visual design system with CSS, including modern gradients, glassmorphism effects, typography, colors, and task card styling. Must deliver the "wow factor" premium aesthetic defined in the feature requirements.

**Scope:**
- **Included:**
  - CSS custom properties (CSS variables) for design tokens:
    - Colors (primary gradient, secondary, text, background)
    - Typography (font sizes, weights, line heights)
    - Spacing (padding, margins, gaps)
    - Border radius, shadows
  - Task card styling:
    - Glassmorphism effect (backdrop-filter, transparency)
    - Subtle shadows and hover states
    - Pending vs. completed visual differentiation (strikethrough, opacity 60%)
  - Empty state styling:
    - centered illustration placeholder
    - typography hierarchy for message
  - Responsive layout:
    - Container max-width 600-800px, centered
    - Mobile-first CSS (breakpoints: 480px, 768px, 1024px)
    - Touch-friendly targets (44px minimum)
  - Accessibility:
    - Focus indicators (3:1 contrast minimum)
    - Text contrast WCAG AA (4.5:1 normal, 3:1 large)
  
- **Excluded:**
  - JavaScript interactions (T03)
  - Animation keyframes (T04)
  - Task input styling (TM-USER-002)

**Dependencies:** TM-USER-001-FE-T01 (HTML structure)

**Deliverables:**
- `styles.css` with:
  - `:root` CSS custom properties for design tokens
  - Reset/normalize styles
  - Typography (Google Fonts applied)
  - `.task-card`, `.task-card--completed` classes
  - `.empty-state` styles
  - Responsive media queries
  - Focus states for all interactive elements
  - Comments documenting color palette and spacing scale

**Acceptance Criteria:**
- [ ] Lighthouse Accessibility score ≥90 (contrast ratios pass)
- [ ] No hardcoded colors (all use CSS variables)
- [ ] Focus indicators are visible (tested with keyboard navigation)
- [ ] Completed tasks have strikethrough + 60% opacity
- [ ] Empty state is centered and visually appealing
- [ ] Container is responsive and centered on desktop
- [ ] CSS bundle is <20KB gzipped

---

#### - [x] TM-USER-001-FE-T03 — Implement Task List Rendering & LocalStorage Integration (2026-01-31)

**Type:** FE  
**Priority:** High (Blocking)  
**Estimated Effort:** Medium (6-8 hours)

**Description:**  
Implement JavaScript logic to load tasks from LocalStorage on page load, render them into the DOM, and handle the empty state. Must include XSS prevention (use `textContent` only), task sorting (pending before completed), and error handling for LocalStorage unavailability.

**Scope:**
- **Included:**
  - LocalStorage interface module (`taskStorage.js` or inline):
    - `loadTasks()`: Retrieve and parse JSON from localStorage
    - Error handling: try/catch for JSON.parse(), localStorage unavailable
  - Task rendering function (`renderTaskList()`):
    - Loop through tasks array
    - Create DOM elements programmatically (`document.createElement`)
    - Use `textContent` for task text (XSS prevention)
    - Apply classes: `.task-card`, `.task-card--completed`
    - Render checkbox (initial checked/unchecked state)
    - Render delete button (with ARIA label: "Eliminar tarea: {text}")
  - Task sorting:
    - Sort array: pending tasks first, then completed
    - Within each group: sort by `createdAt` timestamp (newest first)
  - Empty state toggle:
    - Show empty state if tasks.length === 0
    - Hide task list container when empty
  - Counter update:
    - Calculate pending count: `tasks.filter(t => !t.completed).length`
    - Update counter DOM element with Spanish text: "X tareas pendientes" / "1 tarea pendiente" / "0 tareas pendientes"
  - Error message display:
    - If localStorage unavailable: show warning message with ARIA role alert
  
- **Excluded:**
  - Add/delete/toggle functionality (other tickets)
  - Animations (T04)

**Dependencies:**
- TM-USER-001-FE-T01 (HTML structure)
- TM-USER-001-FE-T02 (CSS styling)

**Deliverables:**
- `app.js` (or modular structure) with:
  - `TaskManager` class or module
  - `loadTasks()` function with error handling
  - `renderTaskList(tasks)` function using `textContent` for safety
  - `updateCounter(tasks)` function with Spanish pluralization
  - `showEmptyState()` / `hideEmptyState()` functions
  - Event listener: `DOMContentLoaded` to initialize app
  - Comments explaining XSS prevention strategy

**Acceptance Criteria:**
- [ ] Tasks load from localStorage on page load
- [ ] Pending tasks appear before completed tasks
- [ ] Task text is rendered using `textContent` (XSS test passes: `<script>alert('XSS')</script>` displays as plain text)
- [ ] Empty state shows when no tasks exist
- [ ] Counter displays correct count with Spanish grammar (singular/plural)
- [ ] LocalStorage unavailable error displays with ARIA alert
- [ ] No JavaScript errors in console

---

#### - [-] TM-USER-001-FE-T04 — Add Animations & Performance Optimizations (DEFERRED v1.1)

**Type:** FE  
**Priority:** Medium (Enhancement)  
**Estimated Effort:** Small (3-4 hours)

**Description:**  
Implement CSS animations for task list rendering (fade-in, slide-in), optimize for performance (GPU-accelerated properties only), and ensure smooth scrolling for large task lists (100+ tasks). Must meet performance budgets: FCP <800ms, TTI <1.5s.

**Scope:**
- **Included:**
  - CSS animations (keyframes):
    - `@keyframes slideInFadeIn`: transform translateY + opacity (for task entry)
    - Use `transform` and `opacity` only (GPU-accelerated)
  - Scroll optimization:
    - `scroll-behavior: smooth` on task list container
    - Ensure 60fps scrolling (test with 100 tasks)
  - Performance optimizations:
    - Use `DocumentFragment` for batch DOM insertions
    - Async localStorage reads (non-blocking)
    - CSS `will-change` hints for animated elements (use sparingly)
  - Lighthouse audit:
    - Run Lighthouse Performance test
    - Ensure FCP <800ms, TTI <1.5s, Total Blocking Time <300ms
  
- **Excluded:**
  - Animation logic for add/delete/toggle (handled in respective stories)

**Dependencies:**
- TM-USER-001-FE-T03 (rendering logic)

**Deliverables:**
- Updated `styles.css` with:
  - Animation keyframes (`@keyframes slideInFadeIn`)
  - `.task-card` with `animation` property (300ms ease-out)
  - Scroll optimizations
- Updated `app.js` with:
  - `DocumentFragment` for batch rendering
  - Performance marks: `performance.mark()` for initial load
- Lighthouse report screenshot showing Performance ≥90

**Acceptance Criteria:**
- [ ] Tasks fade in smoothly on initial load (300ms duration)
- [ ] Scrolling is smooth (60fps) with 100 tasks
- [ ] Lighthouse Performance score ≥90
- [ ] FCP <800ms, TTI <1.5s (test on throttled 3G)
- [ ] No layout shifts (CLS score <0.1)
- [ ] Animations use only `transform` and `opacity` (check DevTools rendering)

---

#### - [-] TM-USER-001-OTH-T05 — Accessibility Testing & WCAG AA Compliance (DEFERRED v1.1)

**Type:** OTH (Testing)  
**Priority:** High (Quality Gate)  
**Estimated Effort:** Small (2-3 hours)

**Description:**  
Conduct comprehensive accessibility testing with keyboard navigation, screen reader (NVDA/VoiceOver), and automated tools (axe DevTools, Lighthouse). Verify WCAG AA compliance for task list viewing functionality.

**Scope:**
- **Included:**
  - Keyboard navigation testing:
    - Tab order verification (input → add button → task checkboxes → delete buttons)
    - Focus indicators visible and 3:1 contrast
  - Screen reader testing (NVDA on Windows, VoiceOver on macOS):
    - Task count announced with `aria-live="polite"`
    - Task items announced correctly: "Checkbox [not] checked, [task text]"
    - Delete buttons announce: "Botón, Eliminar tarea: [task text]"
  - Automated testing:
    - axe DevTools: run on task list page, fix all violations
    - Lighthouse Accessibility: score ≥90
  - Contrast testing:
    - Use Chrome DevTools Color Picker to verify:
      - Normal text: ≥4.5:1
      - Large text/icons: ≥3:1
      - Focus indicators: ≥3:1
  - Document findings:
    - Create `accessibility-report.md` with test results
  
- **Excluded:**
  - Automated E2E tests (future work)

**Dependencies:**
- TM-USER-001-FE-T01, T02, T03, T04 (all frontend tickets)

**Deliverables:**
- `specs/features/task-management/accessibility-report.md` with:
  - Keyboard navigation test results (pass/fail per scenario)
  - Screen reader test results (NVDA/VoiceOver logs)
  - Lighthouse Accessibility score screenshot
  - axe DevTools results (0 violations)
  - Contrast ratio measurements
- Bug fixes for any accessibility failures

**Acceptance Criteria:**
- [ ] All keyboard navigation scenarios pass (Scenario 5 from user story)
- [ ] Screen reader announces all elements correctly (Scenario 6)
- [ ] Lighthouse Accessibility score ≥90
- [ ] axe DevTools reports 0 violations
- [ ] All contrast ratios meet WCAG AA minimums
- [ ] Focus indicators are visible on all interactive elements

---

## Story: TM-USER-002 — Add New Task

**Source:** `user-stories.md` (Line 139-263)  
**Key Scenarios:**
- Happy Path: Add via Button Click (clear input, show animation, persist)
- Happy Path: Add via Enter Key (retain focus)
- Edge Case: Empty Submission (validation error message)
- Edge Case: Very Long Text (500 chars, text wrapping)
- Edge Case: Special Characters (parentheses, em dash, emoji)
- Performance: Response <100ms
- Accessibility: Keyboard-Only Add Task
- Security: LocalStorage Quota Exceeded
- Observability: Task Creation Metrics

### Tickets for TM-USER-002

#### - [x] TM-USER-002-FE-T01 — Create Task Input Form & UI Structure (2026-01-31)

**Type:** FE  
**Priority:** High (Blocking)  
**Estimated Effort:** Small (2-3 hours)

**Description:**  
Create the HTML structure for the task input form, including text input field, submit button, and error message container. Apply styling to match premium design aesthetic (gradient button, prominent placement).

**Scope:**
- **Included:**
  - HTML form structure:
    - `<form>` element (to capture Enter key naturally)
    - `<input type="text">` with Spanish placeholder: "¿Qué necesitas hacer?"
    - Submit button with Spanish text: "Añadir" (with gradient styling)
    - Error message container (initially hidden, `role="alert"`)
  - CSS styling:
    - Large input field (accessible touch target)
    - Gradient button with hover effect (scale 1.02x)
    - Error message styling (subtle, red/orange accent)
  - Accessibility:
    - `<label>` for input (can be visually hidden)
    - `aria-describedby` linking input to error message
    - Button has clear focus state
  
- **Excluded:**
  - JavaScript logic (T02)
  - Animations (T03)

**Dependencies:**
- TM-USER-001-FE-T01 (base HTML structure)
- TM-USER-001-FE-T02 (design system CSS)

**Deliverables:**
- Updated `index.html` with task input form
- Updated `styles.css` with:
  - `.task-input` styles (large, accessible)
  - `.add-button` styles (gradient, hover)
  - `.error-message` styles (hidden by default)

**Acceptance Criteria:**
- [ ] Input field has Spanish placeholder
- [ ] Button has gradient styling and hover effect
- [ ] Form is accessible (label, aria-describedby)
- [ ] Input field is touch-friendly (44px height minimum on mobile)

---

#### - [x] TM-USER-002-FE-T02 — Implement Add Task Logic & Validation (2026-01-31)

**Type:** FE  
**Priority:** High (Blocking)  
**Estimated Effort:** Medium (5-6 hours)

**Description:**  
Implement JavaScript logic to handle task submission (button click + Enter key), validate input (reject empty/whitespace), create task object, persist to localStorage, and update UI. Must handle special characters, long text (500 chars), and localStorage quota exceeded errors.

**Scope:**
- **Included:**
  - Form submission handler:
    - Prevent default form submit (no page reload)
    - Listen to both button click and Enter key
  - Input validation:
    - Trim whitespace: `input.value.trim()`
    - Reject if empty: show error message "Por favor, escribe una tarea"
    - Auto-hide error after 3 seconds
  - Task creation:
    - Generate unique ID (timestamp or `crypto.randomUUID()`)
    - Create task object: `{ id, text, completed: false, createdAt: Date.now() }`
  - LocalStorage persistence:
    - Load existing tasks
    - Prepend new task to array (newest first)
    - `JSON.stringify()` and `localStorage.setItem('tasks', json)`
    - Error handling: try/catch for quota exceeded
  - UI updates:
    - Clear input field
    - Retain focus on input (for rapid entry)
    - Call `renderTaskList()` to re-render (or append optimistically)
    - Update counter
  - Error handling:
    - If quota exceeded: show error "Almacenamiento lleno. Elimina tareas antiguas."
    - Rollback UI (don't show task if persist failed)
  
- **Excluded:**
  - Animations (T03)
  - Observability metrics (T04)

**Dependencies:**
- TM-USER-002-FE-T01 (input form UI)
- TM-USER-001-FE-T03 (rendering logic)

**Deliverables:**
- Updated `app.js` with:
  - `addTask(text)` function
  - `validateInput(text)` function
  - `showError(message)` / `hideError()` functions
  - `saveTasksToLocalStorage(tasks)` with error handling
  - Event listeners for form submit and Enter key
  - Comments documenting validation rules

**Acceptance Criteria:**
- [ ] Tasks can be added via button click or Enter key
- [ ] Empty/whitespace input shows error message
- [ ] Error message disappears after 3 seconds
- [ ] Input clears and retains focus after successful add
- [ ] Special characters (emoji, em dash, parentheses) are stored correctly
- [ ] 500-character tasks are accepted and stored
- [ ] LocalStorage quota exceeded shows error and doesn't add task
- [ ] No console errors

---

#### - [x] TM-USER-002-FE-T03 — Add Task Animation & Performance Tuning (2026-01-31)

**Type:** FE  
**Priority:** Medium (Enhancement)  
**Estimated Effort:** Small (3-4 hours)

**Description:**  
Implement slide-in animation for newly added tasks (300ms), ensure visual feedback occurs within 100ms, and optimize for performance (async localStorage writes).

**Scope:**
- **Included:**
  - CSS animation:
    - `@keyframes slideInFromTop`: translateY(-20px → 0) + opacity (0 → 1)
    - Apply to newly added task card (300ms ease-out)
  - Optimistic UI update:
    - Add task to DOM immediately (don't wait for localStorage)
    - Async localStorage write (non-blocking)
  - Performance tuning:
    - Measure response time: input clear <50ms, animation start <100ms
    - Use `performance.mark()` / `performance.measure()`
  - Input clear animation:
    - Smooth transition when clearing input
  
- **Excluded:**
  - Celebration animations (TM-USER-003)

**Dependencies:**
- TM-USER-002-FE-T02 (add task logic)

**Deliverables:**
- Updated `styles.css` with slide-in animation keyframes
- Updated `app.js` with:
  - Async localStorage write (Promise-based or setTimeout)
  - Animation trigger on new task card
  - Performance measurements logged to console (dev mode)

**Acceptance Criteria:**
- [ ] New tasks slide in from top with fade (300ms)
- [ ] Input clears within 50ms
- [ ] Animation starts within 100ms
- [ ] localStorage write is async (doesn't block UI)
- [ ] Performance budget met: total add task cycle <150ms

---

#### - [-] TM-USER-002-OTH-T04 — Implement Usage Metrics Tracking (DEFERRED v1.1)

**Type:** OTH (Observability)  
**Priority:** Low (Nice-to-Have)  
**Estimated Effort:** Small (2-3 hours)

**Description:**  
Implement lightweight metrics tracking in localStorage to measure task creation behavior (total tasks created, tasks per session, first task added time). This data supports product KPIs (Daily Active Usage: ≥3 tasks/session).

**Scope:**
- **Included:**
  - Metrics schema (stored in localStorage):
    ```json
    {
      "total_tasks_created": 42,
      "tasks_this_session": 3,
      "first_task_added_time": 1738356000000,
      "last_session_date": "2026-01-31"
    }
    ```
  - Metrics functions:
    - `incrementTaskCreated()`: increment total and session counters
    - `recordFirstTask()`: set timestamp if first task in session
    - `resetSessionMetrics()`: reset session counters on new day
  - Integrate into `addTask()` function
  - Metrics dashboard (optional):
    - Hidden debug panel (Ctrl+Shift+M) to view metrics
  
- **Excluded:**
  - External analytics (Google Analytics, etc.)
  - Server-side tracking

**Dependencies:**
- TM-USER-002-FE-T02 (add task logic)

**Deliverables:**
- `metrics.js` module (or inline in `app.js`) with:
  - Metrics tracking functions
  - Session detection logic
- Updated `addTask()` to call `incrementTaskCreated()`
- (Optional) Debug panel HTML/CSS

**Acceptance Criteria:**
- [ ] `total_tasks_created` increments on each task add
- [ ] `tasks_this_session` increments within current session
- [ ] `first_task_added_time` records timestamp correctly
- [ ] Metrics persist across page reloads
- [ ] Session resets correctly on new day

---

## Story: TM-USER-003 — Mark Task as Completed

**Source:** `user-stories.md` (Line 266-356)  
**Key Scenarios:**
- Happy Path: Mark as Completed (checkbox animation, strikethrough, opacity 60%, celebration)
- Happy Path: Undo Completion (reverse animation)
- Edge Case: Rapid Toggle (no race conditions)
- Performance: Toggle <100ms
- Accessibility: Keyboard Toggle (Space key)
- Accessibility: ARIA Live Region Update
- Observability: Completion Rate Tracking

### Tickets for TM-USER-003

#### - [x] TM-USER-003-FE-T01 — Implement Toggle Completion Logic (2026-01-31)

**Type:** FE  
**Priority:** High (Blocking)  
**Estimated Effort:** Medium (4-5 hours)

**Description:**  
Implement JavaScript logic to toggle task completion status when checkbox is clicked or Space key is pressed. Must update task object, persist to localStorage, re-render UI (strikethrough, opacity), and update counter.

**Scope:**
- **Included:**
  - Checkbox event listener:
    - Listen to `change` event on checkbox
    - Alternative: Space key when checkbox focused (for a11y)
  - Toggle logic:
    - Find task by ID
    - Toggle `completed` property: `task.completed = !task.completed`
    - Persist updated tasks array to localStorage
  - UI update:
    - Re-render task card with updated classes:
      - Add/remove `.task-card--completed` class
      - Checkbox checked/unchecked state
    - Update counter (decrement or increment pending count)
  - ARIA announcement:
    - Update ARIA live region with message: "Tarea marcada como completada" / "Tarea marcada como pendiente"
  - Race condition prevention:
    - Debounce rapid clicks (optional)
    - Ensure final state matches localStorage
  
- **Excluded:**
  - Checkbox animation (T02)
  - Celebration animation (T02)
  - Metrics tracking (T03)

**Dependencies:**
- TM-USER-001-FE-T03 (task rendering)

**Deliverables:**
- Updated `app.js` with:
  - `toggleTaskCompletion(taskId)` function
  - Event listener for checkbox change
  - ARIA live region update logic
  - Comments explaining race condition prevention

**Acceptance Criteria:**
- [ ] Clicking checkbox toggles task completed state
- [ ] Space key toggles checkbox when focused
- [ ] Task text gets strikethrough when completed
- [ ] Task opacity reduces to 60% when completed
- [ ] Counter updates correctly (pending count ±1)
- [ ] Changes persist to localStorage immediately
- [ ] Rapid clicking (5x in 1 second) results in correct final state
- [ ] Screen reader announces state change

---

#### - [x] TM-USER-003-FE-T02 — Add Checkbox & Celebration Animations (2026-01-31)

**Type:** FE  
**Priority:** Medium (Enhancement)  
**Estimated Effort:** Medium (4-5 hours)

**Description:**  
Implement delightful animations for task completion: checkbox checkmark animation (bounce effect), subtle celebration (confetti or sparkle), and smooth strikethrough transition. Must enhance UX without causing performance issues.

**Scope:**
- **Included:**
  - Checkbox animation:
    - Custom checkbox SVG (checkmark path)
    - CSS animation: checkmark draws in with bounce (`animation-timing-function: cubic-bezier`)
  - Celebration animation:
    - Option 1: Subtle confetti burst (CSS-only, absolute positioned dots)
    - Option 2: Sparkle effect (SVG star fade-in/fade-out)
    - Duration: 500ms, non-blocking
  - Strikethrough animation:
    - Transition: `text-decoration: line-through` with delay
    - Opacity transition: 100% → 60% (300ms ease-out)
  - Reverse animation:
    - When unchecking: reverse all animations smoothly
  - Performance:
    - Use GPU-accelerated properties (`transform`, `opacity`)
    - Test with rapid toggles (no animation queue buildup)
  
- **Excluded:**
  - Sound effects (out of scope)

**Dependencies:**
- TM-USER-003-FE-T01 (toggle logic)

**Deliverables:**
- Updated `styles.css` with:
  - Custom checkbox styles (`:checked` state)
  - Checkmark animation keyframes
  - Celebration animation keyframes
  - Strikethrough transition
- Updated `app.js` to trigger celebration on completion
- Performance test: 10 rapid toggles, no lag

**Acceptance Criteria:**
- [ ] Checkmark animates in with bounce (150ms)
- [ ] Celebration animation plays on completion (500ms)
- [ ] Strikethrough appears smoothly (300ms)
- [ ] Animations reverse smoothly when unchecking
- [ ] No animation queue buildup with rapid toggles
- [ ] Animations are GPU-accelerated (DevTools rendering check)
- [ ] Total toggle response time <100ms (animation non-blocking)

---

#### - [-] TM-USER-003-OTH-T03 — Implement Completion Rate Metrics (DEFERRED v1.1)

**Type:** OTH (Observability)  
**Priority:** Low (Nice-to-Have)  
**Estimated Effort:** Small (2 hours)

**Description:**  
Track task completion rate metric (completed tasks / total tasks) in localStorage. Update metric on every toggle. This supports product analytics and future dashboard features.

**Scope:**
- **Included:**
  - Completion rate calculation:
    - Formula: `(tasks.filter(t => t.completed).length / tasks.length) * 100`
  - Metrics update:
    - Call on every task toggle
    - Store in `metrics` object: `{ completion_rate: 60 }`
  - Integration into existing metrics tracking (from TM-USER-002-OTH-T04)
  
- **Excluded:**
  - Visualization dashboard (future work)

**Dependencies:**
- TM-USER-003-FE-T01 (toggle logic)
- TM-USER-002-OTH-T04 (metrics infrastructure)

**Deliverables:**
- Updated `metrics.js` with:
  - `updateCompletionRate(tasks)` function
- Integration into `toggleTaskCompletion()` function

**Acceptance Criteria:**
- [ ] Completion rate updates on every toggle
- [ ] Formula calculates correctly (3 completed / 5 total = 60%)
- [ ] Metric persists in localStorage
- [ ] Accessible via debug panel (if implemented)

---

## Story: TM-USER-004 — Delete Task

**Source:** `user-stories.md` (Line 359-462)  
**Key Scenarios:**
- Happy Path: Delete Pending Task (fade-out animation, reposition remaining)
- Happy Path: Delete Completed Task
- Edge Case: Delete Last Task (transition to empty state)
- Edge Case: Rapid Delete (multiple tasks)
- Performance: Delete <250ms animation
- Accessibility: Keyboard Delete (Enter/Space)
- Accessibility: Delete Button Labeling (ARIA)
- Security: No Undo (permanent deletion)
- Error Handling: localStorage Write Failure

### Tickets for TM-USER-004

#### - [x] TM-USER-004-FE-T01 — Implement Delete Task Logic (2026-01-31)

**Type:** FE  
**Priority:** High (Blocking)  
**Estimated Effort:** Small (3-4 hours)

**Description:**  
Implement JavaScript logic to delete tasks when delete button is clicked or Enter/Space pressed (keyboard). Must remove from localStorage, update UI (remove from DOM), handle empty state transition, and update counter.

**Scope:**
- **Included:**
  - Delete button event listener:
    - Listen to `click` event on delete button
    - Keyboard: Enter or Space when button focused
  - Delete logic:
    - Find task by ID
    - Filter it out from tasks array: `tasks.filter(t => t.id !== taskId)`
    - Persist updated array to localStorage
  - UI update:
    - Remove task card from DOM (or trigger animation first)
    - Update counter
    - If tasks.length === 0: show empty state
  - Focus management:
    - After delete: move focus to next delete button (or input if none remaining)
  - ARIA announcement:
    - Announce "Tarea eliminada: [task text]" via live region
  - Error handling:
    - If localStorage write fails: show error toast, keep task visible
  
- **Excluded:**
  - Delete animation (T02)
  - Undo functionality (explicitly out of scope v1.0)

**Dependencies:**
- TM-USER-001-FE-T03 (task rendering)

**Deliverables:**
- Updated `app.js` with:
  - `deleteTask(taskId)` function
  - Event listener for delete button (event delegation)
  - Focus management logic
  - ARIA live region update
  - Error handling with try/catch

**Acceptance Criteria:**
- [ ] Delete button removes task from list
- [ ] Task removed from localStorage
- [ ] Counter updates correctly
- [ ] Empty state appears when last task deleted
- [ ] Focus moves to next delete button (or input)
- [ ] Screen reader announces deletion
- [ ] localStorage write failure shows error toast
- [ ] Task remains visible if write fails (no inconsistent state)

---

#### - [-] TM-USER-004-FE-T02 — Add Delete Animation & Reposition Transitions (DEFERRED v1.1)

**Type:** FE  
**Priority:** Medium (Enhancement)  
**Estimated Effort:** Small (3-4 hours)

**Description:**  
Implement smooth fade-out + scale animation for deleted tasks (250ms), with automatic repositioning of remaining tasks. Must handle rapid deletion gracefully (no animation glitches).

**Scope:**
- **Included:**
  - Delete animation:
    - CSS keyframes: `@keyframes fadeOutScale`
      - `opacity: 1 → 0`
      - `transform: scale(1 → 0.8)`
    - Duration: 250ms ease-in
  - Reposition animation:
    - Remaining tasks smoothly slide into new positions
    - CSS transition on `transform` (100ms)
  - Animation sequencing:
    - Step 1: Apply delete animation class to task card
    - Step 2: Wait 250ms (animation complete)
    - Step 3: Remove from DOM
    - Step 4: Reposition remaining tasks (automatic with CSS)
  - Rapid delete handling:
    - Queue animations or cancel in-progress animations
    - Ensure all tasks animate out correctly
  - Empty state transition:
    - Fade in empty state when last task completes animation
  
- **Excluded:**
  - Sound effects

**Dependencies:**
- TM-USER-004-FE-T01 (delete logic)

**Deliverables:**
- Updated `styles.css` with:
  - `@keyframes fadeOutScale` animation
  - `.task-card--deleting` class
  - Reposition transitions
- Updated `app.js` with:
  - Animation trigger before DOM removal
  - `setTimeout()` to wait for animation completion
  - Animation queue management for rapid deletes

**Acceptance Criteria:**
- [ ] Tasks fade out with scale animation (250ms)
- [ ] Remaining tasks reposition smoothly
- [ ] Rapid delete (3 tasks quickly) animates correctly without glitches
- [ ] Empty state fades in when last task deleted
- [ ] No orphaned DOM elements after animations complete
- [ ] Animations are GPU-accelerated (transform + opacity only)

---

#### - [ ] TM-USER-004-OTH-T03 — Add Error Handling & Edge Case Testing

**Type:** OTH (Testing & Error Handling)  
**Priority:** Medium (Quality)  
**Estimated Effort:** Small (2-3 hours)

**Description:**  
Implement robust error handling for delete operations and test edge cases (localStorage locked, very rapid deletion, delete during animation). Create error toast component for user-friendly error messages.

**Scope:**
- **Included:**
  - Error toast component:
    - CSS: Styled notification banner (top/bottom of screen)
    - JavaScript: `showErrorToast(message)` function
    - Auto-dismiss after 5 seconds
    - ARIA `role="alert"`
  - Error scenarios:
    - localStorage locked/unavailable: show toast "No se pudo eliminar la tarea. Inténtalo de nuevo."
    - Concurrent delete (same task): handle gracefully (no-op if already gone)
  - Edge case testing:
    - Delete all tasks rapidly (5 tasks in 2 seconds)
    - Delete during ongoing animation
    - Delete when localStorage quota at limit
  - Manual test script:
    - Document test steps for QA
    - Include expected behaviors
  
- **Excluded:**
  - Automated E2E tests (future work)

**Dependencies:**
- TM-USER-004-FE-T01, T02 (delete logic + animations)

**Deliverables:**
- Updated `styles.css` with error toast styles
- Updated `app.js` with:
  - `showErrorToast(message)` function
  - Error handling in `deleteTask()`
- `specs/features/task-management/delete-edge-cases-test-plan.md` with:
  - Manual test scenarios
  - Expected vs. actual results

**Acceptance Criteria:**
- [ ] Error toast appears for localStorage failures
- [ ] Toast auto-dismisses after 5 seconds
- [ ] Deleting same task twice doesn't cause errors
- [ ] Rapid delete of 5 tasks completes successfully
- [ ] Delete during animation doesn't break state
- [ ] All edge cases documented in test plan

---

## Cross-Story: Initial Setup & Infrastructure

### - [x] TM-SETUP-OTH-T01 — Project Initialization & File Structure (2026-01-31)

**Type:** OTH (Setup)  
**Priority:** High (Blocking all tickets)  
**Estimated Effort:** Small (1-2 hours)

**Description:**  
Initialize project file structure, create placeholder files, configure basic tooling (optional: live server, linter), and set up version control.

**Scope:**
- **Included:**
  - Directory structure:
    ```
    /task-management/
      index.html
      styles.css
      app.js
      (optional) metrics.js
      README.md
      .gitignore
    ```
  - HTML boilerplate in `index.html` (DOCTYPE, charset, viewport)
  - Empty CSS file with comment header
  - Empty JS file with comment header
  - README with project description
  - `.gitignore` (exclude node_modules if using any tools)
  - (Optional) package.json for live-server or linter
  
- **Excluded:**
  - Build tools (Webpack, Vite) — not needed for vanilla project
  - CSS preprocessors (Sass) — vanilla CSS only

**Dependencies:** None (first ticket to execute)

**Deliverables:**
- Complete file structure
- Git repository initialized (`git init`)
- Initial commit: "chore: initialize project structure"
- README.md with:
  - Project title
  - Description
  - How to run locally (open index.html or use live server)

**Acceptance Criteria:**
- [ ] All files created with proper headers
- [ ] Git repository initialized
- [ ] README has run instructions
- [ ] File structure matches plan

---

### - [x] TM-SETUP-OTH-T02 — Configure Google Fonts & Base Assets (2026-01-31)

**Type:** OTH (Setup)  
**Priority:** Medium (Blocks styling)  
**Estimated Effort:** Small (1 hour)

**Description:**  
Set up Google Fonts integration (Inter, Poppins, or Outfit), create SVG assets for empty state illustration and delete icon, and optimize for performance (font-display: swap).

**Scope:**
- **Included:**
  - Google Fonts link in `<head>`:
    - Choose one: Inter, Poppins, or Outfit
    - Include weights: 300, 400, 500, 600, 700
    - Add `font-display: swap` parameter for performance
  - SVG assets:
    - Empty state illustration (inline SVG or external file)
    - Delete icon (trash bin, inline SVG)
  - Favicon:
    - Simple checkmark favicon (optional)
  
- **Excluded:**
  - Custom icon fonts
  - Image optimization tools (SVGs are already optimized)

**Dependencies:**
- TM-SETUP-OTH-T01 (file structure)

**Deliverables:**
- Updated `index.html` with Google Fonts link
- SVG empty state illustration (inline or `assets/empty-state.svg`)
- SVG delete icon (inline in button template)
- (Optional) favicon.ico

**Acceptance Criteria:**
- [ ] Google Font loads correctly (verify in DevTools Network tab)
- [ ] Font includes `font-display: swap` (performance optimization)
- [ ] Empty state SVG is visible and attractive
- [ ] Delete icon SVG is clear and accessible (16-24px size)

---

## Summary: Ticket Count & Dependencies

| Story ID | Total Tickets | FE Tickets | OTH Tickets | Estimated Effort (Hours) |
|---|---|---|---|---|
| **TM-USER-001** (View Tasks) | 5 | 4 | 1 | 22-27 hours |
| **TM-USER-002** (Add Task) | 4 | 3 | 1 | 17-21 hours |
| **TM-USER-003** (Toggle Complete) | 3 | 2 | 1 | 12-15 hours |
| **TM-USER-004** (Delete Task) | 3 | 2 | 1 | 11-14 hours |
| **Setup** | 2 | 0 | 2 | 2-3 hours |
| **TOTAL** | **17** | **11** | **6** | **64-80 hours** |

### Critical Path (Blocking Dependencies)
1. **TM-SETUP-OTH-T01** (project setup) → All other tickets
2. **TM-USER-001-FE-T01** (HTML structure) → All FE tickets
3. **TM-USER-001-FE-T02** (CSS design system) → All styling tickets
4. **TM-USER-001-FE-T03** (rendering logic) → Add/Toggle/Delete tickets

### Recommended Execution Order
1. **Phase 1 (Setup):** TM-SETUP-OTH-T01, TM-SETUP-OTH-T02
2. **Phase 2 (View Foundation):** TM-USER-001-FE-T01, T02, T03
3. **Phase 3 (Add Functionality):** TM-USER-002-FE-T01, T02
4. **Phase 4 (Toggle & Delete):** TM-USER-003-FE-T01, TM-USER-004-FE-T01
5. **Phase 5 (Animations):** TM-USER-001-FE-T04, TM-USER-002-FE-T03, TM-USER-003-FE-T02, TM-USER-004-FE-T02
6. **Phase 6 (Quality & Metrics):** TM-USER-001-OTH-T05, TM-USER-002-OTH-T04, TM-USER-003-OTH-T03, TM-USER-004-OTH-T03

---

## Notes

### Why No DB/BE Tickets?
This feature is intentionally designed as a **frontend-only application** with LocalStorage persistence. There is no backend API or database in v1.0. All tickets are either:
- **FE (Frontend):** HTML/CSS/JavaScript implementation
- **OTH (Other):** Setup, testing, observability, documentation

Future versions (v2.0+) may introduce backend synchronization, at which point DB/BE tickets would be added for:
- User authentication (BE)
- Cloud storage API (BE)
- Multi-device sync (DB + BE)

### Ticket Sizing Philosophy
Tickets are sized to be **completable in 1-2 days** by a single developer. Larger stories (e.g., TM-USER-001) are broken into 4-5 smaller tickets to maintain thin vertical slices and enable incremental progress.

### Testing Strategy
- **v1.0 (Manual Testing):** Acceptance criteria validated manually (Scenarios from user stories)
- **v1.1 (Automated Testing):** Add unit tests (Jest) and E2E tests (Playwright) in future tickets
- **Accessibility Testing:** Dedicated OTH ticket (TM-USER-001-OTH-T05) ensures WCAG AA compliance

### Security Posture
All frontend tickets include **XSS prevention** as a non-negotiable requirement:
- Use `textContent` or `innerText` (never `innerHTML`) for user-generated content
- Validate/sanitize input before persistence
- Escape special characters in error messages

### Performance Budget Enforcement
Every FE ticket must respect:
- **Bundle size:** JS <50KB, CSS <20KB (gzipped)
- **Interaction time:** <100ms response
- **Lighthouse:** Performance ≥90, Accessibility ≥90
- **Animations:** GPU-accelerated (`transform`, `opacity` only)
