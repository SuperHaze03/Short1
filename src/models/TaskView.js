// TaskView.js
class TaskView {
    constructor(taskController, userController) {
        this.taskController = taskController;
        this.userController = userController;
    }

    // Method untuk refresh tampilan tasks
    refresh() {
        console.log('🔄 TaskView refreshed');
        // nanti bisa ditambahkan render tasks di UI
    }

    // Method untuk menampilkan pesan ke user
    showMessage(message, type = 'info') {
        // sederhana, bisa diganti dengan UI notification
        console.log(`${type.toUpperCase()}: ${message}`);
    }
}

// Export ke global (non-module)
if (typeof window !== 'undefined') {
    window.TaskView = TaskView;
}
