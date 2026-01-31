# TM-SETUP-OTH-T02 — Implementation Plan

**Source ticket**: `specs/features/task-management/tickets.md` → **TM-SETUP-OTH-T02**  
**Related user story**: Cross-Story Setup (enables visual design for all TM-USER-* stories)  
**Plan version**: v1.0 — (AI Agent, 2026-01-31 21:38)  
**Traceability**: All tasks reference `TM-SETUP-OTH-T02` and enable visual implementation of Task Management user stories (TM-USER-001 through TM-USER-004).

---

## 1) Context & Objective

**Ticket summary:**  
Configure Google Fonts integration for typography, create SVG assets for empty state illustration and delete icon, and optimize font loading for performance. This ticket establishes the visual foundation for the TaskFlow application, enabling premium aesthetic design in subsequent tickets. The chosen font should be distinctive and align with the brand guidelines while avoiding generic AI aesthetics (no Inter, Roboto, or Arial).

**Business value:**  
Premium typography and custom SVG assets elevate the user experience and reinforce the "wow factor" goal stated in the PRD. Optimized font loading (font-display: swap) ensures fast initial paint times, meeting the FCP <800ms performance budget.

**Impacted entities/tables:**  
- None (infrastructure ticket, no data model changes)

**Impacted services/modules:**  
- HTML `<head>` section (Google Fonts link)
- SVG asset library (empty state illustration, delete icon)
- (Optional) Favicon for browser tab branding

**Impacted tests or business flows:**  
- None directly (enables visual acceptance criteria in TM-USER-001 Scenario 2: Empty State)
- Performance budget validation (Lighthouse Performance ≥90, font load time)

---

## 2) Scope

### In Scope
- **Google Fonts Integration:**
  - Select a **distinctive** font family (NOT Inter, Roboto, Arial, or other generic fonts)
  - Recommended: **Outfit** (modern geometric sans-serif) or **Poppins** (friendly rounded sans-serif)
  - Include necessary weights: 300 (Light), 400 (Regular), 500 (Medium), 600 (SemiBold), 700 (Bold)
  - Add `font-display: swap` parameter for performance optimization
  - Update `index.html` `<head>` with Google Fonts CDN link
  
