/**
 * App Module - Main Controller
 */
import { Storage } from './storage.js';
import { UI } from './ui.js';
import { generateId } from './utils.js';

class App {
    constructor() {
        this.ui = new UI();
        this.init();
    }

    init() {
        // Load Theme
        const theme = Storage.getTheme();
        this.ui.setTheme(theme);

        // Load Tasks
        this.loadTasks();

        // Event Listeners
        this.setupEventListeners();
    }

    loadTasks() {
        const tasks = Storage.getTasks();
        this.ui.displayTasks(tasks);
    }

    setupEventListeners() {
        // Add Task
        document.getElementById('taskForm').addEventListener('submit', (e) => {
            e.preventDefault();
            this.addTask();
        });

        // Task List Actions (Delete, Complete) - Event Delegation
        document.getElementById('taskList').addEventListener('click', (e) => {
            this.handleListClick(e);
        });

        // Filter Actions
        const filterBtns = document.querySelectorAll('.filter-btn');
        filterBtns.forEach(btn => {
            btn.addEventListener('click', (e) => {
                this.filterTasks(e);
            });
        });

        // Clear Completed
        document.getElementById('clearCompletedBtn').addEventListener('click', () => {
            this.clearCompleted();
        });

        // Search
        document.getElementById('searchInput').addEventListener('input', (e) => {
            this.searchTasks(e);
        });

        // Theme Toggle
        document.getElementById('themeToggle').addEventListener('click', () => {
            this.toggleTheme();
        });

        // Drag & Drop Reorder (Update storage after drop)
        this.ui.initDragAndDrop(() => {
            this.updateTaskOrder();
        });
    }

    addTask() {
        const titleInput = document.getElementById('taskInput');
        const priorityInput = document.getElementById('priorityInput');
        const dateInput = document.getElementById('dueDateInput');

        if (titleInput.value.trim() === '') {
            alert('Please add a task title');
            return;
        }

        const task = {
            id: generateId(),
            title: titleInput.value,
            priority: priorityInput.value,
            dueDate: dateInput.value,
            completed: false,
            createdAt: new Date().toISOString()
        };

        Storage.addTask(task);
        this.ui.addTaskToHash(task); // Optimistic UI update
        this.ui.updateStats(Storage.getTasks());

        // Reset form
        titleInput.value = '';
        priorityInput.value = 'medium'; // Default
        dateInput.value = '';
        this.ui.checkEmptyState();
    }

    handleListClick(e) {
        // Delete
        if (e.target.classList.contains('delete-btn') || e.target.parentElement.classList.contains('delete-btn')) {
            const id = this.ui.removeTaskFromDOM(e.target);
            if (id) {
                Storage.deleteTask(id);
                this.ui.updateStats(Storage.getTasks());
            }
        }

        // Toggle Complete
        if (e.target.classList.contains('task-checkbox')) {
            const id = this.ui.toggleTaskDOM(e.target);
            if (id) {
                Storage.toggleTaskComplete(id);
                this.ui.updateStats(Storage.getTasks());
            }
        }
    }

    filterTasks(e) {
        // Update Active Button
        document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
        e.target.classList.add('active');

        const filter = e.target.dataset.filter;
        const tasks = Storage.getTasks();
        let filteredTasks;

        if (filter === 'active') {
            filteredTasks = tasks.filter(task => !task.completed);
        } else if (filter === 'completed') {
            filteredTasks = tasks.filter(task => task.completed);
        } else {
            filteredTasks = tasks;
        }

        this.ui.displayTasks(filteredTasks);
    }

    clearCompleted() {
        let tasks = Storage.getTasks();
        tasks = tasks.filter(task => !task.completed);
        Storage.saveTasks(tasks);
        this.ui.displayTasks(tasks);
    }

    searchTasks(e) {
        const text = e.target.value.toLowerCase();
        const tasks = Storage.getTasks();

        const filteredTasks = tasks.filter(task =>
            task.title.toLowerCase().includes(text)
        );

        this.ui.displayTasks(filteredTasks);
    }

    toggleTheme() {
        let currentTheme = Storage.getTheme();
        let newTheme = currentTheme === 'light' ? 'dark' : 'light';

        Storage.saveTheme(newTheme);
        this.ui.setTheme(newTheme);
    }

    updateTaskOrder() {
        const taskItems = document.querySelectorAll('.task-item');
        const newOrderIds = Array.from(taskItems).map(item => item.dataset.id);

        const allTasks = Storage.getTasks();

        // Sort tasks based on new order of IDs
        const reorderedTasks = newOrderIds.map(id => allTasks.find(t => t.id === id));

        // Save only if we have full list (Drag drop usually happens on 'All' view)
        // A robust solution would need to handle reordering within filtered views more carefully
        if (reorderedTasks.length === allTasks.length) {
            Storage.saveTasks(reorderedTasks);
        }
    }
}

// Initialize App
document.addEventListener('DOMContentLoaded', () => {
    new App();
});
