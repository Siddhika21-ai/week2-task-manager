# Interactive Task Manager (Week 2 Internship Project)

A professional, featured-packed Task Manager application built using **Vanilla JavaScript**, **CSS3**, and **HTML5**. This project demonstrates a modular architecture, modern Glassmorphism UI, and persistent local storage state management without any external frameworks.

## 🚀 Live Demo & Features

### Core Functionality
- **CRUD Operations**: Add, Read, Update (Toggle), Delete tasks.
- **Task Filtering**: View All, Active, or Completed tasks.
- **Search**: Real-time task searching.
- **Persistence**: All data saved to `localStorage` (tasks and theme).
- **Statistics**: Real-time counter for total, completed, and active tasks.

### Advanced Features
- **Drag & Drop**: Reorder tasks intuitively using HTML5 DnD API.
- **Dark/Light Mode**: Toggle between themes with persistent preference.
- **Glassmorphism UI**: Modern, aesthetic translucent design with background animations.
- **Responsive Design**: Mobile-first architecture ensuring usability on all devices.
- **Priority Levels**: Color-coded priorities (Low, Medium, High).
- **Due Dates**: Track task deadlines with overdue indicators.

## 🛠️ Technical Architecture

The project follows a modular ES6 architecture to separate concerns:

```
week2-task-manager/
│── index.html          # Semantic HTML5 structure
│── css/
│   ├── style.css       # Main styles, layout, glassmorphism
│   └── theme.css       # CSS Variables for theming (Dark/Light)
│── js/
│   ├── app.js          # Controller; initializes app and handles events
│   ├── storage.js      # Model; handles localStorage abstraction
│   ├── ui.js           # View; DOM manipulation and rendering
│   └── utils.js        # Helper functions (UUID, Date formatting)
```

### Key Technical Concepts Used
- **ES6 Modules**: `import`/`export` for clean code organization.
- **Classes**: Object-oriented approach for `Storage`, `UI`, and `App`.
- **LocalStorage API**: Persisting user data across sessions.
- **Event Delegation**: Efficient event handling for dynamic lists.
- **CSS Custom Properties**: Dynamic theming engine.
- **HTML5 Drag and Drop API**: Native reordering capability.
- **XSS Protection**: Basic input sanitization.

## 💻 How to Run Locally

1. **Clone the repository** (or download the folder):
   ```bash
   git clone <repository-url>
   ```
2. **Navigate to the project directory**:
   ```bash
   cd week2-task-manager
   ```
3. **Open `index.html`**:
   - You can simply double-click `index.html` to open it in your browser.
   - For the best experience (and to avoid CORS issues with modules in some browsers), use a local server like `Live Server` in VS Code or Python:
     ```bash
     # Python 3
     python -m http.server
     # Then open http://localhost:8000
     ```

## 📸 Screenshots

*(Add screenshots here for your portfolio)*

## 📝 Internship Submission Details

- **Project**: Interactive Task Manager
- **Week**: 2
- **Tech Stack**: HTML5, CSS3, Vanilla JavaScript
- **Focus**: DOM Manipulation, LocalStorage, Event Handling, Modular JS

---
*Built with ❤️ by Siddhika Agarwal*
