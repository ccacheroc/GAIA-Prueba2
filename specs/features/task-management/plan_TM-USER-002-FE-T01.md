# TM-USER-002-FE-T01 — Implementation Plan

**Source ticket**: `specs/features/task-management/tickets.md` → **TM-USER-002-FE-T01**  
**Related user story**: TM-USER-002 (Add New Task)  
**Plan version**: v1.0 — (AI Agent, 2026-01-31 22:15)  
**Traceability**: Implements UI for capturing user input (Story Scenario 1 & 2).

---

## 1) Context & Objective

**Ticket summary:**  
Create the HTML structure and CSS styling for the "Add Task" input form. This includes a large, accessible text input field and a prominent "Add" button with gradient styling. The form is the primary interaction point for the user and must be visually consistent with the premium design system (Glassmorphism/Gradient) established in TM-USER-001.

**Business value:**  
A clear, accessible, and attractive input form encourages users to capture tasks quickly, which is the core value proposition of the app ("zero-friction").

**Impacted entities/tables:**  
- None (Frontend View)

**Impacted services/modules:**  
- `index.html` (Form injection)
- `styles.css` (Form styling)

**Impacted tests or business flows:**  
- "Add Task" visual flow.

---

## 2) Scope

### In Scope
- **HTML Structure:**
  - `<form>` element (handled naturally by browser for Enter key).
  - `<label>` (visually hidden for a11y).
  - `<input type="text">` with placeholder "¿Qué necesitas hacer?".
  - `<button type="submit">` with text "Añadir".
  - Error message container (`role="alert"`).
- **CSS Styling:**
  - Input: Large touch target (min 44px), glass-like background, focus ring.
  - Button: Primary Gradient background, hover scale effect.
  - Layout: Input takes available space, Button fixed width or flow.
  - Error Message: Red text, small font, hidden by default.

### Out of Scope
- **JavaScript Logic:** No event listeners or validation logic (T02).
- **Animations:** No slide-in/shake animations (T03).
- **Backend:** No server processing.

### Assumptions
- `index.html` has the `#task-input-container` placeholder (from TM-USER-001-FE-T01).
- `styles.css` has the design tokens colors (Navy, Terracotta, etc.).

---

## 3) Detailed Work Plan (TDD + BDD)

> **Note on TDD for Form UI:**
> 1. **Structure Check:** Form exists with correct inputs/labels.
> 2. **A11y Check:** Label passes contrast/association checks.
> 3. **Visual Check:** Button has gradient, input has focus state.

### 3.1 Test-first sequencing

**Step 1: Define Selectors**  
- Form: `.task-form` (ID `#task-form`)
- Input: `.task-input` (ID `#new-task-input`)
- Button: `.add-button`
- Error: `.error-message` (ID `#task-error`)

**Step 2: HTML Implementation**  
- Inject form into placeholder.

**Step 3: CSS Implementation**  
- Style input, button, and layout.

### 3.2 NFR hooks

- **Accessibility:** 
  - `aria-label` or `label` for input. 
  - `aria-describedby` linking input to error message.
  - Touch target size > 44px.
- **Responsiveness:** 
  - Flexbox layout: Input grows (`flex: 1`), button static. Warp on very small screens if needed.

---

## 4) Atomic Task Breakdown

### Task 1: HTML Form Structure

**Purpose:**  
Create the semantic form elements.  
**Traceability**: `TM-USER-002-FE-T01`

**Implementation Steps:**
1. Locate `<section id="task-input-container">`.
2. Insert:
```html
<form id="task-form" class="task-form" novalidate>
  <div class="input-group">
    <label for="new-task-input" class="sr-only">Nueva tarea</label>
    <input 
      type="text" 
      id="new-task-input" 
      class="task-input" 
      placeholder="¿Qué necesitas hacer?" 
      autocomplete="off"
      aria-describedby="task-error"
    >
    <button type="submit" class="add-button">
      Añadir
    </button>
  </div>
  <div id="task-error" class="error-message" role="alert" aria-live="assertive"></div>
</form>
```
3. `sr-only` class creates a visually hidden label (needs definition in CSS if not present).

---

### Task 2: CSS Styling - Layout & Input

**Purpose:**  
Style the form container and text input.  
**Traceability**: `TM-USER-002-FE-T01`

**Implementation Steps:**
1. `.task-form`: Margin-bottom `var(--space-l)`.
2. `.input-group`: Display flex, gap `var(--space-s)`.
3. `.task-input`:
   - Height: 48px (Touch-friendly).
   - Padding: `0 var(--space-m)`.
   - Border-radius: `var(--radius-btn)`.
   - Border: `1px solid var(--color-gray-200)`.
   - Font-size: 1rem.
   - `:focus`: Border color `var(--color-terracotta)`, outline none, box-shadow ring.

---

### Task 3: CSS Styling - Add Button & Error

**Purpose:**  
Style the primary action button and error state.  
**Traceability**: `TM-USER-002-FE-T01`

**Implementation Steps:**
1. `.add-button`:
   - Background: `linear-gradient(135deg, var(--color-navy) 0%, #4A4063 100%)`.
   - Color: `var(--color-white)`.
   - Font-weight: 600.
   - Height: 48px, Padding: `0 var(--space-l)`.
   - Transition: transform 0.1s.
   - `:hover`: transform `scale(1.02)`.
   - `:active`: transform `scale(0.98)`.
2. `.error-message`:
   - Color: `var(--color-terracotta)` (or a semantic 'danger' red if strictly needed, but manual says red/orange accent).
   - Font-size: 0.875rem.
   - Margin-top: `var(--space-xs)`.
   - Min-height: 1.2em (prevent layout jump).

---

## 5) Risks & Mitigations

| Risk | Impact | Probability | Mitigation |
|---|---|---|---|
| Input label availability | Accessibility Fail | Medium | Implement `.sr-only` class to hide label visually but keep it for screen readers. |
| Button text contrast on gradient | Legibility Issue | Low | Use pure white text on dark navy gradient (High contrast). |

---

## 6) Dependencies

**Upstream:**
- TM-USER-001-FE-T01 (HTML Container)
- TM-USER-001-FE-T02 (CSS Tokens)

**Downstream:**
- TM-USER-002-FE-T02 (JS Logic attaches to this form)

---

## 7) Acceptance Criteria (From Ticket)

- [ ] Input field has Spanish placeholder.
- [ ] Button has gradient styling and hover effect.
- [ ] Form is accessible (label, aria-describedby).
- [ ] Input field is touch-friendly (44px height minimum).

---

## 8) Completion Criteria

**This ticket is DONE when:**
1. The form is visible in the browser.
2. The input is clear and easy to type in.
3. The button looks clickable and has the "premium" gradient.
4. No console errors are generated.
