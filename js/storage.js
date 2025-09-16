/**
 * Storage utility class for managing tasks in localStorage
 */
class StorageManager {
    constructor() {
        this.storageKey = 'taskManager_tasks';
        this.settingsKey = 'taskManager_settings';
    }

    /**
     * Load tasks from localStorage
     * @returns {Array} Array of tasks
     */
    loadTasks() {
        try {
            const stored = localStorage.getItem(this.storageKey);
            return stored ? JSON.parse(stored) : [];
        } catch (error) {
            console.error('Error loading tasks from storage:', error);
            return [];
        }
    }

    /**
     * Save tasks to localStorage
     * @param {Array} tasks - Array of tasks to save
     */
    saveTasks(tasks) {
        try {
            localStorage.setItem(this.storageKey, JSON.stringify(tasks));
            return true;
        } catch (error) {
            console.error('Error saving tasks to storage:', error);
            return false;
        }
    }

    /**
     * Load settings from localStorage
     * @returns {Object} Settings object
     */
    loadSettings() {
        try {
            const stored = localStorage.getItem(this.settingsKey);
            return stored ? JSON.parse(stored) : this.getDefaultSettings();
        } catch (error) {
            console.error('Error loading settings from storage:', error);
            return this.getDefaultSettings();
        }
    }

    /**
     * Save settings to localStorage
     * @param {Object} settings - Settings object to save
     */
    saveSettings(settings) {
        try {
            localStorage.setItem(this.settingsKey, JSON.stringify(settings));
            return true;
        } catch (error) {
            console.error('Error saving settings to storage:', error);
            return false;
        }
    }

    /**
     * Get default settings
     * @returns {Object} Default settings
     */
    getDefaultSettings() {
        return {
            theme: 'dark',
            defaultPriority: 'medium',
            showCompletedTasks: true,
            autoDelete: false,
            notifications: true
        };
    }

    /**
     * Clear all data from localStorage
     */
    clearAll() {
        try {
            localStorage.removeItem(this.storageKey);
            localStorage.removeItem(this.settingsKey);
            return true;
        } catch (error) {
            console.error('Error clearing storage:', error);
            return false;
        }
    }

    /**
     * Export tasks as JSON
     * @param {Array} tasks - Tasks to export
     * @returns {string} JSON string of tasks
     */
    exportTasks(tasks) {
        try {
            return JSON.stringify({
                tasks: tasks,
                exportDate: new Date().toISOString(),
                version: '1.0'
            }, null, 2);
        } catch (error) {
            console.error('Error exporting tasks:', error);
            return null;
        }
    }

    /**
     * Import tasks from JSON
     * @param {string} jsonString - JSON string to import
     * @returns {Array|null} Imported tasks or null if error
     */
    importTasks(jsonString) {
        try {
            const data = JSON.parse(jsonString);
            if (data.tasks && Array.isArray(data.tasks)) {
                return data.tasks;
            }
            return null;
        } catch (error) {
            console.error('Error importing tasks:', error);
            return null;
        }
    }

    /**
     * Get storage usage information
     * @returns {Object} Storage usage stats
     */
    getStorageInfo() {
        try {
            const tasks = this.loadTasks();
            const settings = this.loadSettings();
            
            return {
                taskCount: tasks.length,
                storageUsed: JSON.stringify(tasks).length + JSON.stringify(settings).length,
                lastModified: tasks.length > 0 ? Math.max(...tasks.map(t => new Date(t.updatedAt).getTime())) : null
            };
        } catch (error) {
            console.error('Error getting storage info:', error);
            return {
                taskCount: 0,
                storageUsed: 0,
                lastModified: null
            };
        }
    }
}