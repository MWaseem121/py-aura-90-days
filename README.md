# Py-Aura — 60-Day Python Course for Students

![Py-Aura preview](assets/preview.png)

**Watch. Solve. Build with Python.**

Py-Aura (formerly PyMaster) is a free, interactive 60-day Python learning app built for Urdu-speaking students. Every day follows the same honest loop: **watch the video segment → understand the example → solve the problem yourself → check your output → pass the quiz**. No lesson is complete without writing real code.

**Live app:** https://mwaseem121.github.io/py-aura-60-days/

## What is inside

- **60 real lessons** in 6 phases: Foundations → Logic & Loops → Data Structures → Functions, Files & Errors → OOP, JSON & APIs → Projects & Capstone. Every day has its own written lesson — no placeholder content.
- **Video every day:** the relevant segment of the CodePulse Urdu Python course, embedded from the official YouTube upload with credit, plus the freeCodeCamp.org English full course as an alternative. Videos load only when tapped, to save students' data.
- **Urdu + English:** every lesson summary is available in both languages.
- **180 checked problems** (Easy / Medium / Hard per day) with hints, solutions, and exact output checking. Revealing a solution halves that problem's XP.
- **In-browser Python IDE** powered by Pyodide (WebAssembly): real Python 3, line numbers, Tab support, `input()` support via an Input box, friendly error explanations in Roman Urdu, copy and download `.py`.
- **Drafts auto-saved** per problem, so a refresh never loses student work.
- **Progress engine:** XP, learning streak, 14 badges, phase progress, search/filter roadmap, and export/import backup of progress.
- **Honest completion:** a day unlocks as complete only after its 3 problems and quiz are done. The printable **certificate of completion** unlocks only after all 60 days (it records completion on this platform; it is not an accredited qualification).
- **Playground** with mini-project starters: calculator, grade checker, expense tracker, quiz game, contact book.
- Dark/light themes, mobile-friendly layout, keyboard focus states. Progress stays in the student's browser (`localStorage`) — no account, no tracking, no fees. Progress from the earlier PyMaster version is migrated automatically.

## Project structure

```text
pymaster-60-days/
├── index.html              # App shell: dashboard, roadmap, lesson, playground, progress, certificate
├── assets/
│   ├── py-aura-logo.svg    # Py-Aura logo
│   └── preview.png         # Social preview image
├── css/
│   └── styles.css          # Design system (navy, cyan, emerald, amber) + Urdu font + print styles
├── js/
│   ├── curriculum.js       # All 60 lessons: summaries, video starts, examples, 180 problems, quizzes
│   └── app.js              # Pyodide runner, validation, drafts, streak/XP/badges, certificate
└── README.md
```

## Run it

- **GitHub Pages:** deploy from the `main` branch, root folder.
- **Locally:** open `index.html` in a modern browser (internet needed on first load for the Pyodide runtime and videos).

## Credits

- Lessons, problems and app: **Waseem Mukhtar** — SEO Executive, Python & web developer and teacher, building in public with AI assistance.
- Urdu video course: **CodePulse** on YouTube (embedded, all rights with the creator).
- English video course: **freeCodeCamp.org** on YouTube (embedded, all rights with the creator).

[GitHub](https://github.com/MWaseem121) • [LinkedIn](https://www.linkedin.com/in/waseem-mukhtar-f400/)
