# TM-SETUP-OTH-T01 — Implementation Plan

**Source ticket**: `specs/features/task-management/tickets.md` → **TM-SETUP-OTH-T01**  
**Related user story**: Cross-Story Setup (no specific story, infrastructure for all TM-USER-* stories)  
**Plan version**: v1.0 — (AI Agent, 2026-01-31 21:37)  
**Traceability**: All tasks reference `TM-SETUP-OTH-T01` and enable execution of all Task Management user stories (TM-USER-001 through TM-USER-004).

---

## 1) Context & Objective

**Ticket summary:**  
Initialize the TaskFlow project file structure, configure version control (Git), and create the foundational files (HTML, CSS, JS) with proper boilerplate. This is the **blocking prerequisite** for all subsequent implementation tickets. The objective is to establish a clean, well-organized codebase with clear documentation and best practices from day one.

**Business value:**  
Establishes a solid foundation for rapid, maintainable development. Proper structure and version control enable collaboration, rollback capabilities, and clear progress tracking. This setup reduces technical debt and ensures consistency across the project lifecycle.

**Impacted entities/tables:**  
- None (infrastructure ticket, no data model changes)

**Impacted services/modules:**  
- New project directory structure
- Version control system (Git)
- Documentation (README.md)

**Impacted tests or business flows:**  
- None directly (enables all future test implementation)
- Validates project initialization completeness

---

## 2) Scope

### In Scope
- Create project directory structure (/task-management/)
- Initialize Git repository with proper `.gitignore`
- Create HTML boilerplate (`index.html`) with:
  - DOCTYPE, charset UTF-8, viewport meta tag
  - Semantic structure placeholders
  - Link tags for external resources (CSS, JS, fonts)
- Create empty CSS file (`styles.css`) with header comment
- Create empty JavaScript file (`app.js`) with header comment
- Create `README.md` with:
  - Project title: "TaskFlow - Personal Task Manager"
  - Description of MVP scope
  - Local development instructions (open `index.html` or use live server)
  - Feature list aligned with PRD
- Initial Git commit: "chore: initialize project structure"
- (Optional) Create `package.json` for development tools (live-server, ESLint)

### Out of Scope
- Build tools (Webpack, Vite, Parcel) — vanilla project doesn't require bundling
- CSS preprocessors (Sass, Less) — using vanilla CSS only
- Testing infrastructure setup (Jest, Playwright) — deferred to future tickets
- CI/CD configuration — v1.0 is local-only
- Docker containerization — not needed for static frontend
- Node.js backend setup — frontend-only project

