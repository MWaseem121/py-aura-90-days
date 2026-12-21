# PyMaster — 60-Day Python Mastery Platform

![PyMaster preview](assets/preview.png)

**Learn. Code. Create.**

PyMaster is an interactive, responsive 60-Day Python Learning & Mastery Web Application featuring a built-in browser-based Python IDE powered by **Pyodide (WebAssembly)**. Designed around the philosophy *"No student should finish a lesson without writing code,"* it guides learners from zero knowledge to building real-world Python projects in 60 structured days.

## Key Features
- **Complete 60-Day Curriculum Roadmap:** Structured into 6 progressive phases (Foundations, Logic & Control Flow, Data Structures, Intermediate Python, OOP & APIs, and Capstone Projects).
- **Built-in Interactive Python IDE:** Execute real Python 3 code directly in the browser without any server setup, complete with line numbers, output console, hints, and automated exercise validation.
- **Structured Daily Learning Workflow:** Every day includes:
  - *Today's Lesson* with clear explanations & syntax examples
  - *Line-by-Line Code Breakdown*
  - *Multi-Level Practice Arena* (Easy, Medium, Hard challenges)
  - *Daily Goals & Interactive Knowledge Quiz*
- **Progress & Gamification Engine:** Automatic browser `localStorage` persistence tracking completed days, exercises solved, XP points, daily streaks, and unlocked badges.
- **Dual Theme Support:** Switch seamlessly between **Midnight Navy (Dark Mode)** and **Crisp Slate (Light Mode)**.
- **Certificate of Completion:** Generate and print a personalized certificate upon completing the roadmap.

## Project Structure
```text
pymaster-60-days/
├── index.html          # Main SPA entry point & dashboard views
├── css/
│   └── styles.css      # Custom Midnight Navy / Electric Purple / Cyan design system
├── js/
│   ├── curriculum.js   # Complete 60-day syllabus + rich interactive lessons, exercises & quizzes
│   └── app.js          # Pyodide Python runner, exercise validator, progress & UI state engine
└── README.md           # Project documentation
```

## Quick Start (GitHub Pages / Local)
1. Upload all files to a GitHub repository.
2. Enable **GitHub Pages** in `Settings > Pages` (deploy from `main` branch, root `/`).
3. Or open `index.html` directly in any modern browser (internet connection required on first load to fetch Pyodide WebAssembly runtime).

## Built by
[Waseem Mukhtar](https://www.linkedin.com/in/waseem-mukhtar-f400/) — SEO Executive building fast, SEO-ready websites with Python and web technologies.
