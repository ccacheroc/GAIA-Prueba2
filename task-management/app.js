/**
 * TaskFlow - Application Logic
 * 
 * Feature: Task Management
 * Tickets: TM-USER-001 (View), TM-USER-002 (Add), TM-USER-003 (Complete), TM-USER-004 (Delete)
 * 
 * Architecture:
 * - Data Layer: LocalStorage Wrapper
 * - Business Layer: TaskManager (State, Sorting)
 * - Presentation Layer: DOM Renderer (XSS Safe)
 */

'use strict';

document.addEventListener('DOMContentLoaded', () => {
    TaskManager.init();
});

const STORAGE_KEY = 'taskflow-tasks';

/**
 * Business Logic Controller
 */
const TaskManager = {
    tasks: [],

    init() {
        this.tasks = StorageWrapper.getTasks();

        // --- Temporary Mock Data for Review (Remove in TM-USER-002) ---
        if (this.tasks.length === 0) {
            console.log('Seed: Adding mock tasks for visual verification.');
            this.tasks = [
                { id: '1', text: 'Revisar diseño final', completed: true, createdAt: 1700000000000 },
                { id: '2', text: 'Implementar lógica JS', completed: false, createdAt: 1700000001000 },
                { id: '3', text: 'Comprar café ☕️', completed: false, createdAt: 1700000002000 }
            ];
            StorageWrapper.saveTasks(this.tasks); // Save mock data so it persists once
        }
        // -------------------------------------------------------------

        this.renderAll();
    },

    getSortedTasks() {
        return [...this.tasks].sort((a, b) => {
            // 1. Pending before Completed
            if (a.completed !== b.completed) return a.completed ? 1 : -1;
            // 2. Newest first (descending ID/Timestamp)
            return b.createdAt - a.createdAt;
        });
    },

    renderAll() {
        const sortedTasks = this.getSortedTasks();
        const pendingCount = this.tasks.filter(t => !t.completed).length;

        DOMRenderer.renderTaskList(sortedTasks);
        DOMRenderer.updateCounter(pendingCount);
        DOMRenderer.toggleEmptyState(this.tasks.length === 0);
    }
};


/**
 * Data Persistence Layer
 */
const StorageWrapper = {
    getTasks() {
        try {
            const data = localStorage.getItem(STORAGE_KEY);
            return data ? JSON.parse(data) : [];
        } catch (error) {
            console.error('Error loading tasks:', error);
            return [];
        }
    },

    saveTasks(tasks) {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
        } catch (error) {
            console.error('Error saving tasks:', error);
            alert('No se pudo guardar la tarea. Almacenamiento lleno o bloqueado.');
        }
    }
};


/**
 * Presentation Layer (DOM)
 */
const DOMRenderer = {
    elements: {
        taskList: document.getElementById('task-list'),
        taskCounter: document.getElementById('task-counter'),
        emptyState: document.getElementById('empty-state')
    },

    renderTaskList(tasks) {
        this.elements.taskList.innerHTML = ''; // Clear current list

        const fragment = document.createDocumentFragment();

        tasks.forEach(task => {
            const li = document.createElement('li');
            li.className = `task-card ${task.completed ? 'task-card--completed' : ''}`;
            li.setAttribute('data-id', task.id);

            // 1. Checkbox
            // Note: Interactions will be handled in TM-USER-003
            const checkbox = document.createElement('input');
            checkbox.type = 'checkbox';
            checkbox.checked = task.completed;
            checkbox.setAttribute('aria-label', `Marcar como ${task.completed ? 'pendiente' : 'completada'}`);
            checkbox.className = 'task-checkbox'; // For future styling if needed

            // 2. Text Content (XSS Safe)
            const span = document.createElement('span');
            span.className = 'task-text';
            span.textContent = task.text; // Text node prevents HTML injection

            // 3. Delete Button
            // Note: Interactions will be handled in TM-USER-004
            const deleteBtn = document.createElement('button');
            deleteBtn.className = 'delete-btn';
            deleteBtn.setAttribute('aria-label', `Eliminar tarea: ${task.text}`);
            // Inline SVG Icon (Trash)
            deleteBtn.innerHTML = `
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <path d="M3 5 L3 17 C3 18.1 3.9 19 5 19 L15 19 C16.1 19 17 18.1 17 17 L17 5" />
                    <path d="M1 5 L19 5" />
                    <path d="M7 5 L7 3 C7 1.9 7.9 1 9 1 L11 1 C12.1 1 13 1.9 13 3 L13 5" />
                    <path d="M8 8 L8 15" />
                    <path d="M12 8 L12 15" />
                </svg>
            `;

            // Append all to card
            li.appendChild(checkbox);
            li.appendChild(span);
            li.appendChild(deleteBtn);

            fragment.appendChild(li);
        });

        this.elements.taskList.appendChild(fragment);
    },

    updateCounter(count) {
        const text = count === 1 ? '1 tarea pendiente' : `${count} tareas pendientes`;
        this.elements.taskCounter.textContent = text;
    },

    toggleEmptyState(isEmpty) {
        if (isEmpty) {
            this.elements.taskList.style.display = 'none';
            this.elements.emptyState.style.display = 'flex';
        } else {
            this.elements.taskList.style.display = 'flex';
            this.elements.emptyState.style.display = 'none';
        }
    }
};
