/**
 * Storage Module - Handles LocalStorage operations
 */
export class Storage {
    static getTasks() {
        let tasks;
        if (localStorage.getItem('tasks') === null) {
            tasks = [];
        } else {
            tasks = JSON.parse(localStorage.getItem('tasks'));
        }
        return tasks;
    }

    static saveTasks(tasks) {
        localStorage.setItem('tasks', JSON.stringify(tasks));
    }

    static addTask(task) {
        const tasks = Storage.getTasks();
        tasks.push(task);
        Storage.saveTasks(tasks);
    }

    static deleteTask(id) {
        const tasks = Storage.getTasks();
        const newTasks = tasks.filter(task => task.id !== id);
        Storage.saveTasks(newTasks);
    }

    static updateTask(updatedTask) {
        const tasks = Storage.getTasks();
        const index = tasks.findIndex(task => task.id === updatedTask.id);
        if (index !== -1) {
            tasks[index] = updatedTask;
            Storage.saveTasks(tasks);
        }
    }

    static toggleTaskComplete(id) {
        const tasks = Storage.getTasks();
        const index = tasks.findIndex(task => task.id === id);
        if (index !== -1) {
            tasks[index].completed = !tasks[index].completed;
            Storage.saveTasks(tasks);
        }
    }

    static getTheme() {
        return localStorage.getItem('theme') || 'light';
    }

    static saveTheme(theme) {
        localStorage.setItem('theme', theme);
    }
}
