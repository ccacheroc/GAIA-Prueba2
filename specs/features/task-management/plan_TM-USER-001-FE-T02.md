# TM-USER-001-FE-T02 — Implementation Plan

**Source ticket**: `specs/features/task-management/tickets.md` → **TM-USER-001-FE-T02**  
**Related user story**: TM-USER-001 (View Task List)  
**Plan version**: v1.0 — (AI Agent, 2026-01-31 21:55)  
**Traceability**: Implements visual design system defined in `brand-guidelines.md`.

---

## 1) Context & Objective

**Ticket summary:**  
Implement the comprehensive visual design system using Vanilla CSS. This includes defining all design tokens (colors, typography, spacing) as CSS Custom Properties, applying the "Premium" aesthetic (glassmorphism, subtle gradients, soft shadows), and styling the layout and components created in T01.

**Business value:**  
User experience is a primary differentiator. A polished, trustworthy, and responsive interface builds user confidence and engagement. This ticket delivers the "WOW factor" required by the stakeholders.

**Impacted entities/tables:**  
- None

**Impacted services/modules:**  
- `styles.css` (Sole CSS file)

**Impacted tests or business flows:**  
- Visual regression (checking standard vs completed tasks)
- Response design verification (mobile vs desktop)

---

## 2) Scope

