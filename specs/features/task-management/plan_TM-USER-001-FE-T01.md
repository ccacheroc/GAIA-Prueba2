# TM-USER-001-FE-T01 — Implementation Plan

**Source ticket**: `specs/features/task-management/tickets.md` → **TM-USER-001-FE-T01**  
**Related user story**: TM-USER-001 (View Task List)  
**Plan version**: v1.0 — (AI Agent, 2026-01-31 21:50)  
**Traceability**: Foundational structure for all TM-USER-* stories.

---

## 1) Context & Objective

**Ticket summary:**  
Create the semantic HTML5 structure for the application. This involves transforming the boilerplate `index.html` (created in setup) into a fully structured document with landmarks, regions, and accessibility attributes. It provides the skeleton upon which CSS (T02) and JavaScript (T03) will operate.

**Business value:**  
A semantic and accessible HTML structure is critical for SEO, screen reader support (WCAG AA), and maintainability. It decouples structure from presentation, allowing for easier styling changes and feature expansion.

**Impacted entities/tables:**  
- None (frontend-only)

**Impacted services/modules:**  
- `index.html` (Primary structural file)

**Impacted tests or business flows:**  
- Enables keyboard navigation flow (Tab order)
- Enables screen reader access (Landmarks)
- Foundations for visual regression testing

---

## 2) Scope

### In Scope
- **Semantic HTML5 Structure:**
  - `<header>` for app title and summary
  - `<main>` for primary content (task list)
  - `<section>` or `<div>` wrappers for logical grouping
  - `<ul role="list">` for task items
- **Component Placeholders:**
  - **App Header:** Title ("TaskFlow") + Task Counter ("0 tareas pendientes")
  - **Task Input Area:** Placeholder container (form implementation in TM-USER-002)
  - **Task List:** Empty `<ul>` container
  - **Empty State:** Container with illustration (from T02) and text
- **Accessibility (First-Class Citizen):**
  - ARIA landmarks (`role="banner"`, `role="main"`)
  - Live regions for updates (`aria-live="polite"` for counter)
  - Proper heading hierarchy (`h1` > `h2`)

### Out of Scope
- **Styling:** No CSS rules in this ticket (classes will be added, but styles defined in T02).
- **Behavior:** No JavaScript logic (DOM manipulation in T03).
- **Form Inputs:** Detailed form controls are in TM-USER-002 (placeholder container only).

### Assumptions
- `index.html` already exists from TM-SETUP-OTH-T01.
- Design requires a single-column constraints layout (mobile-first).
- Classes used will follow BEM or utility-first-friendly naming convention (e.g., `.app-header`, `.task-list`, `.empty-state`).

---

## 3) Detailed Work Plan (TDD + BDD)

> **Note on TDD for HTML:** Testing HTML involves verifying structure, attributes, and validity.
> 1. **Validator Check:** HTML must be valid.
> 2. **Selector Check:** Elements must exist with expected IDs/Classes.
> 3. **Accessibility Check:** ARIA roles must be present.

### 3.1 Test-first sequencing

**Step 1: Define structure requirements**  
- [ ] Document specific IDs and Classes to be used (contract for CSS/JS).
- [ ] Define ARIA roles for each region.

**Step 2: Implementation**  
- Edit `index.html` to add structure.

**Step 3: Validation**  
- Validate usage of semantic tags.
- Verify screen reader logic (static analysis).

### 3.2 NFR hooks

- **Accessibility:** Use `<main>` for skip-links support (implied). Use `aria-live` for dynamic content regions.
- **Performance:** Keep DOM depth shallow. Avoid unnecessary wrapper `<div>`s (`ghost nodes`).
- **SEO:** Single `<h1>` tag with application name.

---

## 4) Atomic Task Breakdown

### Task 1: define CSS Class Naming Convention & Structure Contract

**Purpose:**  
Establish the naming contract for CSS classes and IDs so that future CSS/JS tickets don't need to guess selectors.  
**Traceability**: `TM-USER-001-FE-T01`

**Deliverables:**  
- Documented list of selectors in this plan (below).

**Naming Contract (BEM-lite / Semantic):**
- **Container:** `#app` (Root)
- **Header:** `.app-header`
  - Title: `.app-title`
  - Counter: `.task-counter` (ID: `#task-counter`)
- **Main:** `.app-main`
- **Input Section:** `.task-input-container` (ID: `#task-input-container`)
- **List Section:** `.task-list-container`
  - List: `.task-list` (ID: `#task-list`)
- **Empty State:** `.empty-state` (ID: `#empty-state`)
  - Illustration container: `.empty-state__illustration`
  - Text: `.empty-state__text`

**Validation:**
- [ ] Naming convention agreed and documented.

---

### Task 2: Implement App Header Structure

**Purpose:**  
Create the top section of the app containing the logo/title and the status counter.  
**Traceability**: `TM-USER-001-FE-T01`

