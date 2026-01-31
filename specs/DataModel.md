# Data Model — Task Management (MVP)

> **Status:** Draft (v1.0)  
> **Source:** `specs/features/task-management/`  
> **Updated:** 2026-01-31

## Overview

For the v1.0 MVP, the application uses **Client-Side Persistence** via the Browser's LocalStorage API. There is no server-side database.

## Entities

### `Task`

Represents a single actionable item created by the user.

| Field | Type | Required | Description | Constraints |
|---|---|---|---|---|
| `id` | String (UUID) | Yes | Unique identifier | Version 4 UUID or timestamp-based specific ID |
| `text` | String | Yes | Content of the task | Max 500 chars, no HTML (XSS prevention) |
| `completed` | Boolean | Yes | Completion status | Default: `false` |
| `createdAt` | Integer (Timestamp) | Yes | Creation date in milliseconds | `Date.now()` format |

## Persistence Layer

### LocalStorage

- **Key:** `taskflow_tasks` (or `tasks`)
- **Format:** JSON String (Array of `Task` objects)
- **Quota:** Browser limit (typically 5MB)

```json
[
  {
    "id": "1738356000000",
    "text": "Buy groceries",
    "completed": false,
    "createdAt": 1738356000000
  }
]
```

## Metrics (Optional)

Stored separately in LocalStorage key: `taskflow_metrics`

```json
{
  "total_tasks_created": 1,
  "tasks_this_session": 1,
  "first_task_added_time": 1738356000000,
  "last_session_date": "2026-01-31"
}
```