### In Scope
- **Design Tokens (`:root`):**
  - **Colors**: Navy (#322B46), Terracotta (#BE682D), Green (#91BC4A), Warm White (#FEFDFB), Soft Gray (#E0DED9).
  - **Spaces**: 4px micro-grid, 8px base grid.
  - **Typography**: 'Outfit' integration, weight mapping.
  - **Effects**: Shadows, Blur (Backdrop filter).
- **Layout Styling:**
  - Full-screen centered layout with subtle animated background gradient.
  - Responsive container (max-width 600px).
- **Component Styling:**
  - **Header**: Clean typography, distinct counter badge.
  - **Task List**: Gap spacing, removal of default list styles.
  - **Empty State**: Centered content, illustration sizing, text hierarchy.
  - **Task Card**: The "Hero" component.
    - Glassmorphism: `background: rgba(255, 255, 255, 0.7)`, `backdrop-filter: blur(10px)`.
    - Border: 1px solid white/20.
    - Shadow: Soft diffuse shadow.
    - State: Completed (opacity 0.6, strikethrough).

### Out of Scope
- **Animations:** Complex keyframe animations (slide-in/fade-in) are in T04.
- **Dark Mode:** v1.0 is Light Mode polished. (Tokens architecture allows future easy switch).
- **JS Interaction:** No toggling classes via JS yet, just defining the classes.

### Assumptions
- `index.html` has the classes defined in T01 plan.
- Browser supports `backdrop-filter` (modern browsers do).
- 'Outfit' font is loaded.

---

## 3) Detailed Work Plan (TDD + BDD)

> **Note on TDD for CSS:** "Test" means verifying the computed styles and visual outcome.
> 1. **Selector Validation:** Classes exist.
> 2. **Token Usage:** Hardcoded values are forbidden.
> 3. **Responsive Check:** Layout adapts at breakpoints.

### 3.1 Test-first sequencing

**Step 1: Define Tokens**  
Document the exact CSS variables to be created.

**Step 2: Component Implementation**  
Iterative styling:
- Global Reset
- Layout
- Components (Card details)

**Step 3: Visual Validation**  
- Check contrast ratios (DevTools).
- Check mobile view (DevTools).

### 3.2 NFR hooks

- **Performance:** Use `will-change` sparingly. Ensure selectors are efficient (avoid deep nesting).
- **Accessibility:**
  - Focus Ring: Define a global `:focus-visible` style (Terracotta ring).
  - Contrast: Ensure text on Glass background passes 4.5:1.

---

## 4) Atomic Task Breakdown

### Task 1: Initialize Design Tokens (CSS Variables)

**Purpose:**  
Create the system of truth for the design.  
**Traceability**: `TM-USER-001-FE-T02`

**Implementation Steps:**
In `styles.css`, define `:root`:
```css
:root {
  /* Colors - Brand Colors */
  --color-navy: #322B46;
  --color-terracotta: #BE682D;
  --color-green: #91BC4A;
  --color-white: #FEFDFB;
  --color-gray-100: #F3F2F0;
  --color-gray-200: #E0DED9;
  
  /* Semantic Colors */
  --text-primary: var(--color-navy);
  --text-secondary: rgba(50, 43, 70, 0.6);
  --bg-app: #F5F4F1; /* Fallback */
  
  /* Spacing */
  --space-xs: 4px;
  --space-s: 8px;
  --space-m: 16px;
  --space-l: 24px;
  --space-xl: 32px;
  
  /* Typography */
  --font-family: 'Outfit', sans-serif;
  
  /* Effects */
  --shadow-card: 0 4px 20px rgba(50, 43, 70, 0.08);
  --radius-card: 16px;
  --radius-btn: 8px;
}
```

---

### Task 2: Reset & Global Typography

**Purpose:**  
Normalize browser defaults and apply the font family.  
**Traceability**: `TM-USER-001-FE-T02`

**Implementation Steps:**
1. CSS Reset (Box-sizing border-box, remove margins).
2. `body`: Font family 'Outfit', background color/gradient, text color.
3. `button`: Reset border, background, inherit font.

**Visual Goal:** Clean slate, correct font rendering.

---

### Task 3: Background & Main Layout

**Purpose:**  
Create the pleasing "App" container environment.  
**Traceability**: `TM-USER-001-FE-T02`

**Implementation Steps:**
1. `body`: Add a subtle gradient background (e.g., specific direction with brand tints).
2. `#app`: Max-width 640px, Margin 0 auto, Padding defined by tokens.
3. `.app-main`: Flex column gap management.

**Code Concept:**
```css
body {
  background: linear-gradient(135deg, #FEFDFB 0%, #F3F2F0 100%);
  min-height: 100vh;
}
```

---

### Task 4: Header & Counter Styling

**Purpose:**  
Style the title and the dynamic task counter.  
**Traceability**: `TM-USER-001-FE-T02`

**Implementation Steps:**
1. `.app-header`: Flexbox alignment (Title left, Counter right or below).
2. `.app-title`: Font weight 700, size 2rem, tight tracking.
3. `.task-counter`: Font size 1rem, weight 500, color `--text-secondary`.

---

### Task 5: Component - Task Card (Glassmorphism)

**Purpose:**  
The core element. Must look clickable, tactile, and premium.  
**Traceability**: `TM-USER-001-FE-T02`

**Implementation Steps:**
1. `.task-list`: Remove list-style, padding 0. Flex column, gap `--space-s`.
2. `.task-card`:
   - Background: `rgba(255, 255, 255, 0.8)`
   - Backdrop-filter: `blur(8px)`
   - Border: `1px solid rgba(255, 255, 255, 0.5)`
   - Padding: `--space-m`
   - Border-radius: `--radius-card`
   - Box-shadow: `--shadow-card`
   - Display: Flex, align-center, gap `--space-m`
   - Transition: transform 0.2s, box-shadow 0.2s

3. **Hover State**: Lift slightly (`translateY(-2px)`), increase shadow.
4. **Completed State (`.task-card--completed`)**:
   - Opacity: 0.6
   - Text-decoration: line-through
   - Background: transparent mix.

---

### Task 6: Empty State Styling

**Purpose:**  
Make the "zero data" state friendly and not broken-looking.  
**Traceability**: `TM-USER-001-FE-T02`

**Implementation Steps:**
1. `.empty-state`: Text-align center, padding `--space-xl`.
2. `.empty-state__illustration svg`: Max-width 100%, height auto.
3. `.empty-state__text`: Color `--text-secondary`, margin-top `--space-m`.

---

### Task 7: Focus & Accessibility Polish

**Purpose:**  
Ensure keyboard users see where they are.  
**Traceability**: `TM-USER-001-FE-T02`

**Implementation Steps:**
1. `:focus-visible`: Outline 2px solid var(--color-terracotta), outline-offset 2px.
2. Verify contrast of `--text-secondary` against background.

---

### Task 8: Responsive Verification

**Purpose:**  
Ensure mobile layout uses screen real estate effectively.  
**Traceability**: `TM-USER-001-FE-T02`

**Implementation Steps:**
1. `@media (max-width: 480px)`: Reduce padding, reduce font sizes slightly if needed.
2. Ensure touch targets (buttons) have min-height 44px (using padding).

---

## 5) Risks & Mitigations

| Risk | Impact | Probability | Mitigation |
|---|---|---|---|
| Glassmorphism performance on low-end mobile | Scroll jank | Low | Use `backdrop-filter` carefully. Fallback logic not needed for MVP (modern browser support high). |
| Contrast issues with variable font weights | A11y Fail | Medium | Stick to Weight 400+ for body text. |

---

## 6) Dependencies

**Upstream:**
- TM-USER-001-FE-T01 (Selectors must match)

**Downstream:**
- TM-USER-001-FE-T03 (Will apply classes defined here)

---

## 7) Acceptance Criteria (From Ticket)

- [ ] Lighthouse Accessibility score ≥90
- [ ] No hardcoded colors
- [ ] Focus indicators visible
- [ ] Completed tasks styling (strikethrough + opacity)
- [ ] Empty state centered
- [ ] Responsive container
- [ ] Bundle <20KB gzipped

---

## 8) Completion Criteria

**This ticket is DONE when:**
1. `styles.css` is populated with the complete design system.
2. Opening `index.html` (with static mockup content if verified manually) renders the "premium" visual look.
3. Accessibility focus rings work on all interactive elements.
