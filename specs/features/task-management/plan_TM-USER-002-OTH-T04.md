# TM-USER-002-OTH-T04 — Implementation Plan

**Source ticket**: `specs/features/task-management/tickets.md` → **TM-USER-002-OTH-T04**  
**Related user story**: TM-USER-002 (Add New Task)  
**Plan version**: v1.0 — (AI Agent, 2026-01-31 22:30)  
**Traceability**: Implements Usage Metrics (Observability).

---

## 1) Context & Objective

**Ticket summary:**  
Implement a lightweight, client-side metrics tracking system to measure user engagement (Total tasks created, Tasks per session). This supports the product awareness of user behavior without external trackers (privacy-first).

**Business value:**  
Understanding if users are actually creating tasks is vital for "Success" definition.

**Impacted entities/tables:**  
- `localStorage` (Key: `taskflow-metrics`)

---

## 2) Scope

### In Scope
- **Metrics Module:**
  - `incrementTotalTasks()`
  - `trackSession()` (Reset daily)
- **Integration:**
  - Call from `addTask()`
- **Debug:**
  - Console command `window.TaskFlow.getMetrics()` to view data.

### Out of Scope
- **Visualization:** No UI dashboard.
- **Reporting:** No sending data to server.

---

## 3) Detailed Work Plan

### 3.1 Test-first sequencing

**Step 1: Metric Logic**  
- Test increment logic (0 -> 1).
- Test session reset (mock date change).

**Step 2: Integration**  
- Add task -> Verify metric increased.

---

## 4) Atomic Task Breakdown

### Task 1: Create Metrics Module

**Purpose:**  
Encapsulate tracking logic.  
**Traceability**: `TM-USER-002-OTH-T04`

**Logic:**
```javascript
const Metrics = {
  get() { return JSON.parse(localStorage.getItem('taskflow-metrics') || '{"total":0, "session":0, "date":null}'); },
  save(data) { localStorage.setItem('taskflow-metrics', JSON.stringify(data)); },
  trackAdd() {
    const data = this.get();
    const today = new Date().toDateString();
    if (data.date !== today) {
      data.session = 0;
      data.date = today;
    }
    data.total++;
    data.session++;
    this.save(data);
  }
};
```

---

### Task 2: Integrate into Add Flow

**Purpose:**  
Automate tracking.  
**Traceability**: `TM-USER-002-OTH-T04`

**Action:**
- inside `addTask()` success path, call `Metrics.trackAdd()`.

---

### Task 3: Debug Access

**Purpose:**  
Allow developer inspection.  
**Traceability**: `TM-USER-002-OTH-T04`

**Action:**
- `window.TaskFlow = { metrics: Metrics };`

---

## 5) Risks & Mitigations

| Risk | Impact | Probability | Mitigation |
|---|---|---|---|
| LocalStorage Wipe | Data Loss | Medium | Acceptable (Client-side only metrics are ephemeral). |

---

## 6) Dependencies

**Upstream:**
- TM-USER-002-FE-T02

---

## 7) Acceptance Criteria (From Ticket)

- [ ] Total tasks increments.
- [ ] Session resets on new day.
- [ ] Data persists.

---

## 8) Completion Criteria

**This ticket is DONE when:**
1. Adding a task increments the counter in localStorage.
2. Changing system date resets the session counter.
