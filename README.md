Here’s the README written in plain text without emojis and styled naturally as a human would write it:

---

# Task Manager - A Simple, Yet Powerful To-Do App

This is a sleek and easy-to-use task manager built using plain HTML, CSS, and JavaScript. It’s designed to help you organize your day, stay on top of your tasks, and keep everything running smoothly without any complicated setup or extra tools.

## Features

### Basic Features

* Add tasks with titles, descriptions, priority, and due dates.
* View all tasks in a clean and organized interface.
* Edit tasks easily whenever needed.
* Delete tasks when they are done or no longer required.
* Mark tasks as completed.

### Additional Features

* Real-time search to quickly find tasks by keywords.
* Filter tasks by status — active, completed, or high priority.
* Dashboard showing task counts and progress.
* Tasks are automatically saved in your browser’s localStorage.
* Responsive design that works on both desktop and mobile devices.
* Dark mode for an eye-friendly interface.
* Notifications when tasks are added, edited, or deleted.
* Keyboard shortcuts for faster task management.

### Priority Levels

* High Priority: Urgent tasks needing immediate attention.
* Medium Priority: Normal tasks with standard importance.
* Low Priority: Tasks that can be handled later.

## Getting Started

### Installation

1. Download or clone this repository.
2. Open `index.html` in your web browser.
3. Start managing your tasks immediately.

No installation, build process, or dependencies are required.

### File Structure

```
task-manager/
├── index.html          # Main HTML file
├── css/
│   └── styles.css      # Complete styling and animations
├── js/
│   ├── app.js          # Main application logic
│   └── storage.js      # LocalStorage management
└── README.md           # This documentation
```

## How to Use

### Adding Tasks

1. Enter the task title (this is required).
2. Add an optional description.
3. Select the priority level (low, medium, or high).
4. Set a due date if needed.
5. Click “Add Task” or press `Ctrl+Enter`.

### Managing Tasks

* Click the edit icon to update a task.
* Click the checkbox to mark a task as complete.
* Click the delete icon to remove a task.
* Use filter buttons to view specific tasks.
* Use the search box to quickly find tasks.

### Keyboard Shortcuts

* `Ctrl/Cmd + Enter`: Add the current task.
* `Ctrl/Cmd + F`: Focus on the search input.
* `Escape`: Cancel edit mode.

## Technical Details

### Technologies Used

* HTML5 for semantic structure.
* CSS3 for styling, animations, and responsive layouts.
* JavaScript ES6+ for interactive features.
* LocalStorage API for saving tasks locally in the browser.

### Browser Compatibility

* Chrome 60 and newer
* Firefox 60 and newer
* Safari 12 and newer
* Edge 79 and newer

### Performance Features

* Optimized DOM manipulation.
* Fast filtering and searching algorithms.
* Minimal memory usage.
* Smooth animations and rendering.

## Customization

You can easily change the theme by modifying CSS variables in `styles.css`. Here’s how the color scheme is set up:

```css
:root {
    --bg-primary: #0a0e27;
    --bg-secondary: #1a1f3a;
    --bg-card: #242b48;
    --text-primary: #ffffff;
    --text-secondary: #94a3b8;
    --accent: #6366f1;
    --success: #10b981;
    --warning: #f59e0b;
    --danger: #ef4444;
}
```

The modular architecture also makes it easy to extend or add new features without disrupting existing functionality.

## Mobile Experience

The application is fully responsive and optimized for small screens. Touch-friendly buttons and layouts ensure smooth interactions. Swipe gestures and Progressive Web App support are planned for future updates.

## Data Privacy

* All data is stored locally in your browser.
* No information is sent to external servers.
* You have complete control over your tasks and data.
* Data persists between browser sessions.

## Troubleshooting

### Common Issues

**Tasks not saving:**

* Ensure that your browser supports LocalStorage.
* Avoid using private or incognito mode.
* Clear the cache and reload the page.

**Search not working:**

* Make sure JavaScript is enabled.
* Refresh the page if necessary.
* Check the browser console for errors.

**Mobile layout issues:**

* Use a modern browser.
* Try using landscape orientation.
* Clear your cache and try again.

## Future Enhancements

The following features are planned for future releases:

* Cloud synchronization across devices.
* Organizing tasks into categories.
* Subtasks for breaking tasks down.
* Due date reminders.
* Team collaboration options.
* Time tracking features.
* Export and import of task data.
* Progressive Web App support for offline use.

## Contributing

Contributions are welcome! Here’s how you can help:

1. Report bugs by opening an issue.
2. Suggest new features.
3. Submit pull requests with improvements.
4. Share feedback on usability.

## License

This project is licensed under the MIT License:

```
MIT License

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT.
```

## About the Author

This project was created with care by **karan4533** to help people stay organized and focused.

* GitHub: [@karan4533](https://github.com/karan4533)

---