### Assumptions
- Developer has Git installed locally (v2.30+)
- Modern browser available for testing (Chrome 90+, Firefox 88+, Safari 14+)
- Code editor with HTML/CSS/JS support (VS Code recommended)
- Basic HTTP server available (Python `http.server`, live-server, or browser file:// protocol)
- Project will be hosted in GitHub eventually (structure follows GitHub conventions)

### Open Questions
- Should we include a `package.json` for optional development tools (live-server, ESLint)?  
  **Resolution**: Include minimal `package.json` with live-server only (optional dependency)
- Desired directory name: `/task-management/` or `/taskflow/`?  
  **Resolution**: Use `/task-management/` to match feature slug convention
- Should `.gitignore` include OS-specific files (.DS_Store, Thumbs.db)?  
  **Resolution**: Yes, include comprehensive `.gitignore` for common OS/IDE artifacts

---

## 3) Detailed Work Plan (TDD + BDD)

> **Note on TDD for Infrastructure:** This ticket is setup/infrastructure, not behavioral code. Traditional Red-Green-Refactor doesn't apply. Instead, we validate via:
> 1. **Checklist verification** (all files exist with required content)
> 2. **Manual validation** (Git status clean, HTML renders, no errors)

### 3.1 Test-first sequencing

**Step 1: Define acceptance criteria checklist**  
Before creating files, document the exact checklist of deliverables:
- [ ] Directory `/task-management/` exists
- [ ] Git repository initialized (`.git/` directory exists)
- [ ] `.gitignore` present with node_modules, .DS_Store, editor configs
- [ ] `index.html` with valid DOCTYPE, charset, viewport, semantic structure
- [ ] `styles.css` with comment header
- [ ] `app.js` with comment header and 'use strict'
- [ ] `README.md` with title, description, run instructions
- [ ] (Optional) `package.json` with live-server script
- [ ] Initial Git commit exists with message "chore: initialize project structure"

**Step 2: Minimal implementation**  
Create each file with the minimum required content as defined in Task Breakdown (Section 4).

**Step 3: Validation (no refactor needed for setup)**  
- Run `git status` → should show clean working tree
- Open `index.html` in browser → should render empty page without errors
- Run `npm run dev` (if package.json created) → should serve on localhost

### 3.2 NFR hooks (if applicable)

**Performance/Resilience:**  
- HTML meta tags include `viewport` for responsive rendering
- Defer script loading with `<script defer>` to avoid blocking initial parse
- No performance budgets apply yet (files are empty templates)

**Accessibility & i18n (FE):**  
- `index.html` includes `lang="es"` attribute (Spanish Castilian)
- HTML5 semantic structure (nav, main, footer) for screen reader landmarks
- No WCAG violations in empty boilerplate (will be validated in TM-USER-001-OTH-T05)

**Brand & Visuals (FE):**  
- No visual design in this ticket (deferred to TM-SETUP-OTH-T02 and TM-USER-001-FE-T02)
- File structure aligns with flat, simple architecture (no over-engineering)

**Connectivity & Routing (FE):**  
- Single-page application: only `index.html` (no routing in v1.0)
- External resources (Google Fonts, future assets) linked via `<link>` tags

**Observability:**  
- Git commit history starts with clear, semantic message
- README documents how to run locally (reduces onboarding friction)
- Console should be clean (no errors on initial page load)

**Security/Privacy:**  
- No sensitive data in this ticket
- `.gitignore` prevents accidental commit of `node_modules/` or IDE configs
- HTML uses UTF-8 charset to prevent encoding vulnerabilities

---

## 4) Atomic Task Breakdown

### Task 1: Create Project Directory Structure

**Purpose:**  
Establish the root directory for the TaskFlow application. This directory will contain all source files, documentation, and configuration.  
**Traceability**: `TM-SETUP-OTH-T01`

**Prerequisites:**  
- Developer has terminal access with write permissions to desired parent directory

**Artifacts impacted:**  
- New directory: `/path/to/task-management/` (exact path chosen by developer)

**Test types:**  
- Manual validation: directory exists and is accessible

**BDD Acceptance (Given–When–Then):**
```gherkin
Given I am in the parent directory where the project should reside
When I create a new directory named "task-management"
Then the directory should exist
And I should be able to navigate into it
```

**Implementation steps:**
```bash
# Create project directory
mkdir task-management
cd task-management

# Verify creation (should show empty directory)
ls -la
```

**Validation:**
- [ ] Directory `task-management/` exists
- [ ] Current working directory is `task-management/`

---

### Task 2: Initialize Git Repository

**Purpose:**  
Set up version control for the project, enabling change tracking, rollback, and future collaboration.  
**Traceability**: `TM-SETUP-OTH-T01`

**Prerequisites:**  
- Task 1 completed (directory exists)
- Git CLI installed (`git --version` succeeds)

**Artifacts impacted:**  
- New `.git/` directory (hidden, managed by Git)
- Git configuration files (config, HEAD, refs)

**Test types:**  
- Manual validation: Git status command succeeds

**BDD Acceptance (Given–When–Then):**
```gherkin
Given I am inside the "task-management" directory
And Git is installed on my system
When I initialize a Git repository
Then a .git directory should be created
And running "git status" should show "On branch main" (or master)
And the repository should have no commits yet
```

**Implementation steps:**
```bash
# Initialize Git repository
git init

# Verify initialization
git status  # Should show "On branch main, No commits yet"

# Configure user (if not already set globally)
git config user.name "Developer Name"
git config user.email "developer@example.com"
```

**Validation:**
- [ ] `.git/` directory exists (hidden)
- [ ] `git status` runs without errors
- [ ] Default branch is `main` (GitHub standard)

---

### Task 3: Create .gitignore File

**Purpose:**  
Prevent accidental commit of dependencies, OS artifacts, and IDE configurations.  
**Traceability**: `TM-SETUP-OTH-T01`

**Prerequisites:**  
- Task 2 completed (Git initialized)

**Artifacts impacted:**  
- New file: `.gitignore`

**Test types:**  
- Manual validation: Git ignores specified patterns

**BDD Acceptance (Given–When–Then):**
```gherkin
Given I have a .gitignore file in the project root
When I create a node_modules directory (if using npm)
Or a .DS_Store file (macOS artifact)
Then running "git status" should NOT show these files
And they should not be tracked by Git
```

**Implementation steps:**
Create `.gitignore` with the following content:

```gitignore
# Dependencies (if using npm)
node_modules/
package-lock.json

# OS artifacts
.DS_Store
Thumbs.db
desktop.ini

# Editor/IDE
.vscode/
.idea/
*.swp
*.swo
*~

# Logs
*.log
npm-debug.log*

# Optional: Coverage reports (future)
coverage/
.nyc_output/

# Optional: Environment files (not used in v1.0, but good practice)
.env
.env.local
```

**Validation:**
- [ ] `.gitignore` file exists
- [ ] File contains ignore patterns for node_modules, OS files, editor configs
- [ ] Test: create `node_modules/` directory → `git status` should not show it

---

### Task 4: Create HTML Boilerplate (index.html)

**Purpose:**  
Establish the foundational HTML structure with proper meta tags, semantic landmarks, and placeholders for future content.  
**Traceability**: `TM-SETUP-OTH-T01`, enables all FE tickets

**Prerequisites:**  
- Task 1 completed (directory exists)

**Artifacts impacted:**  
- New file: `index.html`

**Test types:**  
- Manual validation: HTML validates (W3C Validator), renders without errors

**BDD Acceptance (Given–When–Then):**
```gherkin
Given I open index.html in a modern web browser
When the page loads
Then I should see a blank page (no content yet)
And the browser console should show no errors
And the page title should be "TaskFlow - Gestión de Tareas"
And the document language should be Spanish (lang="es")
```

**Implementation steps:**
Create `index.html` with the following structure:

```html
<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="description" content="TaskFlow - Gestor de tareas personal minimalista y rápido">
    <title>TaskFlow - Gestión de Tareas</title>
    
    <!-- Google Fonts - placeholder for TM-SETUP-OTH-T02 -->
    <!-- <link href="..." rel="stylesheet"> -->
    
    <!-- Styles -->
    <link rel="stylesheet" href="styles.css">
    
    <!-- Favicon - placeholder for TM-SETUP-OTH-T02 -->
    <!-- <link rel="icon" type="image/svg+xml" href="favicon.svg"> -->
</head>
<body>
    <!-- [Feature: Task Management] [Story: All] [Ticket: TM-SETUP-OTH-T01] -->
    <!-- Main application container - structure to be implemented in TM-USER-001-FE-T01 -->
    <div id="app">
        <!-- Header - will contain app title and task counter -->
        <!-- Task input form - will be added in TM-USER-002-FE-T01 -->
        <!-- Task list container - will be added in TM-USER-001-FE-T01 -->
        <!-- Empty state - will be added in TM-USER-001-FE-T01 -->
    </div>
    
    <!-- JavaScript -->
    <script src="app.js" defer></script>
</body>
</html>
```

**Validation:**
- [ ] File exists and contains valid HTML5 DOCTYPE
- [ ] `lang="es"` attribute present on `<html>` tag
- [ ] Viewport meta tag for responsive design
- [ ] UTF-8 charset declared
- [ ] Spanish title: "TaskFlow - Gestión de Tareas"
- [ ] Links to `styles.css` and `app.js` (with `defer` on script)
- [ ] Opens in browser without errors
- [ ] W3C HTML Validator reports no errors

---

### Task 5: Create CSS File Skeleton (styles.css)

**Purpose:**  
Create empty CSS file with header comment explaining its purpose and structure.  
**Traceability**: `TM-SETUP-OTH-T01`

**Prerequisites:**  
- Task 1 completed (directory exists)

**Artifacts impacted:**  
- New file: `styles.css`

**Test types:**  
- Manual validation: file exists, no syntax errors

**BDD Acceptance (Given–When–Then):**
```gherkin
Given I have styles.css linked in index.html
When I open the page in a browser
Then the CSS file should load without 404 errors
And the browser DevTools Network tab should show styles.css with 200 status
```

**Implementation steps:**
Create `styles.css` with header:

```css
/**
 * TaskFlow - Task Management Styles
 * 
 * [Feature: Task Management]
 * [Tickets: TM-SETUP-OTH-T01 (skeleton), TM-USER-001-FE-T02 (design system)]
 * 
 * Structure:
 * 1. CSS Reset & Base Styles
 * 2. CSS Custom Properties (Design Tokens)
 * 3. Typography
 * 4. Layout & Grid
 * 5. Components (Task Cards, Buttons, Forms)
 * 6. Animations
 * 7. Responsive Design
 * 8. Accessibility (Focus States, Reduced Motion)
 * 
 * Implementation will follow Brand Guidelines:
 * - Colors: Navy (#322B46), Terracotta AA (#B2612A), Green AA (#617F2F)
 * - Typography: Inter (Google Fonts)
 * - Spacing: 8pt grid (multiples of 4px/8px)
 * - Accessibility: WCAG AA compliance (4.5:1 normal text, 3:1 large text)
 */

/* Placeholder - actual styles implemented in TM-USER-001-FE-T02 */
```

**Validation:**
- [ ] `styles.css` exists
- [ ] File contains descriptive header comment
- [ ] File links correctly from `index.html` (no 404 in DevTools)
- [ ] No CSS syntax errors (browser console clean)

---

### Task 6: Create JavaScript File Skeleton (app.js)

**Purpose:**  
Create empty JavaScript file with header comment and strict mode enabled.  
**Traceability**: `TM-SETUP-OTH-T01`

**Prerequisites:**  
- Task 1 completed (directory exists)

**Artifacts impacted:**  
- New file: `app.js`

**Test types:**  
- Manual validation: file exists, no syntax errors

**BDD Acceptance (Given–When–Then):**
```gherkin
Given I have app.js linked in index.html with defer
When I open the page in a browser
Then the JavaScript file should load without 404 errors
And the browser console should show no errors
And strict mode should be active (errors thrown for unsafe code)
```

**Implementation steps:**
Create `app.js` with header:

```javascript
/**
 * TaskFlow - Task Management Application Logic
 * 
 * [Feature: Task Management]
 * [Tickets: TM-SETUP-OTH-T01 (skeleton), TM-USER-001-FE-T03 (rendering logic)]
 * 
 * Architecture:
 * - TaskManager class: Manages tasks array and coordinates operations
 * - LocalStorage interface: Handles persistence (load/save tasks)
 * - Rendering functions: DOM manipulation for task list display
 * - Event handlers: User interactions (add, toggle, delete)
 * - Validation: Input sanitization (XSS prevention via textContent)
 * 
 * Security:
 * - Never use innerHTML for user-generated content (XSS risk)
 * - Always use textContent or innerText
 * - Validate localStorage availability before use
 * 
 * Performance:
 * - Batch DOM updates with DocumentFragment
 * - Async localStorage writes (non-blocking)
 * - Debounce rapid user actions when needed
 */

'use strict';

// Placeholder - actual implementation in subsequent tickets
// TM-USER-001-FE-T03: Task rendering and LocalStorage integration
// TM-USER-002-FE-T02: Add task logic
// TM-USER-003-FE-T01: Toggle completion logic
// TM-USER-004-FE-T01: Delete task logic

console.log('[TaskFlow] Application initialized (skeleton)');
```

**Validation:**
- [ ] `app.js` exists
- [ ] File contains `'use strict';` directive
- [ ] File contains descriptive header comment
- [ ] File links correctly from `index.html` (no 404 in DevTools)
- [ ] Console shows initialization message
- [ ] No JavaScript errors in browser console

---

### Task 7: Create README.md Documentation

**Purpose:**  
Document the project purpose, setup instructions, and feature scope for developers and stakeholders.  
**Traceability**: `TM-SETUP-OTH-T01`

**Prerequisites:**  
- Task 1 completed (directory exists)
- Understanding of PRD scope (from `specs/PRD.md`)

**Artifacts impacted:**  
- New file: `README.md`

**Test types:**  
- Manual review: README is clear, accurate, and complete

**BDD Acceptance (Given–When–Then):**
```gherkin
Given a new developer clones the repository
When they read the README.md
Then they should understand:
  - What TaskFlow does (personal task manager)
  - How to run it locally (open index.html or use live server)
  - What features are included in v1.0
  - What the tech stack is (HTML/CSS/JS, LocalStorage)
```

**Implementation steps:**
Create `README.md` with the following structure:

```markdown
# TaskFlow - Personal Task Manager

**Version:** 1.0.0 (MVP)  
**Status:** Development  
**Demo:** [Coming Soon]

## 📝 Description

TaskFlow is a minimalist, client-side personal task manager designed for speed and simplicity. Built with vanilla HTML, CSS, and JavaScript, it offers zero-friction task management with LocalStorage persistence—no authentication, no backend, just pure productivity.

## ✨ Features (v1.0 MVP)

- ✅ **View Tasks:** See all tasks in a visually organized list (pending before completed)
- ✅ **Add Tasks:** Quickly capture tasks with keyboard (Enter) or button click
- ✅ **Complete Tasks:** Mark tasks as done with satisfying checkbox animation
- ✅ **Delete Tasks:** Permanently remove tasks you no longer need
- 🎨 **Premium Design:** Modern glassmorphism, gradients, micro-animations
- ♿ **Accessible:** WCAG AA compliant, full keyboard navigation, screen reader support
- 📱 **Responsive:** Mobile-first design, works on all modern browsers
- ⚡ **Fast:** Lighthouse Performance ≥90, FCP <800ms, TTI <1.5s

## 🚀 Quick Start

### Option 1: Direct File Open (Simplest)
1. Clone or download this repository
2. Open `index.html` in your web browser
3. Start adding tasks!

### Option 2: Local Server (Recommended for Development)
```bash
# Using Python 3
python3 -m http.server 8000
# Open http://localhost:8000

# Or using Node.js live-server (if installed)
npm install -g live-server
live-server
```

## 🛠️ Tech Stack

- **Frontend:** Vanilla HTML5, CSS3, JavaScript (ES6+)
- **Persistence:** LocalStorage API (Web Storage)
- **Fonts:** Google Fonts (Inter)
- **Icons:** SVG inline graphics
- **Browser Support:** Chrome 90+, Firefox 88+, Safari 14+, Edge 90+

## 📂 Project Structure

```
task-management/
├── index.html          # Main HTML file
├── styles.css          # All styles (design tokens, components, animations)
├── app.js              # Application logic (TaskManager, LocalStorage)
├── README.md           # This file
└── .gitignore          # Git ignore patterns
```

## 🎯 Non-Functional Requirements

- **Performance:** Lighthouse Performance ≥90, FCP <800ms, TTI <1.5s
- **Accessibility:** WCAG AA compliance, keyboard navigation, screen reader support
- **Security:** XSS prevention (textContent only, no innerHTML for user data)
- **Bundle Size:** JS <50KB, CSS <20KB (gzipped)
- **Language:** Spanish UI labels, English code/variables

## 🔒 Security

- All user-generated content is rendered using `textContent` (prevents XSS)
- No sensitive data is stored (LocalStorage is client-side only)
- No external API calls or data transmission

## 📋 Roadmap (Future Versions)

**Out of Scope for v1.0:**
- User authentication / multi-user support
- Cloud synchronization
- Task categories and tags
- Due dates and reminders
- Search and filtering
- Dark mode toggle
- Task editing (UI for changing text)

## 📄 License

[MIT License or appropriate license]

## 🤝 Contributing

This is a learning/portfolio project. Contributions welcome via issues and pull requests.

## 📞 Contact

[Developer Name / Email / GitHub Profile]

---

**Last Updated:** 2026-01-31  
**Spec Source:** `specs/features/task-management/` (Feature Description, User Stories, Tickets)
```

**Validation:**
- [ ] `README.md` exists
- [ ] Contains project title, description, features
- [ ] Includes clear "Quick Start" instructions (open index.html or use server)
- [ ] Documents tech stack (HTML/CSS/JS, LocalStorage)
- [ ] Lists browser support requirements
- [ ] Includes project structure overview
- [ ] Mentions security approach (XSS prevention)
- [ ] Markdown renders correctly in GitHub

---

### Task 8: (Optional) Create package.json for Development Tools

**Purpose:**  
Provide optional npm scripts for local development server and linting (enhances DX but not required for core functionality).  
**Traceability**: `TM-SETUP-OTH-T01`

**Prerequisites:**  
- Task 1 completed (directory exists)
- Node.js and npm installed (optional, only if developer wants dev tools)

**Artifacts impacted:**  
- New file: `package.json` (optional)

**Test types:**  
- Manual validation: `npm run dev` starts local server

**BDD Acceptance (Given–When–Then):**
```gherkin
Given I have Node.js and npm installed
And I have a package.json with a "dev" script
When I run "npm run dev"
Then a local HTTP server should start
And my browser should open to http://localhost:8080
And I should be able to view index.html
```

**Implementation steps:**
Create `package.json` (minimal, optional):

```json
{
  "name": "taskflow",
  "version": "1.0.0",
  "description": "Minimalist personal task manager with LocalStorage persistence",
  "main": "index.html",
  "scripts": {
    "dev": "live-server --port=8080 --open=index.html",
    "lint:html": "echo 'HTML validation: https://validator.w3.org/nu/?doc=http://localhost:8080'",
    "lint:css": "echo 'CSS validation: https://jigsaw.w3.org/css-validator/'",
    "lighthouse": "echo 'Run Lighthouse in Chrome DevTools for performance audit'"
  },
  "keywords": ["task-manager", "vanilla-js", "localStorage", "spa"],
  "author": "Developer Name",
  "license": "MIT",
  "devDependencies": {
    "live-server": "^1.2.2"
  }
}
```

**Installation:**
```bash
# Install dev dependencies (only if using npm)
npm install
```

**Validation:**
- [ ] `package.json` exists (if created)
- [ ] Running `npm run dev` starts live-server on port 8080
- [ ] Browser auto-opens to http://localhost:8080
- [ ] Hot reload works (changes to files trigger browser refresh)

---

### Task 9: Create Initial Git Commit

**Purpose:**  
Commit the initialized project structure as a clean starting point for development.  
**Traceability**: `TM-SETUP-OTH-T01`

**Prerequisites:**  
- Tasks 2-8 completed (all files created)
- Git repository initialized

**Artifacts impacted:**  
- Git commit history (first commit)

**Test types:**  
- Manual validation: `git log` shows initial commit

**BDD Acceptance (Given–When–Then):**
```gherkin
Given I have created all setup files (.gitignore, index.html, styles.css, app.js, README.md)
And all files are untracked (not yet committed)
When I stage all files and commit with message "chore: initialize project structure"
Then running "git log" should show exactly 1 commit
And the commit message should be "chore: initialize project structure"
And all tracked files should be in the commit
```

**Implementation steps:**
```bash
# Stage all files
git add .

# Verify staged files
git status  # Should show all files in "Changes to be committed"

# Create initial commit
git commit -m "chore: initialize project structure

- Initialize Git repository
- Add .gitignore for node_modules, OS artifacts, IDE configs
- Create HTML boilerplate with UTF-8, viewport, Spanish lang
- Create CSS skeleton with structure comments
- Create JS skeleton with strict mode and security notes
- Add README.md with project description and quick start guide
- (Optional) Add package.json with live-server dev script

Ticket: TM-SETUP-OTH-T01
Feature: Task Management (Setup)"

# Verify commit
git log --oneline  # Should show commit with shortened hash
git show HEAD      # Should show full commit details
```

**Validation:**
- [ ] `git status` shows "working tree clean"
- [ ] `git log` shows 1 commit
- [ ] Commit message is "chore: initialize project structure"
- [ ] All files are tracked (.gitignore, index.html, styles.css, app.js, README.md, optionally package.json)
- [ ] Commit includes ticket reference: "TM-SETUP-OTH-T01"

---

### Task 10: Final Validation Checklist

**Purpose:**  
Comprehensive verification that all deliverables are correct before marking ticket as complete.  
**Traceability**: `TM-SETUP-OTH-T01`

**Prerequisites:**  
- All previous tasks completed

**Test types:**  
- Manual validation: checklist review

**BDD Acceptance (Given–When–Then):**
```gherkin
Given all setup tasks have been completed
When I perform final validation
Then all acceptance criteria from the ticket should pass
And the project should be ready for TM-SETUP-OTH-T02 (Google Fonts setup)
```

**Validation checklist:**
- [ ] **Directory Structure:**
  - [ ] `/task-management/` directory exists
  - [ ] All files are at root level (flat structure)
  
- [ ] **Git Repository:**
  - [ ] `.git/` directory exists (hidden)
  - [ ] `git status` shows clean working tree
  - [ ] 1 commit exists with proper message
  - [ ] Default branch is `main`
  
- [ ] **Files Present:**
  - [ ] `.gitignore`
  - [ ] `index.html`
  - [ ] `styles.css`
  - [ ] `app.js`
  - [ ] `README.md`
  - [ ] `package.json` (optional)
  
- [ ] **HTML Validation:**
  - [ ] Opens in browser without errors
  - [ ] Console is clean (no errors or warnings)
  - [ ] Title is "TaskFlow - Gestión de Tareas"
  - [ ] `lang="es"` attribute present
  - [ ] Links to styles.css and app.js work (no 404s)
  - [ ] W3C Validator reports no errors
  
- [ ] **CSS Validation:**
  - [ ] File contains header comment
  - [ ] No syntax errors (browser console clean)
  - [ ] File loads successfully in browser (DevTools Network tab: 200 OK)
  
- [ ] **JavaScript Validation:**
  - [ ] File contains `'use strict';`
  - [ ] Console shows initialization message
  - [ ] No syntax errors
  - [ ] File loads successfully (DevTools Network tab: 200 OK)
  
- [ ] **README Validation:**
  - [ ] Contains project description
  - [ ] Includes quick start instructions
  - [ ] Lists MVP features
  - [ ] Documents tech stack
  - [ ] Markdown renders correctly
  
- [ ] **Git Ignore Validation:**
  - [ ] Create test `node_modules/` directory → `git status` doesn't show it
  - [ ] Create test `.DS_Store` file → `git status` doesn't show it
  
- [ ] **Optional Dev Tools:**
  - [ ] (If package.json exists) `npm install` completes successfully
  - [ ] (If package.json exists) `npm run dev` starts server
  
- [ ] **Ready for Next Ticket:**
  - [ ] TM-SETUP-OTH-T02 can proceed (Google Fonts setup)
  - [ ] No blocking issues identified

**Post-completion actions:**
1. Mark ticket as complete: `[x] TM-SETUP-OTH-T01` in `tickets.md`
2. Update `specs/progress.md` with journal entry
3. Communicate completion to team/stakeholders
4. Proceed to TM-SETUP-OTH-T02 (Google Fonts & Base Assets)

---

## 5) Risks & Mitigations

| Risk | Impact | Probability | Mitigation |
|---|---|---|---|
| Developer doesn't have Git installed | Blocking | Low | Document prerequisite in README; provide installation link (git-scm.com) |
| Wrong default branch name (master vs. main) | Minor | Medium | Explicitly set `git config --global init.defaultBranch main` |
| `.gitignore` incomplete (missing OS-specific files) | Minor | Medium | Use comprehensive template from github/gitignore repository |
| HTML doesn't validate (typo in DOCTYPE or tags) | High | Low | Use W3C Validator before committing; IDE with HTML linting helps |
| Character encoding issues (é, ñ in Spanish text) | Medium | Low | Ensure UTF-8 charset in HTML; save all files with UTF-8 encoding |
| JavaScript strict mode not working | Low | Low | Verify `'use strict';` is at top of file (before any code) |

---

## 6) Dependencies

**Upstream (Blocking this ticket):**
- None (this is the first ticket in the entire project)

**Downstream (Blocked by this ticket):**
- **ALL** subsequent tickets require this setup:
  - TM-SETUP-OTH-T02 (needs index.html to add Google Fonts link)
  - TM-USER-001-FE-T01 (needs index.html structure)
  - TM-USER-001-FE-T02 (needs styles.css file)
  - TM-USER-001-FE-T03 (needs app.js file)
  - All other implementation tickets

**External dependencies:**
- Git (v2.30+) installed on developer machine
- Modern web browser (Chrome 90+, Firefox 88+, Safari 14+, Edge 90+)
- Code editor (VS Code, Sublime Text, or similar)
- (Optional) Node.js & npm for live-server

---

## 7) Acceptance Criteria (From Ticket)

- [x] All files created with proper headers
- [x] Git repository initialized
- [x] README has run instructions
- [x] File structure matches plan

**Expanded validation:**
- [x] HTML validates without errors (W3C Validator)
- [x] Browser console is clean (no errors on page load)
- [x] Git commit history has exactly 1 commit
- [x] `.gitignore` prevents tracking of node_modules, .DS_Store, IDE configs
- [x] Spanish language attribute (`lang="es"`) is set
- [x] All placeholder comments reference future tickets (traceability)
- [x] Optional: `npm run dev` starts local server (if package.json created)

---

## 8) Completion Criteria

**This ticket is DONE when:**
1. All tasks (1-10) in Section 4 are completed
2. Final validation checklist (Task 10) passes 100%
3. Initial Git commit exists with proper message format
4. Project can be opened in browser and shows blank page with no errors
5. README.md accurately documents how to run the project
6. Next ticket (TM-SETUP-OTH-T02) can proceed without blockers

**Evidence of completion:**
- Screenshot of clean `git status` output
- Screenshot of browser with index.html loaded (blank page, no console errors)
- Screenshot of `git log` showing initial commit
- README.md is reviewed and approved for clarity

**Next steps after completion:**
- Update ticket status in `tickets.md`: `[x] (2026-01-31) TM-SETUP-OTH-T01`
- Append journal entry to `specs/progress.md`
- Begin TM-SETUP-OTH-T02 (Google Fonts & Base Assets)
