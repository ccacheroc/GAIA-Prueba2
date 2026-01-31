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
        const list = document.getElementById('task-list');

        if (form) {
            form.addEventListener('submit', (e) => this.handleAddTask(e));
        }

        if (input) {
            input.addEventListener('input', () => DOMRenderer.hideError());
        }

        if (list) {
            list.addEventListener('click', (e) => this.handleSubmitEvents(e));
            list.addEventListener('change', (e) => this.handleTaskChange(e));
        }
    },

    handleSubmitEvents(e) {
        // Handle Delete Button Click
        const btn = e.target.closest('.delete-btn');
        if (btn) {
            const card = btn.closest('.task-card');
            const id = card.dataset.id;
            this.deleteTask(id);
        }
    },

    handleAddTask(e) {
        e.preventDefault();
        const input = document.getElementById('new-task-input');
        const text = input.value.trim();

        if (!text) {
            DOMRenderer.showError('Por favor, escribe una tarea');
            return;
        }

        const newTask = {
            id: Date.now().toString(),
            text: text,
            completed: false,
            createdAt: Date.now()
        };

        this.tasks.unshift(newTask);

        DOMRenderer.prependTask(newTask);
        this.updatePendingCount();

        input.value = '';
        input.focus();

        this.persistTasks();
    },

    handleTaskChange(e) {
        if (e.target.matches('.task-checkbox')) {
            const card = e.target.closest('.task-card');
            const id = card.dataset.id;
            this.toggleTaskCompletion(id, e);
        }
    },

    toggleTaskCompletion(id, e) {
        const task = this.tasks.find(t => t.id === id);
        if (task) {
            task.completed = !task.completed;

            if (task.completed && e) {
                const rect = e.target.getBoundingClientRect();
                DOMRenderer.spawnConfetti(rect.left + 10, rect.top + 10);
            }

            this.renderAll();
            this.persistTasks();
        }
    },

    deleteTask(id) {
        this.tasks = this.tasks.filter(t => t.id !== id);
        DOMRenderer.removeTaskElement(id);
        this.updatePendingCount();
        this.persistTasks();
    },

    updatePendingCount() {
        const pendingCount = this.tasks.filter(t => !t.completed).length;
        DOMRenderer.updateCounter(pendingCount);
    },

    persistTasks() {
        requestAnimationFrame(() => {
            setTimeout(() => {
                const saved = StorageWrapper.saveTasks(this.tasks);
                if (!saved) {
                    DOMRenderer.showError('No se pudo guardar. Memoria llena.');
                }
            }, 0);
        });
    },

    getSortedTasks() {
        return [...this.tasks].sort((a, b) => {
            if (a.completed !== b.completed) return a.completed ? 1 : -1;
            return b.createdAt - a.createdAt;
        });
    },

    renderAll() {
        const sortedTasks = this.getSortedTasks();
        this.updatePendingCount();
        DOMRenderer.renderTaskList(sortedTasks);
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
        if (el) {
            el.remove();
        }

        if (this.elements.taskList.children.length === 0) {
            this.toggleEmptyState(true);
        }
    },

    spawnConfetti(x, y) {
        const colors = ['#BE682D', '#2B1B4D', '#4A4063', '#FFFFFF'];
        for (let i = 0; i < 12; i++) {
            const confetti = document.createElement('div');
            confetti.className = 'confetti';
            const angle = Math.random() * Math.PI * 2;
            const velocity = 50 + Math.random() * 50;
            const tx = Math.cos(angle) * velocity + 'px';
            const ty = Math.sin(angle) * velocity + 'px';
            const color = colors[Math.floor(Math.random() * colors.length)];
            confetti.style.setProperty('--tx', tx);
            confetti.style.setProperty('--ty', ty);
            confetti.style.backgroundColor = color;
            confetti.style.left = x + 'px';
            confetti.style.top = y + 'px';
            document.body.appendChild(confetti);
            setTimeout(() => confetti.remove(), 1000);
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