**Prerequisites:**  
- `index.html` exists.

**Artifacts impacted:**  
- `index.html`

**BDD Acceptance:**
```gherkin
Given I open index.html
Then I should see a <header> element inside #app
And it should contain an <h1> with "TaskFlow"
And it should contain a paragraph/span with id "task-counter"
And the task counter should have aria-live="polite"
```

**Implementation Steps:**
1. Locate `<div id="app">`.
2. Insert `<header class="app-header">`.
3. Add `<h1>`.
4. Add status element.

**Code Snippet:**
```html
<header class="app-header">
  <h1 class="app-title">TaskFlow</h1>
  <p id="task-counter" class="task-counter" aria-live="polite">
    Cargando tareas...
  </p>
</header>
```

---

### Task 3: Implement Main Content & Input Placeholder

**Purpose:**  
Create the main content wrapper and the placeholder for the task input form.  
**Traceability**: `TM-USER-001-FE-T01`

**Artifacts impacted:**  
- `index.html`

**BDD Acceptance:**
```gherkin
Given I am in the #app container
Then I should see a <main> element
And inside main, I should see a section with id "task-input-container"
And the input section should have a comment indicating future form injection
```

**Implementation Steps:**
1. Add `<main class="app-main">` after header.
2. Add `<section id="task-input-container" class="task-input-container">`.
3. Add HTML comments for traceability to TM-USER-002.

**Code Snippet:**
```html
<main class="app-main">
  <!-- [Feature: Task Management] [Story: TM-USER-002] -->
  <section id="task-input-container" class="task-input-container">
    <!-- Task Form will be injected here in TM-USER-002-FE-T01 -->
  </section>
  ...
</main>
```

---

### Task 4: Implement Task List & Empty State Structure

**Purpose:**  
Create the container for the list of tasks and the alternate empty state view.  
**Traceability**: `TM-USER-001-FE-T01`

**Artifacts impacted:**  
- `index.html`

**BDD Acceptance:**
```gherkin
Given I am in the <main> element
Then I should see a <ul id="task-list">
And the ul should have role="list" (optional but explicit)
And I should see a <div id="empty-state">
And the empty state should contain the SVG illustration placeholder
And the empty state should be accessible (aria-labelledby)
```

**Implementation Steps:**
1. Inside `<main>`, add `<ul id="task-list" class="task-list">`.
2. Add `<div id="empty-state" class="empty-state">`.
3. Copy/Paste SVG from T02 into `.empty-state__illustration`.
4. Add message text.

**Code Snippet:**
```html
  <!-- Task List Container -->
  <ul id="task-list" class="task-list" role="list" aria-label="Lista de tareas">
    <!-- Tasks will be rendered here by JS -->
  </ul>

  <!-- Empty State (Hidden via CSS by default later, logic controls visibility) -->
  <div id="empty-state" class="empty-state" aria-labelledby="empty-message">
    <div class="empty-state__illustration">
       <!-- Inline SVG from TM-SETUP-OTH-T02 goes here -->
       <!-- <svg ...> ... </svg> -->
    </div>
    <p id="empty-message" class="empty-state__text">
      No hay tareas pendientes. <br>
      <span class="text-subtle">¡Disfruta tu día!</span>
    </p>
  </div>
```

---

### Task 5: Accessibility & Validation Review

**Purpose:**  
Verify the document against W3C standards and accessibility rules.  
**Traceability**: `TM-USER-001-FE-T01`

**Validation:**
- [ ] Run W3C Validator on file content.
- [ ] Check headings hierarchy (`h1` -> `h2` if any, no skipped levels).
- [ ] Verify `aria-live` on counter.

---

## 5) Risks & Mitigations

| Risk | Impact | Probability | Mitigation |
|---|---|---|---|
| Broken SVG code copy-paste | Visual Glitch | Low | Validate SVG renders in browser immediately after paste. |
| ID collisions with future CSS | Styling Issues | Medium | Adhere strictly to the Naming Contract defined in Task 1. |

---

## 6) Dependencies

**Upstream:**
- TM-SETUP-OTH-T01 (index.html existence)
- TM-SETUP-OTH-T02 (SVG assets availability)

**Downstream:**
- TM-USER-001-FE-T02 (CSS depends on these classes/IDs)
- TM-USER-001-FE-T03 (JS depends on these IDs for DOM manipulation)

---

## 7) Acceptance Criteria (From Ticket)

- [ ] HTML validates without errors (W3C Validator)
- [ ] All interactive elements have proper ARIA roles
- [ ] Page structure is logical when viewed without CSS
- [ ] Task counter has `aria-live="polite"` attribute

---

## 8) Completion Criteria

**This ticket is DONE when:**
1. `index.html` contains the complete semantic structure defined in Tasks 2, 3, and 4.
2. The SVG from T02 is correctly integrated into the empty state container.
3. No CSS or JS logic is implemented (pure structure).
4. Code comments reference the implementation tickets.
