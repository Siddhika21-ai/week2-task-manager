/**
 * UI Module - Handles DOM manipulation
 */
import { formatDate, isOverdue, escapeHtml } from './utils.js';

export class UI {
    constructor() {
        this.taskList = document.getElementById('taskList');
        this.emptyState = document.getElementById('emptyState');
        this.totalTasksEl = document.getElementById('totalTasks');
        this.completedTasksEl = document.getElementById('completedTasks');
        this.activeTasksEl = document.getElementById('activeTasks');
    }

    displayTasks(tasks) {
        // Clear current tasks (except empty state which is toggled)
        const taskItems = this.taskList.querySelectorAll('.task-item');
        taskItems.forEach(item => item.remove());

        if (tasks.length === 0) {
            this.emptyState.style.display = 'block';
        } else {
            this.emptyState.style.display = 'none';
            tasks.forEach(task => this.addTaskToHash(task));
        }

        this.updateStats(tasks);
    }

    addTaskToHash(task) {
        const li = document.createElement('li');
        li.className = `task-item ${task.completed ? 'completed' : ''}`;
        li.dataset.id = task.id;
        li.setAttribute('draggable', true);

        // Priority Class
        const priorityClass = `priority-${task.priority}`;
        const overdueClass = !task.completed && isOverdue(task.dueDate) ? 'text-danger' : '';

        li.innerHTML = `
            <div class="task-checkbox-container">
                <input type="checkbox" class="task-checkbox" ${task.completed ? 'checked' : ''}>
            </div>
            <div class="task-content">
                <span class="task-text">${escapeHtml(task.title)}</span>
                <div class="task-meta">
                    <span class="priority-tag ${priorityClass}">${task.priority}</span>
                    ${task.dueDate ? `<span class="${overdueClass}"><i class="fa-regular fa-calendar"></i> ${formatDate(task.dueDate)}</span>` : ''}
                </div>
            </div>
            <div class="task-actions">
                <button class="action-btn delete-btn" aria-label="Delete Task">
                    <i class="fa-solid fa-trash"></i>
                </button>
            </div>
        `;

        this.taskList.appendChild(li);

        // Add Drag Event Listeners to the new item
        this.addDragEvents(li);
    }

    removeTaskFromDOM(target) {
        if (target.classList.contains('delete-btn') || target.parentElement.classList.contains('delete-btn')) {
            const li = target.closest('.task-item');
            li.style.animation = 'slideIn 0.3s reverse';
            li.addEventListener('animationend', () => {
                li.remove();
                this.checkEmptyState();
            });
            return li.dataset.id;
        }
        return null;
    }

    toggleTaskDOM(target) {
        if (target.classList.contains('task-checkbox')) {
            const li = target.closest('.task-item');
            li.classList.toggle('completed');
            return li.dataset.id;
        }
        return null;
    }

    checkEmptyState() {
        const taskItems = this.taskList.querySelectorAll('.task-item');
        if (taskItems.length === 0) {
            this.emptyState.style.display = 'block';
        } else {
            this.emptyState.style.display = 'none';
        }
    }

    updateStats(tasks) {
        const total = tasks.length;
        const completed = tasks.filter(t => t.completed).length;
        const active = total - completed;

        this.totalTasksEl.textContent = total;
        this.completedTasksEl.textContent = completed;
        this.activeTasksEl.textContent = active;
    }

    setTheme(theme) {
        document.documentElement.setAttribute('data-theme', theme);
        const icon = document.querySelector('#themeToggle i');
        if (theme === 'dark') {
            icon.classList.remove('fa-moon');
            icon.classList.add('fa-sun');
        } else {
            icon.classList.remove('fa-sun');
            icon.classList.add('fa-moon');
        }
    }

    // Drag and Drop Logic
    addDragEvents(item) {
        item.addEventListener('dragstart', () => {
            item.classList.add('dragging');
        });

        item.addEventListener('dragend', () => {
            item.classList.remove('dragging');
        });
    }

    initDragAndDrop(onReorder) {
        this.taskList.addEventListener('dragover', (e) => {
            e.preventDefault();
            const afterElement = this.getDragAfterElement(this.taskList, e.clientY);
            const draggable = document.querySelector('.dragging');
            if (afterElement == null) {
                this.taskList.appendChild(draggable);
            } else {
                this.taskList.insertBefore(draggable, afterElement);
            }
        });

        this.taskList.addEventListener('drop', () => {
            // Logic to save new order can be implemented here if needed
            // For this basic version, visual reordering happens via DOM
            if (onReorder) onReorder();
        });
    }

    getDragAfterElement(container, y) {
        const draggableElements = [...container.querySelectorAll('.task-item:not(.dragging)')];

        return draggableElements.reduce((closest, child) => {
            const box = child.getBoundingClientRect();
            const offset = y - box.top - box.height / 2;
            if (offset < 0 && offset > closest.offset) {
                return { offset: offset, element: child };
            } else {
                return closest;
            }
        }, { offset: Number.NEGATIVE_INFINITY }).element;
    }
}
