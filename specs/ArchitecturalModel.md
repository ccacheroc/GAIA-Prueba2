# Architectural Model — Task Management (MVP)

> **Status:** Draft (v1.0)  
> **Source:** `specs/features/task-management/`  
> **Updated:** 2026-01-31

## C4 Model: System Context

The **TaskFlow** application is a standalone Single Page Application (SPA) running entirely within the user's web browser.

```mermaid
C4Context
    title System Context diagram for TaskFlow

    Person(user, "User", "A person who needs to manage daily tasks")
    System(taskflow, "TaskFlow App", "Allows users to add, complete, and delete tasks locally")
    
    Rel(user, taskflow, "Uses", "Web Browser")
```

## C4 Model: Container

Since this is a client-side only app, the "System" is the "Container".

```mermaid
C4Container
    title Container diagram for TaskFlow

    Person(user, "User", "Uses the application")

    Container_Boundary(c1, "TaskFlow Web Application") {
        Container(spa, "Single Page App", "HTML, CSS, JS", "Provides the task management functionality via web browser")
        ContainerDb(localstorage, "LocalStorage", "Browser API", "Persists user tasks locally on the device")
    }

    Rel(user, spa, "Interacts with", "HTTPS")
    Rel(spa, localstorage, "Reads/Writes", "JSON")
```

## Component Architecture (Frontend)

The application follows a simple Vanilla JS architecture without a framework complexity.

- **Presentation Layer (View):** `index.html` (DOM/Semantics) + `styles.css` (Visuals/Tokens)
- **Logic Layer (Controller):** `app.js` (Event Handlers, DOM Manipulation, Validation)
- **Data Layer (Model):** `app.js` (TaskManager class, LocalStorage Wrapper)

```mermaid
classDiagram
    class IndexHTML {
        +Form Input
        +Task List Container
        +Empty State
    }
    class AppJS {
        +init()
        +renderTaskList()
        +addTask()
        +toggleTask()
        +deleteTask()
    }
    class LocalStorageAdapter {
        +saveTasks(tasks)
        +loadTasks()
    }

    IndexHTML <.. AppJS : Manipulates DOM
    AppJS --> LocalStorageAdapter : Persists Data
```

## Tech Stack Principles

- **No Frameworks:** Vanilla JS (ES6+) to minimize bloat and complexity.
- **No Backend:** Client-side only.
- **Optimization:** GPU-accelerated animations (`transform`, `opacity`).
- **Safety:** XSS prevention (TextContent only).
