📌 Interactive Task Manager – Week 2 Internship Project
A feature-packed, professional Task Manager application built using Vanilla JavaScript, HTML5, and CSS3.
This project demonstrates modular architecture, dynamic DOM manipulation, persistent state management using localStorage, and a modern Glassmorphism UI — all without any external frameworks.

🔗 Live Demo:
https://siddhika21-ai.github.io/week2-task-manager/

🚀 Features

🧩 Core Functionality
CRUD Operations (Add, Toggle, Delete)
Task Filtering (All / Active / Completed)
Real-time Search
Persistent Storage using localStorage
Live Statistics Counter (Total / Completed / Active)

✨ Advanced Features
Drag & Drop Reordering (HTML5 DnD API)
Dark / Light Mode (Persistent Theme)
Glassmorphism UI Design
Fully Responsive (Mobile-first)
Priority Levels (Low / Medium / High)
Due Dates with Overdue Indicators
Clear Completed Tasks

🛠️ Technical Architecture
This project follows a modular ES6 architecture to ensure separation of concerns:
week2-task-manager/
│── index.html
│── css/
│   ├── style.css
│   └── theme.css
│── js/
│   ├── app.js
│   ├── storage.js
│   ├── ui.js
│   └── utils.js

Architecture Design
app.js → Controller (Application logic & event binding)
storage.js → Model (localStorage abstraction layer)
ui.js → View (DOM manipulation & rendering)
utils.js → Helper utilities (UUID, formatting)

🧠 Technical Concepts Implemented
ES6 Modules (import/export)
Object-Oriented Programming (Classes)
Event Delegation
LocalStorage API
HTML5 Drag & Drop API
CSS Custom Properties (Theming)
Dynamic Rendering & Re-rendering
Basic Input Sanitization (XSS prevention)


💻 How to Run Locally

Clone the repository:
git clone https://github.com/Siddhika21-ai/week2-task-manager.git
cd week2-task-manager

Open using a local server:
Using VS Code Live Server
Right-click index.html → Open with Live Server

OR using Python:
python -m http.server

Then visit:
http://localhost:8000


🧪 Testing
Verified localStorage persistence
Tested filtering & search functionality
Responsive testing via Chrome DevTools
Console verified for error-free execution

👩‍💻 Author
Built with ❤️ by Siddhika Agarwal