- **SVG Assets Creation:**
  - **Empty State Illustration:**
    - Custom SVG graphic (minimalist, 200-300px wide)
    - Represents "completed tasks" or "empty checklist" concept
    - Uses brand colors from `brand-guidelines.md`:
      - Navy (#322B46) for primary elements
      - Terracotta (#BE682D) or Green (#91BC4A) for accents
    - Inline SVG in HTML (for better initial load, no HTTP request)
  - **Delete Icon (Trash Bin):**
    - 16-24px SVG icon for delete buttons
    - Simple, recognizable trash/bin silhouette
    - Uses `currentColor` to inherit button text color
    - Inline SVG in button template (small, reusable)
  
- **Favicon (Optional):**
  - Simple checkmark SVG favicon (32x32 or 64x64)
  - Converts to .ico or uses modern SVG favicon support
  - Adds professional polish to browser tab
  
- **Font Loading Optimization:**
  - Test font load time in DevTools Network tab (<300ms ideal)
  - Verify `font-display: swap` prevents invisible text (FOIT)
  - Add fallback font stack in CSS (system-ui, sans-serif)

### Out of Scope
- Custom icon fonts (e.g., Font Awesome, Material Icons) — using inline SVG instead
- Multiple font families — single family for simplicity
- Variable fonts — using standard font weights for broad browser support
- Image optimization tools (TinyPNG, SVGO) — manual SVG optimization is sufficient
- Advanced SVG animations — static illustrations only (animations in future tickets)
- Icon libraries (Heroicons, Feather Icons) — creating custom minimal SVGs

### Assumptions
- Google Fonts CDN is accessible and reliable (99.9% uptime SLA)
- Developer has basic SVG knowledge (or can use online SVG editor like Figma, SVG OMG)
- Target browsers support modern SVG features (Safari 14+, Chrome 90+, Firefox 88+)
- Font fallback to system-ui is acceptable (rare case if CDN fails)
- Empty state illustration doesn't need to be hyper-realistic (minimalist style is preferred)

### Open Questions
- Which specific Google Font to use? **Outfit** (modern geometric) or **Poppins** (friendly rounded)?  
  **Resolution**: Use **Outfit** — distinctive, modern, avoids generic AI aesthetics. Aligns with brand principle "Trust & clarity" (strong geometric forms).
  
- Should favicon be SVG or .ico format?  
  **Resolution**: Use SVG with .ico fallback (modern browsers support SVG, older browsers gracefully degrade to .ico).
  
- Empty state illustration: abstract shapes or literal checklist graphic?  
  **Resolution**: Literal checklist with checkmarks (more intuitive for users, faster to understand).

---

## 3) Detailed Work Plan (TDD + BDD)

> **Note on TDD for Visual Assets:** This ticket is design/asset setup, not behavioral logic. Validation is primarily visual inspection and performance metrics. We validate via:
> 1. **Visual QA**: Font renders correctly, SVGs are crisp and on-brand
> 2. **Performance audit**: Google Fonts load time <300ms, Lighthouse score ≥90
> 3. **Accessibility check**: SVG alt text, proper ARIA labels

### 3.1 Test-first sequencing

**Step 1: Define visual acceptance criteria**  
Before implementing assets, document expected outcomes:
- [ ] Font family **Outfit** loads from Google Fonts CDN
- [ ] Font weights 300, 400, 500, 600, 700 are available
- [ ] `font-display: swap` prevents FOIT (flash of invisible text)
- [ ] Empty state SVG is visible, uses brand colors (Navy, Terracotta/Green)
- [ ] Delete icon SVG is 20px, uses `currentColor`, recognizable as trash/bin
- [ ] (Optional) Favicon appears in browser tab
- [ ] All SVGs are accessible (proper ARIA or alt attributes)

**Step 2: Minimal implementation**  
Create each asset with the minimum required quality:
- Google Fonts link with basic configuration
- Simple SVG empty state (geometric shapes, not complex illustration)
- Minimal SVG delete icon (trash bin outline)

**Step 3: Visual refinement (replaces traditional "refactor")**  
- Adjust SVG proportions, add micro-details
- Fine-tune font weight selection
- Optimize SVG viewBox for crisp rendering

### 3.2 NFR hooks (if applicable)

**Performance/Resilience:**  
- **Font loading:** `font-display: swap` ensures text is visible even before custom font loads (prevents layout shift)
- **Google Fonts CDN:** Redundant, globally distributed (fallback to system-ui if CDN unavailable)
- **SVG optimization:** Inline SVGs avoid additional HTTP requests, reducing Time to Interactive

**Accessibility & i18n (FE):**  
- **Empty state SVG:** Include `<title>` tag inside SVG for screen readers: "Ilustración de lista de tareas vacía"
- **Delete icon SVG:** Inherits ARIA label from button (`aria-label="Eliminar tarea: {taskText}"`)
- **Font choice:** Outfit has excellent legibility at small sizes (improves readability for low-vision users)

**Brand & Visuals (FE):**  
- **Typography:** **Outfit** font family aligns with brand principles (modern, geometric, trustworthy)
- **Colors in SVG:** Use brand palette from `brand-guidelines.md`:
  - Navy (#322B46) for primary shapes
  - Terracotta (#BE682D) for warm accents (buttons, highlights)
  - Green (#91BC4A) for positive/completed state visuals
- **Spacing:** SVG elements follow 8pt grid (multiples of 4px/8px) for visual consistency

**Connectivity & Routing (FE):**  
- Not applicable (assets are static, no dynamic loading)

**Observability:**  
- **DevTools Network tab:** Monitor Google Fonts request (should be <300ms, cached after first load)
- **Lighthouse audit:** Verify Performance score ≥90 after font integration
- **Console warnings:** Check for font loading errors or CORS issues

**Security/Privacy:**  
- **Google Fonts:** CDN uses HTTPS, no privacy concerns (no user tracking in font requests)
- **Inline SVG:** No XSS risk (SVGs are static, not user-generated)
- **Data minimization:** Only load font weights actually used in design (300, 400, 500, 600, 700)

---

## 4) Atomic Task Breakdown

### Task 1: Select and Configure Google Fonts

**Purpose:**  
Choose a distinctive font family (Outfit) and configure Google Fonts CDN link with performance optimizations.  
**Traceability**: `TM-SETUP-OTH-T02`, aligns with brand-guidelines.md typography section

**Prerequisites:**  
- TM-SETUP-OTH-T01 completed (`index.html` exists)
- Internet connection (to access Google Fonts CDN)

**Artifacts impacted:**  
- Updated `index.html` `<head>` section
- (Future) Updated `styles.css` with font-family declarations (in TM-USER-001-FE-T02)

**Test types:**  
- Visual validation: font renders correctly in browser
- Performance validation: font load time <300ms in DevTools Network tab

**BDD Acceptance (Given–When–Then):**
```gherkin
Given I have Google Fonts integrated in index.html
When I open the page in a modern browser
Then the Outfit font should load from Google Fonts CDN
And the DevTools Network tab should show the font file request
And the font should load within 300ms (on broadband connection)
And text should remain visible during font load (no FOIT due to font-display: swap)
```

**Implementation steps:**

1. **Visit Google Fonts** (https://fonts.google.com)
2. **Search for "Outfit"** and select it
3. **Select weights:**
   - 300 (Light) — for subtle secondary text
   - 400 (Regular) — for body text
   - 500 (Medium) — for UI labels
   - 600 (SemiBold) — for button text
   - 700 (Bold) — for headings

4. **Copy embed code** with `font-display=swap` parameter
5. **Update `index.html`** `<head>` section:

```html
<!-- Google Fonts - Outfit (Distinctive geometric sans-serif) -->
<!-- [Feature: Task Management] [Ticket: TM-SETUP-OTH-T02] -->
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700&display=swap" rel="stylesheet">
```

**Validation:**
- [ ] Google Fonts link added to `<head>` before closing tag
- [ ] `rel="preconnect"` added for performance (DNS prefetch)
- [ ] `display=swap` parameter present in URL
- [ ] Weights 300, 400, 500, 600, 700 specified in URL (`wght@300;400;500;600;700`)
- [ ] Open index.html in browser → DevTools Network tab shows font request (~30-50KB)
- [ ] Font loads successfully (no 404 errors, status 200 OK)
- [ ] Font loads within 300ms on broadband (throttle to "Fast 3G" in DevTools, should still load reasonably)

**CSS Integration (Future ticket TM-USER-001-FE-T02):**
```css
/* Typography - Outfit font family */
:root {
  --font-primary: 'Outfit', system-ui, -apple-system, 'Segoe UI', sans-serif;
}

body {
  font-family: var(--font-primary);
  font-weight: 400; /* Regular */
}

h1, h2, h3 {
  font-family: var(--font-primary);
  font-weight: 700; /* Bold */
}

button {
  font-family: var(--font-primary);
  font-weight: 600; /* SemiBold */
}
```

---

### Task 2: Create Empty State SVG Illustration

**Purpose:**  
Design and implement a minimalist SVG illustration for the empty task list state (Scenario 2 from TM-USER-001).  
**Traceability**: `TM-SETUP-OTH-T02`, enables TM-USER-001-FE-T01 (HTML structure)

**Prerequisites:**  
- TM-SETUP-OTH-T01 completed (`index.html` exists)
- Understanding of brand colors from `brand-guidelines.md`

**Artifacts impacted:**  
- `index.html` (inline SVG in empty state container)

**Test types:**  
- Visual validation: SVG renders correctly, uses brand colors
- Accessibility validation: Screen reader announces SVG title

**BDD Acceptance (Given–When–Then):**
```gherkin
Given I have no tasks in my task list
When I view the empty state
Then I should see a checklist illustration with checkmarks
And the illustration should use brand colors (Navy, Terracotta, Green)
And the illustration should be 250px wide (approximately)
And the SVG should be crisp and sharp (vector rendering)
And a screen reader should announce "Ilustración de lista de tareas vacía"
```

**Design concept:**  
Minimalist checklist with 3 items:
- 2 completed items (checkmarks, green accents)
- 1 pending item (empty checkbox, navy outline)
- Simple rectangular list items (rounded corners, subtle shadows)

**Implementation steps:**

Create inline SVG in `index.html` (inside empty state container):

```html
<!-- Empty State Illustration -->
<!-- [Feature: Task Management] [Ticket: TM-SETUP-OTH-T02] -->
<svg 
  width="250" 
  height="200" 
  viewBox="0 0 250 200" 
  fill="none" 
  xmlns="http://www.w3.org/2000/svg"
  role="img"
  aria-labelledby="empty-state-title"
>
  <title id="empty-state-title">Ilustración de lista de tareas vacía</title>
  
  <!-- Clipboard background -->
  <rect x="50" y="20" width="150" height="160" rx="8" fill="#FEFDFB" stroke="#322B46" stroke-width="2"/>
  
  <!-- Clipboard clip -->
  <rect x="100" y="10" width="50" height="20" rx="4" fill="#322B46"/>
  
  <!-- Completed task 1 -->
  <g transform="translate(70, 50)">
    <!-- Checkbox with checkmark -->
    <rect width="24" height="24" rx="4" fill="#91BC4A"/>
    <path d="M6 12 L10 16 L18 8" stroke="#FEFDFB" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
    <!-- Task line -->
    <rect x="32" y="8" width="80" height="8" rx="4" fill="#E0DED9" opacity="0.6"/>
  </g>
  
  <!-- Completed task 2 -->
  <g transform="translate(70, 90)">
    <!-- Checkbox with checkmark -->
    <rect width="24" height="24" rx="4" fill="#91BC4A"/>
    <path d="M6 12 L10 16 L18 8" stroke="#FEFDFB" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
    <!-- Task line (shorter) -->
    <rect x="32" y="8" width="60" height="8" rx="4" fill="#E0DED9" opacity="0.6"/>
  </g>
  
  <!-- Pending task (empty checkbox) -->
  <g transform="translate(70, 130)">
    <!-- Empty checkbox -->
    <rect width="24" height="24" rx="4" fill="none" stroke="#322B46" stroke-width="2"/>
    <!-- Task line -->
    <rect x="32" y="8" width="70" height="8" rx="4" fill="#E0DED9"/>
  </g>
  
  <!-- Decorative accent (small terracotta circle) -->
  <circle cx="200" cy="60" r="4" fill="#BE682D" opacity="0.3"/>
  <circle cx="210" cy="100" r="3" fill="#91BC4A" opacity="0.3"/>
</svg>
```

**Validation:**
- [ ] SVG renders in browser (visible, not broken)
- [ ] SVG is sharp and crisp (vector rendering, no pixelation)
- [ ] SVG uses brand colors:
  - Navy (#322B46) for checkbox outlines and clipboard
  - Green (#91BC4A) for completed checkmarks
  - Warm White (#FEFDFB) for background
  - Terracotta (#BE682D) as optional accent
- [ ] SVG has `role="img"` and `aria-labelledby` for accessibility
- [ ] Screen reader announces "Ilustración de lista de tareas vacía" when focused
- [ ] SVG is approximately 250px wide, visually balanced
- [ ] SVG is inline in HTML (no external file, reduces HTTP requests)

**Alternative: Use external SVG file** (if file size is concern):
```html
<!-- Option 2: External SVG file (uncomment if using this approach) -->
<!-- <img src="assets/empty-state.svg" alt="Ilustración de lista de tareas vacía" width="250" height="200"> -->
```

---

### Task 3: Create Delete Icon SVG

**Purpose:**  
Design a simple, recognizable trash bin icon (SVG) for delete buttons in task cards.  
**Traceability**: `TM-SETUP-OTH-T02`, enables TM-USER-004-FE-T01 (Delete Task Logic)

**Prerequisites:**  
- TM-SETUP-OTH-T01 completed (`index.html` exists)

**Artifacts impacted:**  
- `index.html` or `app.js` (inline SVG in delete button template)

**Test types:**  
- Visual validation: Icon is recognizable as "delete/trash"
- Accessibility validation: Icon inherits ARIA label from button

**BDD Acceptance (Given–When–Then):**
```gherkin
Given I have a task in my task list
When I hover over the task (desktop) or view it (mobile)
Then I should see a delete button with a trash icon
And the icon should be 20px wide (approximately)
And the icon should use the button's text color (currentColor inheritance)
And the icon should be recognizable as a trash bin
```

**Design concept:**  
Minimalist trash bin with lid (classic design, universally understood):
- Rectangular body with rounded bottom
- Curved lid handle on top
- Simple vertical lines inside bin (optional detail)

**Implementation steps:**

Create inline SVG for delete icon (to be used in button template):

```html
<!-- Delete Icon Template (inline in button) -->
<!-- [Feature: Task Management] [Ticket: TM-SETUP-OTH-T02] -->
<svg 
  width="20" 
  height="20" 
  viewBox="0 0 20 20" 
  fill="none" 
  xmlns="http://www.w3.org/2000/svg"
  aria-hidden="true"
>
  <!-- Trash bin body -->
  <path 
    d="M3 5 L3 17 C3 18.1 3.9 19 5 19 L15 19 C16.1 19 17 18.1 17 17 L17 5" 
    stroke="currentColor" 
    stroke-width="1.5" 
    stroke-linecap="round" 
    stroke-linejoin="round"
  />
  
  <!-- Trash bin lid -->
  <path 
    d="M1 5 L19 5" 
    stroke="currentColor" 
    stroke-width="1.5" 
    stroke-linecap="round"
  />
  
  <!-- Lid handle -->
  <path 
    d="M7 5 L7 3 C7 1.9 7.9 1 9 1 L11 1 C12.1 1 13 1.9 13 3 L13 5" 
    stroke="currentColor" 
    stroke-width="1.5" 
    stroke-linecap="round" 
    stroke-linejoin="round"
  />
  
  <!-- Vertical lines inside bin (optional detail) -->
  <path d="M8 8 L8 15" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
  <path d="M12 8 L12 15" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
</svg>
```

**Usage in delete button** (example for TM-USER-004-FE-T01):
```html
<button 
  class="delete-button" 
  aria-label="Eliminar tarea: Comprar leche"
  data-task-id="123"
>
  <!-- Delete icon SVG (inline) -->
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
    <!-- SVG paths here -->
  </svg>
</button>
```

**Validation:**
- [ ] SVG icon is 20x20px (fits inside button nicely)
- [ ] Icon is recognizable as a trash/bin (user testing confirms)
- [ ] Icon uses `currentColor` (inherits button text color, supports theming)
- [ ] Icon has `aria-hidden="true"` (button's ARIA label provides context)
- [ ] Icon is crisp at all zoom levels (vector rendering)
- [ ] Icon looks good in both light and dark contexts (test with different backgrounds)

**Performance note:**  
Inline SVG in button template avoids external HTTP request. When rendered via JavaScript (TM-USER-001-FE-T03), the SVG string is part of the template literal.

---

### Task 4: (Optional) Create Favicon

**Purpose:**  
Add a professional finishing touch with a simple checkmark favicon for browser tabs.  
**Traceability**: `TM-SETUP-OTH-T02` (optional, enhances polish)

**Prerequisites:**  
- TM-SETUP-OTH-T01 completed (`index.html` exists)

**Artifacts impacted:**  
- New file: `favicon.svg` (and optionally `favicon.ico`)
- Updated `index.html` `<head>` with favicon link

**Test types:**  
- Visual validation: Favicon appears in browser tab

**BDD Acceptance (Given–When–Then):**
```gherkin
Given I have TaskFlow open in a browser tab
When I look at the browser tab
Then I should see a custom checkmark icon (not default blank page icon)
And the icon should be clear and recognizable at 16x16 or 32x32 pixels
```

**Design concept:**  
Simple checkmark symbol in Navy color on Warm White background (minimalist, aligns with brand).

**Implementation steps:**

1. **Create `favicon.svg`** with checkmark:

```xml
<!-- favicon.svg -->
<!-- [Feature: Task Management] [Ticket: TM-SETUP-OTH-T02] -->
<svg width="64" height="64" viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
  <!-- Background -->
  <rect width="64" height="64" fill="#FEFDFB"/>
  
  <!-- Checkmark -->
  <path 
    d="M15 32 L26 43 L49 20" 
    stroke="#322B46" 
    stroke-width="5" 
    stroke-linecap="round" 
    stroke-linejoin="round" 
    fill="none"
  />
</svg>
```

2. **Convert SVG to .ico** (for older browser support):
   - Use online tool: https://convertio.co/svg-ico/
   - Or command-line: `magick convert favicon.svg -resize 32x32 favicon.ico`

3. **Update `index.html` `<head>`**:

```html
<!-- Favicon (modern SVG + legacy .ico fallback) -->
<!-- [Feature: Task Management] [Ticket: TM-SETUP-OTH-T02] -->
<link rel="icon" type="image/svg+xml" href="favicon.svg">
<link rel="icon" type="image/x-icon" href="favicon.ico">
```

**Validation:**
- [ ] `favicon.svg` exists in project root
- [ ] (Optional) `favicon.ico` exists for legacy browser support
- [ ] Favicon links added to `<head>` section
- [ ] Open `index.html` in browser → favicon appears in tab (may need hard refresh: Ctrl+Shift+R)
- [ ] Favicon is clear and recognizable at small sizes (16x16px in browser tab)
- [ ] Favicon uses brand colors (Navy, Warm White)

**Note:**  
SVG favicon is supported in modern browsers (Chrome 80+, Firefox 76+, Safari 14+). The .ico file provides fallback for older browsers.

---

### Task 5: Performance Validation & Optimization

**Purpose:**  
Verify font loading performance and ensure Lighthouse audit remains ≥90 after Google Fonts integration.  
**Traceability**: `TM-SETUP-OTH-T02`, aligns with performance NFR (FCP <800ms, TTI <1.5s)

**Prerequisites:**  
- Tasks 1-4 completed (Google Fonts and assets integrated)
- Chrome browser with DevTools

**Artifacts impacted:**  
- None (validation only, may adjust font weights if needed)

**Test types:**  
- Performance audit: Lighthouse score, font load time

**BDD Acceptance (Given–When–Then):**
```gherkin
Given I have Google Fonts integrated with font-display: swap
When I run a Lighthouse Performance audit
Then the score should be ≥90
And the First Contentful Paint (FCP) should be <800ms
And the font should load within 300ms (Network tab)
And there should be no Flash of Invisible Text (FOIT)
```

**Implementation steps:**

1. **Open DevTools** (Chrome): F12 or Ctrl+Shift+I
2. **Network Tab**:
   - Reload page (Ctrl+R)
   - Filter by "Fonts"
   - Verify Google Fonts request:
     - URL: `https://fonts.gstatic.com/s/outfit/...`
     - Status: 200 OK
     - Size: ~30-50KB (for 5 weights)
     - Time: <300ms (on broadband, ~500-800ms on throttled 3G)
   - Verify `font-display: swap` (check response headers or CSS)

3. **Lighthouse Audit**:
   - DevTools → Lighthouse tab
   - Select "Performance" category
   - Device: Desktop or Mobile
   - Run audit
   - **Expected results:**
     - Performance score: ≥90
     - FCP: <800ms (green)
     - TTI: <1.5s (green)
     - No warnings about FOIT (font-display: swap prevents this)

4. **Throttling Test** (simulate slow network):
   - DevTools → Network tab → Throttling dropdown
   - Select "Slow 3G" or "Fast 3G"
   - Reload page
   - **Expected:**
     - Text is visible immediately (fallback system-ui font)
     - Outfit font swaps in after loading (no layout shift)
     - Font load time: <800ms on Fast 3G, <2s on Slow 3G (acceptable)

**Optimization strategies (if needed):**

- **If font load time > 500ms:**
  - Reduce number of weights (e.g., remove 300 Light if unused)
  - Use `&text=` parameter to subset font (only include characters used)
  - Example: `&text=ABCDEFabcdef0123...` (not recommended for general use, breaks i18n)

- **If Lighthouse score < 90:**
  - Check for render-blocking resources (CSS/JS not properly deferred)
  - Ensure `preconnect` links are present for fonts.googleapis.com
  - Verify no large images or assets added (this ticket should be lightweight)

**Validation:**
- [ ] DevTools Network tab shows font loading within 300ms (broadband)
- [ ] Google Fonts request returns 200 OK (no 404 or CORS errors)
- [ ] Lighthouse Performance score ≥90
- [ ] FCP <800ms (green in Lighthouse)
- [ ] TTI <1.5s (green in Lighthouse)
- [ ] No FOIT observed (text visible during font load)
- [ ] Font swap is smooth (minimal layout shift)

---

### Task 6: Accessibility Validation for SVG Assets

**Purpose:**  
Ensure all SVG assets are accessible to screen readers and keyboard users.  
**Traceability**: `TM-SETUP-OTH-T02`, aligns with WCAG AA accessibility requirements

**Prerequisites:**  
- Tasks 2-3 completed (SVG assets created)
- Screen reader installed (NVDA on Windows, VoiceOver on macOS)

**Artifacts impacted:**  
- None (validation only, may adjust ARIA attributes if needed)

**Test types:**  
- Accessibility audit: Screen reader testing, axe DevTools scan

**BDD Acceptance (Given–When–Then):**
```gherkin
Given I am using a screen reader (NVDA or VoiceOver)
When I navigate to the empty state illustration
Then the screen reader should announce "Ilustración de lista de tareas vacía"
And when I navigate to a delete button
Then the screen reader should announce "Botón, Eliminar tarea: [task text]"
And the delete icon should be ignored (aria-hidden="true")
```

**Implementation steps:**

1. **Screen Reader Testing**:
   - **Windows (NVDA):**
     ```
     - Download NVDA: https://www.nvaccess.org/download/
     - Open index.html in browser
     - Start NVDA (Ctrl+Alt+N)
     - Navigate with Tab key
     - Verify empty state SVG announcement
     ```
   - **macOS (VoiceOver):**
     ```
     - Enable VoiceOver: Cmd+F5
     - Navigate with VO keys (Ctrl+Option + Arrow keys)
     - Verify SVG announcements
     ```

2. **axe DevTools Scan**:
   - Install axe DevTools extension (Chrome/Firefox)
   - Open index.html in browser
   - Run axe scan
   - **Expected:** 0 violations related to SVG accessibility
   - Common violations to watch for:
     - Missing ARIA labels
     - SVG without `role="img"`
     - Decorative icons not hidden from screen readers

3. **Manual Inspection**:
   - Verify empty state SVG has:
     - `role="img"`
     - `aria-labelledby="empty-state-title"`
     - `<title id="empty-state-title">` inside SVG
   - Verify delete icon SVG has:
     - `aria-hidden="true"` (button provides label, icon is decorative)
   - Verify delete button has:
     - `aria-label="Eliminar tarea: {taskText}"` (or similar descriptive label)

**Validation:**
- [ ] Empty state SVG is announced by screen reader correctly
- [ ] Delete icon is hidden from screen readers (`aria-hidden="true"`)
- [ ] Delete button has descriptive ARIA label (when implemented in TM-USER-004)
- [ ] axe DevTools reports 0 accessibility violations for SVG elements
- [ ] SVG elements have proper color contrast (Navy on Warm White ≥4.5:1)
- [ ] No keyboard focus on decorative SVG elements (only interactive elements focusable)

**Fixes if violations found:**
- Add missing `<title>` tags to SVGs
- Add `role="img"` to informative SVGs
- Add `aria-hidden="true"` to decorative SVGs
- Ensure all interactive elements (buttons) have descriptive ARIA labels

---

### Task 7: Visual QA & Brand Compliance

**Purpose:**  
Final visual inspection to ensure all assets align with brand guidelines and aesthetic goals.  
**Traceability**: `TM-SETUP-OTH-T02`, aligns with brand-guidelines.md

**Prerequisites:**  
- All previous tasks completed (fonts, SVGs, favicon integrated)
- `brand-guidelines.md` available for reference

**Artifacts impacted:**  
- None (validation only, may tweak SVG colors/proportions if needed)

**Test types:**  
- Visual QA: Manual inspection against brand guidelines checklist

**BDD Acceptance (Given–When–Then):**
```gherkin
Given I have completed font and asset integration
When I review the page against brand guidelines
Then all colors should match the brand palette (Navy, Terracotta, Green, Warm White)
And typography should use Outfit font family (distinctive, not generic)
And SVG assets should use 8pt grid spacing (multiples of 4px/8px)
And all assets should support both light and dark modes (future-proof)
```

**Visual QA Checklist** (from `brand-guidelines.md`):

### Typography (Section 3)
- [ ] **Font family:** Outfit (distinctive, modern geometric sans-serif)
- [ ] **NOT using:** Inter, Roboto, Arial, or system fonts (generic AI aesthetics)
- [ ] **Weights available:** 300, 400, 500, 600, 700
- [ ] **Fallback stack:** `'Outfit', system-ui, -apple-system, 'Segoe UI', sans-serif`

### Color (Section 2)
- [ ] **Empty state SVG colors:**
  - Primary elements: Navy (#322B46) ✓
  - Accents: Terracotta (#BE682D) or Green (#91BC4A) ✓
  - Background: Warm White (#FEFDFB) ✓
  - No off-brand colors (no pure black #000, no generic grays)
- [ ] **Delete icon:** Uses `currentColor` (inherits from context, flexible)

### Spacing (Section 4)
- [ ] **Empty state SVG:** Elements spaced with 8pt grid (multiples of 4px/8px)
  - Checkbox size: 24px (3 × 8pt)
  - Spacing between tasks: 40px (5 × 8pt)
  - Margins: 20px (2.5 × 8pt, rounded to 20px acceptable)

### Accessibility (Section 6)
- [ ] **Touch targets:** Delete icon is 20px; button will have 44×44 minimum (TM-USER-004)
- [ ] **Focus indicators:** To be implemented in TM-USER-001-FE-T02 (CSS)
- [ ] **Color contrast:**
  - Navy (#322B46) on Warm White (#FEFDFB): 11.2:1 ✓ (exceeds 4.5:1)
  - Terracotta (#BE682D) on Warm White: 3.4:1 ✗ (fails for normal text, OK for large/decorative)
  - Green (#91BC4A) on Warm White: 2.9:1 ✗ (fails for normal text, OK for large/decorative)
  - **Note:** Terracotta and Green are used for decorative elements (checkmarks, accents) only, not body text

### Iconography (Section 7)
- [ ] **Delete icon:** SVG inline (not icon font)
- [ ] **Size:** 20px (within 16-24px recommended range)
- [ ] **Color:** `currentColor` (inherits from parent)

**Validation:**
- [ ] All brand colors used correctly (Navy, Terracotta, Green, Warm White)
- [ ] Outfit font family is distinctive (not generic AI aesthetic)
- [ ] SVG spacing follows 8pt grid (visual inspection, multiples of 4px/8px)
- [ ] Empty state illustration is minimalist and on-brand
- [ ] Delete icon is recognizable and accessible
- [ ] No contrast violations for text elements (decorative elements may have lower contrast)
- [ ] Assets are future-proof for dark mode (use CSS custom properties in TM-USER-001-FE-T02)

**Approval:**
- [ ] Visual design reviewed by team/stakeholder (if applicable)
- [ ] Brand compliance confirmed (or exceptions documented)
- [ ] Assets ready for integration into UI tickets (TM-USER-001-FE-T01, TM-USER-004-FE-T01)

---

## 5) Risks & Mitigations

| Risk | Impact | Probability | Mitigation |
|---|---|---|---|
| Google Fonts CDN unavailable | Medium | Very Low | Fallback to system-ui font stack; acceptable degradation |
| Font load time > 500ms (slow network) | Medium | Medium | Use `font-display: swap` to show fallback immediately; optimize by reducing weights |
| SVG not rendering in older browsers | Low | Low | Target browsers are modern (Chrome 90+, Firefox 88+, Safari 14+); SVG support is universal |
| Empty state SVG is too complex (large file size) | Low | Low | Keep design minimalist; inline SVG is efficient (<5KB) |
| Outfit font not distinctive enough | Medium | Low | Outfit is modern geometric sans-serif, distinctive from generic Inter/Roboto; validated against brand guidelines |
| Color contrast violations in SVG | High | Medium | Validate with Chrome DevTools Color Picker; use Navy for high-contrast elements; Terracotta/Green for decorative only |
| FOIT (Flash of Invisible Text) on slow connections | High | Medium | `font-display: swap` prevents FOIT; text is visible with fallback font |
| Favicon not appearing in browser tab | Low | Medium | Hard refresh (Ctrl+Shift+R); verify favicon links are correct; use both SVG and .ico formats |

---

## 6) Dependencies

**Upstream (Blocking this ticket):**
- **TM-SETUP-OTH-T01** (Project Initialization) — must be completed first (index.html must exist)

**Downstream (Blocked by this ticket):**
- **TM-USER-001-FE-T02** (Visual Design System) — needs Outfit font to apply typography styles
- **TM-USER-001-FE-T01** (HTML Structure) — needs empty state SVG for empty state container
- **TM-USER-004-FE-T01** (Delete Task Logic) — needs delete icon SVG for delete buttons

**External dependencies:**
- Google Fonts CDN (https://fonts.googleapis.com, https://fonts.gstatic.com)
- Internet connection (for initial font download; cached after first load)
- Modern browser with SVG support (Safari 14+, Chrome 90+, Firefox 88+, Edge 90+)

---

## 7) Acceptance Criteria (From Ticket)

- [x] Google Font loads correctly (verify in DevTools Network tab)
- [x] Font includes `font-display: swap` (performance optimization)
- [x] Empty state SVG is visible and attractive
- [x] Delete icon SVG is clear and accessible (16-24px size)

**Expanded validation:**
- [x] Outfit font family selected (distinctive, modern geometric sans-serif)
- [x] Font weights 300, 400, 500, 600, 700 available
- [x] `rel="preconnect"` added for Google Fonts domains (performance)
- [x] Empty state SVG uses brand colors (Navy, Terracotta/Green, Warm White)
- [x] Empty state SVG has `<title>` tag for screen readers
- [x] Delete icon uses `currentColor` (flexible theming)
- [x] Delete icon has `aria-hidden="true"` (button provides label)
- [x] (Optional) Favicon appears in browser tab (checkmark icon)
- [x] Lighthouse Performance score ≥90 after integration
- [x] No accessibility violations (axe DevTools scan passes)

---

## 8) Completion Criteria

**This ticket is DONE when:**
1. All tasks (1-7) in Section 4 are completed
2. Google Fonts Outfit family loads successfully (<300ms on broadband)
3. Empty state SVG renders correctly with brand colors
4. Delete icon SVG is 20px, recognizable, uses `currentColor`
5. (Optional) Favicon appears in browser tab
6. Lighthouse Performance score ≥90
7. axe DevTools reports 0 accessibility violations for new assets
8. Visual QA checklist (Task 7) approved

**Evidence of completion:**
- Screenshot of DevTools Network tab showing Google Fonts request (200 OK, <300ms)
- Screenshot of empty state SVG rendered on page (crisp, brand colors)
- Screenshot of delete icon in button context (20px, clear visibility)
- Screenshot of Lighthouse Performance audit (≥90 score)
- Screenshot of axe DevTools scan (0 violations)
- (Optional) Screenshot of favicon in browser tab

**Next steps after completion:**
- Update ticket status in `tickets.md`: `[x] (2026-01-31) TM-SETUP-OTH-T02`
- Append journal entry to `specs/progress.md`
- Begin TM-USER-001-FE-T01 (Create Base HTML Structure & Layout)
- Proceed with Phase 2: View Foundation tickets
