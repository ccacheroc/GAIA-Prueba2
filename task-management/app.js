/**
 * TaskFlow - Application Logic
 * 
 * Feature: Task Management
 * Tickets: TM-USER-001 (View), TM-USER-002 (Add), TM-USER-003 (Complete), TM-USER-004 (Delete)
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
        this.setupEventListeners();
        this.renderAll();
    },

    setupEventListeners() {
        const form = document.getElementById('task-form');
        const input = document.getElementById('new-task-input');

        if (form) {
            form.addEventListener('submit', (e) => this.handleAddTask(e));
        }

        if (input) {
            input.addEventListener('input', () => DOMRenderer.hideError());
        }
    },

    handleAddTask(e) {
        e.preventDefault();
        const input = document.getElementById('new-task-input');
        const text = input.value.trim();

        // 1. Validation
        if (!text) {
            DOMRenderer.showError('Por favor, escribe una tarea');
            return;
        }

        // 2. Create Task Object
        const newTask = {
            id: Date.now().toString(),
            text: text,
            completed: false,
            createdAt: Date.now()
        };

        // 3. Update State (Add to beginning)
        this.tasks.unshift(newTask);

        // 4. Optimistic UI Update (Prepend + Animation)
        DOMRenderer.prependTask(newTask);

        // Update Counter immediatelly
        const pendingCount = this.tasks.filter(t => !t.completed).length;
        DOMRenderer.updateCounter(pendingCount);

        // Clear Input immediately
        input.value = '';
        input.focus();

        // 5. Async Persistence (Yield to UI thread)
        requestAnimationFrame(() => {
            setTimeout(() => {
                const saved = StorageWrapper.saveTasks(this.tasks);
                if (!saved) {
                    // Rollback if storage failed
                    this.tasks.shift();
                    DOMRenderer.removeTaskElement(newTask.id); // Need to implement this helper or just re-render
                    DOMRenderer.showError('No se pudo guardar la tarea. Memoria llena.');
                    // Revert counter
                    DOMRenderer.updateCounter(pendingCount - 1);
                }
            }, 0);
        });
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
        // Full re-render for init or large changes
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
            return true;
        } catch (error) {
            console.error('Error saving tasks:', error);
            return false;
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
        emptyState: document.getElementById('empty-state'),
        errorMsg: document.getElementById('task-error')
    },

    createTaskElement(task) {
        const li = document.createElement('li');
        li.className = `task-card ${task.completed ? 'task-card--completed' : ''}`;
        li.setAttribute('data-id', task.id);

        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        checkbox.checked = task.completed;
        checkbox.setAttribute('aria-label', `Marcar como ${task.completed ? 'pendiente' : 'completada'}`);
        checkbox.className = 'task-checkbox';

        const span = document.createElement('span');
        span.className = 'task-text';
        span.textContent = task.text;

        const deleteBtn = document.createElement('button');
        deleteBtn.className = 'delete-btn';
        deleteBtn.setAttribute('aria-label', `Eliminar tarea: ${task.text}`);
        deleteBtn.innerHTML = `
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M3 5 L3 17 C3 18.1 3.9 19 5 19 L15 19 C16.1 19 17 18.1 17 17 L17 5" />
                <path d="M1 5 L19 5" />
                <path d="M7 5 L7 3 C7 1.9 7.9 1 9 1 L11 1 C12.1 1 13 1.9 13 3 L13 5" />
                <path d="M8 8 L8 15" />
                <path d="M12 8 L12 15" />
            </svg>
        `;

        li.appendChild(checkbox);
        li.appendChild(span);
        li.appendChild(deleteBtn);
        return li;
    },

    renderTaskList(tasks) {
        this.elements.taskList.innerHTML = '';
        const fragment = document.createDocumentFragment();
        tasks.forEach(task => {
            fragment.appendChild(this.createTaskElement(task));
        });
        this.elements.taskList.appendChild(fragment);
    },

    prependTask(task) {
        if (this.elements.taskList.children.length === 0 && this.elements.emptyState.style.display !== 'none') {
            this.toggleEmptyState(false);
        }

        const el = this.createTaskElement(task);
        el.classList.add('anim-enter');
        this.elements.taskList.prepend(el);
    },

    removeTaskElement(id) {
        const el = this.elements.taskList.querySelector(`[data-id="${id}"]`);
        if (el) el.remove();

        if (this.elements.taskList.children.length === 0) {
            this.toggleEmptyState(true);
        }
    },

    updateCounter(count) {
        const text = count === 1 ? '1 tarea pendiente' : `${count} tareas pendientes`;
        this.elements.taskCounter.textContent = text;
    },

    toggleEmptyState(isEmpty) {
        this.elements.taskList.style.display = isEmpty ? 'none' : 'flex';
        this.elements.emptyState.style.display = isEmpty ? 'flex' : 'none';
    },

    showError(msg) {
        this.elements.errorMsg.textContent = msg;
        setTimeout(() => this.hideError(), 3000);
    },

    hideError() {
        this.elements.errorMsg.textContent = '';
    }
};
