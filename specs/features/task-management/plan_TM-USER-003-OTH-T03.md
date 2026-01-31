# TM-USER-003-OTH-T03 — Implementation Plan

**Source ticket**: `specs/features/task-management/tickets.md` → **TM-USER-003-OTH-T03**  
**Related user story**: TM-USER-003 (Mark Task as Completed)  
**Plan version**: v1.0 — (AI Agent, 2026-01-31 23:15)  
**Traceability**: Completion Rate Metrics.

---

## 1) Context & Objective

**Ticket summary:**  
Track the percentage of completed tasks.

---

## 2) Scope

### In Scope
- Calculate rate: `(completed / total) * 100`.
- Store in `metrics`.
- Update on toggle.

---

## 4) Atomic Task Breakdown

### Task 1: Update Metrics Module

**Logic:**
```javascript
Metrics.updateCompletionRate = function(tasks) {
  const total = tasks.length;
  if (total === 0) return;
  const completed = tasks.filter(t => t.completed).length;
  const rate = Math.round((completed / total) * 100);
  const data = this.get();
  data.completionRate = rate;
  this.save(data);
};
```

---

## 8) Completion Criteria

**This ticket is DONE when:**
1. `completionRate` appears in localStorage metrics.
