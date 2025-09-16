/**
 * Main Task Manager Application
 */
class TaskManager {
    constructor() {
        this.storage = new StorageManager();
        this.tasks = this.storage.loadTasks();
        this.settings = this.storage.loadSettings();
        this.currentFilter = 'all';
        this.editingTask = null;
        this.searchTerm = '';
        
        this.init();
    }

    /**
     * Initialize the application
     */
    init() {
        this.bindEvents();
        this.updateStats();
        this.renderTasks();
        this.setMinDate();
    }

    /**
     * Bind all event listeners
     */
    bindEvents() {
        // Form submission
        document.getElementById('taskForm').addEventListener('submit', (e) => {
            e.preventDefault();
            this.handleSubmit();
        });

        // Cancel edit button
        document.getElementById('cancelBtn').addEventListener('click', () => {
            this.cancelEdit();
        });

        // Filter buttons
        document.querySelectorAll('.filter-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                this.setActiveFilter(e.target);
                this.currentFilter = e.target.dataset.filter;
                this.renderTasks();
            });
        });

        // Search input
        document.getElementById('searchInput').addEventListener('input', (e) => {
            this.searchTerm = e.target.value.toLowerCase();
            this.renderTasks();
        });

        // Clear all button
        document.getElementById('clearAllBtn').addEventListener('click', () => {
            this.clearAllTasks();
        });

        // Keyboard shortcuts
        document.addEventListener('keydown', (e) => {
            this.handleKeyboardShortcuts(e);
        });
    }

    /**
     * Set active filter button
     */
    setActiveFilter(activeBtn) {
        document.querySelectorAll('.filter-btn').forEach(btn => 
            btn.classList.remove('active')
        );
        activeBtn.classList.add('active');
    }

    /**
     * Set minimum date to today
     */
    setMinDate() {
        const today = new Date().toISOString().split('T')[0];
        document.getElementById('dueDate').setAttribute('min', today);
    }

    /**
     * Handle form submission
     */
    handleSubmit() {
        const title = document.getElementById('title').value.trim();
        const description = document.getElementById('description').value.trim();
        const priority = document.getElementById('priority').value;
        const dueDate = document.getElementById('dueDate').value;

        // Validation
        if (!title) {
            this.showToast('Please enter a task title', 'error');
            document.getElementById('title').focus();
            return;
        }

        if (title.length > 100) {
            this.showToast('Task title is too long (max 100 characters)', 'error');
            return;
        }

        if (description.length > 500) {
            this.showToast('Description is too long (max 500 characters)', 'error');
            return;
        }

        // Check if due date is in the past (only for new tasks)
        if (dueDate && !this.editingTask) {
            const selectedDate = new Date(dueDate);
            const today = new Date();
            today.setHours(0, 0, 0, 0);
            
            if (selectedDate < today) {
                this.showToast('Due date cannot be in the past', 'error');
                return;
            }
        }

        if (this.editingTask) {
            this.updateTask(title, description, priority, dueDate);
        } else {
            this.createTask(title, description, priority, dueDate);
        }
    }

    /**
     * Create a new task
     */
    createTask(title, description, priority, dueDate) {
        const task = {
            id: this.generateId(),
            title,
            description,
            priority,
            dueDate,
            completed: false,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
        };

        this.tasks.unshift(task);
        this.saveAndUpdate();
        this.showToast('Task created successfully!', 'success');
        this.resetForm();
    }

    /**
     * Update an existing task
     */
    updateTask(title, description, priority, dueDate) {
        const task = this.tasks.find(t => t.id === this.editingTask);
        if (!task) return;

        task.title = title;
        task.description = description;
        task.priority = priority;
        task.dueDate = dueDate;
        task.updatedAt = new Date().toISOString();

        this.saveAndUpdate();
        this.showToast('Task updated successfully!', 'success');
        this.cancelEdit();
    }

    /**
     * Edit a task
     */
    editTask(id) {
        const task = this.tasks.find(t => t.id === id);
        if (!task) return;

        this.editingTask = id;
        document.getElementById('taskId').value = id;
        document.getElementById('title').value = task.title;
        document.getElementById('description').value = task.description;
        document.getElementById('priority').value = task.priority;
        document.getElementById('dueDate').value = task.dueDate;

        // Update UI
        document.getElementById('formTitle').textContent = '✏️ Edit Task';
        document.getElementById('submitText').textContent = 'Update Task';
        document.getElementById('cancelBtn').style.display = 'block';

        // Scroll to form and focus on title
        document.querySelector('.form-section').scrollIntoView({ 
            behavior: 'smooth',
            block: 'start'
        });
        setTimeout(() => {
            document.getElementById('title').focus();
        }, 500);
    }

    /**
     * Cancel edit mode
     */
    cancelEdit() {
        this.editingTask = null;
        this.resetForm();
        document.getElementById('formTitle').textContent = '➕ Add New Task';
        document.getElementById('submitText').textContent = 'Add Task';
        document.getElementById('cancelBtn').style.display = 'none';
    }

    /**
     * Reset form
     */
    resetForm() {
        document.getElementById('taskForm').reset();
        document.getElementById('priority').value = this.settings.defaultPriority;
    }

    /**
     * Delete a task
     */
    deleteTask(id) {
        const task = this.tasks.find(t => t.id === id);
        if (!task) return;

        if (confirm(`Are you sure you want to delete "${task.title}"?`)) {
            this.tasks = this.tasks.filter(t => t.id !== id);
            this.saveAndUpdate();
            this.showToast('Task deleted successfully!', 'success');

            // Cancel edit if deleting the task being edited
            if (this.editingTask === id) {
                this.cancelEdit();
            }
        }
    }

    /**
     * Toggle task completion status
     */
    toggleComplete(id) {
        const task = this.tasks.find(t => t.id === id);
        if (!task) return;

        task.completed = !task.completed;
        task.updatedAt = new Date().toISOString();

        this.saveAndUpdate();
        this.showToast(
            task.completed ? 'Task marked as complete!' : 'Task marked as active!',
            'success'
        );
    }

    /**
     * Clear all tasks
     */
    clearAllTasks() {
        if (this.tasks.length === 0) {
            this.showToast('No tasks to clear', 'warning');
            return;
        }

        if (confirm('Are you sure you want to delete all tasks? This action cannot be undone.')) {
            this.tasks = [];
            this.saveAndUpdate();
            this.showToast('All tasks cleared successfully!', 'success');
            this.cancelEdit();
        }
    }

    /**
     * Get filtered tasks based on current filter and search term
     */
    getFilteredTasks() {
        let filtered = [...this.tasks];

        // Apply status filter
        switch (this.currentFilter) {
            case 'active':
                filtered = filtered.filter(t => !t.completed);
                break;
            case 'completed':
                filtered = filtered.filter(t => t.completed);
                break;
            case 'high':
                filtered = filtered.filter(t => t.priority === 'high');
                break;
            default:
                // 'all' - no additional filtering needed
                break;
        }

        // Apply search filter
        if (this.searchTerm) {
            filtered = filtered.filter(task => 
                task.title.toLowerCase().includes(this.searchTerm) ||
                task.description.toLowerCase().includes(this.searchTerm)
            );
        }

        return filtered;
    }

    /**
     * Update statistics
     */
    updateStats() {
        const total = this.tasks.length;
        const completed = this.tasks.filter(t => t.completed).length;
        const active = total - completed;

        document.getElementById('totalTasks').textContent = total;
        document.getElementById('completedTasks').textContent = completed;
        document.getElementById('activeTasks').textContent = active;
    }

    /**
     * Format date for display
     */
    formatDate(dateString) {
        if (!dateString) return '';
        
        const date = new Date(dateString);
        const today = new Date();
        const tomorrow = new Date(today);
        tomorrow.setDate(tomorrow.getDate() + 1);
        
        // Reset time for comparison
        const dateOnly = new Date(date.getFullYear(), date.getMonth(), date.getDate());
        const todayOnly = new Date(today.getFullYear(), today.getMonth(), today.getDate());
        const tomorrowOnly = new Date(tomorrow.getFullYear(), tomorrow.getMonth(), tomorrow.getDate());
        
        if (dateOnly.getTime() === todayOnly.getTime()) {
            return 'Today';
        } else if (dateOnly.getTime() === tomorrowOnly.getTime()) {
            return 'Tomorrow';
        } else {
            return date.toLocaleDateString('en-US', { 
                month: 'short', 
                day: 'numeric', 
                year: 'numeric' 
            });
        }
    }

    /**
     * Check if task is overdue
     */
    isOverdue(task) {
        if (!task.dueDate || task.completed) return false;
        
        const dueDate = new Date(task.dueDate);
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        
        return dueDate < today;
    }

    /**
     * Render tasks
     */
    renderTasks() {
        const container = document.getElementById('tasksContainer');
        const tasks = this.getFilteredTasks();

        if (tasks.length === 0) {
            container.innerHTML = this.getEmptyStateHTML();
            return;
        }

        container.innerHTML = tasks.map(task => this.getTaskHTML(task)).join('');
    }

    /**
     * Get empty state HTML
     */
    getEmptyStateHTML() {
        const messages = {
            all: 'Start by adding your first task above!',
            active: 'No active tasks. Time to add some goals!',
            completed: 'No completed tasks yet. Get started!',
            high: 'No high priority tasks at the moment.'
        };

        const searchMessage = this.searchTerm ? 
            `No tasks found for "${this.searchTerm}". Try a different search term.` : 
            messages[this.currentFilter];

        return `
            <div class="empty-state">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M9 11l3 3L22 4"></path>
                    <path d="M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11"></path>
                </svg>
                <h3>No tasks found</h3>
                <p>${searchMessage}</p>
            </div>
        `;
    }

    /**
     * Get task HTML
     */
    getTaskHTML(task) {
        const isOverdue = this.isOverdue(task);
        const overdueClass = isOverdue ? 'overdue' : '';
        const overdueIcon = isOverdue ? '⚠️ ' : '';
        
        return `
            <div class="task-card ${task.completed ? 'completed' : ''} ${overdueClass}">
                <div class="task-header">
                    <h3 class="task-title">${this.escapeHtml(task.title)}</h3>
                    <span class="task-priority priority-${task.priority}">${task.priority}</span>
                </div>
                ${task.description ? `<p class="task-description">${this.escapeHtml(task.description)}</p>` : ''}
                <div class="task-meta">
                    <div class="task-date">
                        ${task.dueDate ? `📅 ${overdueIcon}${this.formatDate(task.dueDate)}` : ''}
                    </div>
                    <div class="task-actions">
                        <button class="icon-btn complete-btn" onclick="taskManager.toggleComplete('${task.id}')" 
                                title="${task.completed ? 'Mark as active' : 'Mark as complete'}">
                            ${task.completed ? '↩️' : '✓'}
                        </button>
                        <button class="icon-btn edit-btn" onclick="taskManager.editTask('${task.id}')" title="Edit task">
                            ✏️
                        </button>
                        <button class="icon-btn delete-btn" onclick="taskManager.deleteTask('${task.id}')" title="Delete task">
                            🗑️
                        </button>
                    </div>
                </div>
            </div>
        `;
    }

    /**
     * Handle keyboard shortcuts
     */
    handleKeyboardShortcuts(e) {
        // Ctrl/Cmd + Enter to submit form
        if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
            const form = document.getElementById('taskForm');
            if (document.activeElement && form.contains(document.activeElement)) {
                e.preventDefault();
                this.handleSubmit();
            }
        }

        // Escape to cancel edit
        if (e.key === 'Escape' && this.editingTask) {
            this.cancelEdit();
        }

        // Ctrl/Cmd + F to focus search
        if ((e.ctrlKey || e.metaKey) && e.key === 'f') {
            e.preventDefault();
            document.getElementById('searchInput').focus();
        }
    }

    /**
     * Save tasks and update UI
     */
    saveAndUpdate() {
        this.storage.saveTasks(this.tasks);
        this.updateStats();
        this.renderTasks();
    }

    /**
     * Generate unique ID
     */
    generateId() {
        return Date.now().toString() + Math.random().toString(36).substr(2, 9);
    }

    /**
     * Escape HTML to prevent XSS
     */
    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }

    /**
     * Show toast notification
     */
    showToast(message, type = 'success') {
        // Remove existing toasts
        document.querySelectorAll('.toast').forEach(toast => toast.remove());

        const toast = document.createElement('div');
        toast.className = `toast ${type}`;
        
        const icons = {
            success: '✓',
            error: '✗',
            warning: '⚠️',
            info: 'ℹ️'
        };

        toast.innerHTML = `
            <span style="font-size: 1.2em;">${icons[type] || icons.info}</span>
            <span>${this.escapeHtml(message)}</span>
        `;

        document.body.appendChild(toast);

        // Auto remove after 3 seconds
        setTimeout(() => {
            if (toast.parentNode) {
                toast.style.animation = 'slideUp 0.3s ease-out reverse';
                setTimeout(() => {
                    if (toast.parentNode) {
                        toast.remove();
                    }
                }, 300);
            }
        }, 3000);
    }

    /**
     * Export tasks to JSON file
     */
    exportTasks() {
        const exportData = this.storage.exportTasks(this.tasks);
        if (!exportData) {
            this.showToast('Failed to export tasks', 'error');
            return;
        }

        const blob = new Blob([exportData], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `tasks_export_${new Date().toISOString().split('T')[0]}.json`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);

        this.showToast('Tasks exported successfully!', 'success');
    }

    /**
     * Import tasks from JSON file
     */
    importTasks(file) {
        const reader = new FileReader();
        reader.onload = (e) => {
            const importedTasks = this.storage.importTasks(e.target.result);
            if (!importedTasks) {
                this.showToast('Failed to import tasks. Invalid file format.', 'error');
                return;
            }

            // Merge with existing tasks
            const newTasks = importedTasks.filter(importedTask => 
                !this.tasks.find(existingTask => existingTask.id === importedTask.id)
            );

            this.tasks = [...newTasks, ...this.tasks];
            this.saveAndUpdate();
            this.showToast(`Imported ${newTasks.length} new tasks successfully!`, 'success');
        };
        reader.readAsText(file);
    }
}

// Initialize the application when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.taskManager = new TaskManager();
});

// Add some global utility functions for debugging
window.taskManagerUtils = {
    getTasks: () => window.taskManager.tasks,
    clearStorage: () => window.taskManager.storage.clearAll(),
    getStorageInfo: () => window.taskManager.storage.getStorageInfo()
};