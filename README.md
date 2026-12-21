# Py-Aura — 90-Day Python Course for Students

![Py-Aura preview](assets/preview.png)

**Watch. Solve. Build with Python.**

Three levels in one app: **Py-Aura for Beginners** (Days 1–30, video-first), **Py-Aura for Intermediate Learners** (Days 31–60, problem-first) and **Py-Aura for Advanced Learners** (Days 61–90, project-first). One app keeps progress, graphs and the certificate together instead of splitting students across three separate apps.

Py-Aura (formerly PyMaster) is a free, interactive 90-day Python learning app built for Urdu-speaking students. Every day follows the same honest loop: **watch the video segment → understand the example → solve the problem yourself → check your output → pass the quiz**. No lesson is complete without writing real code.

**Live app:** https://mwaseem121.github.io/py-aura-60-days/

## What is inside

- **90 real lessons** in 9 phases across three 30-day levels: Beginners (foundations, logic, data) → Intermediate (functions, files, OOP, JSON/APIs, projects) → Advanced (decorators, generators, SQLite, security, automation, AI-assisted apps, deployment). Bridge previews at the end of Beginner and Intermediate ease the move to the next level. Every day has its own written lesson — no placeholder content.
- **Video every day:** the relevant segment of the CodePulse Urdu Python course, embedded from the official YouTube upload with credit, plus the freeCodeCamp.org English full course as an alternative. Videos load only when tapped, to save students' data.
- **Urdu + English:** every lesson summary is available in both languages.
- **1080 checked problems** — 12 every day in 3 parts (Easy ×4, Medium ×4, Hard ×4) with hints, solutions, and exact output checking. Revealing a solution halves that problem's XP.
- **Lesson poll every day:** vote first, then see the best answer with an explanation.
- **Mini project every 5 days:** 18 checked projects combining the previous lessons.
- **Sequential unlocking:** the next lesson stays locked until the current day is completed (at least 9/12 problems with at least 2 in each part, quiz, poll, and the mini project on project days).
- **Performance graphs:** progress by level and phase, problems by part, and last-14-days activity.
- **Modern app pattern:** installable PWA with offline app shell, student registration, bridge previews between levels, share buttons (WhatsApp/LinkedIn), performance graphs, badges, streaks and progress export/import.
- **Daily reminder:** set a fixed time; open a ready WhatsApp reminder message, download a daily calendar reminder, or enable a browser notification while the app is open. (A static website cannot auto-send WhatsApp in the background; that needs WhatsApp Business API or a connected Muse WhatsApp chat.)
- **In-browser Python IDE** powered by Pyodide (WebAssembly): real Python 3, line numbers, Tab support, `input()` support via an Input box, friendly error explanations in Roman Urdu, copy and download `.py`.
- **Drafts auto-saved** per problem, so a refresh never loses student work.
- **Progress engine:** XP, learning streak, 14 badges, phase progress, search/filter roadmap, and export/import backup of progress.
- **Honest completion:** a day completes only after 9/12 problems, quiz, poll and any mini project are done, which then unlocks the next day. The printable **certificate of completion** unlocks only after all 90 days (it records completion on this platform; it is not an accredited qualification).
- **Playground** with mini-project starters: calculator, grade checker, expense tracker, quiz game, contact book.
- Dark/light themes, mobile-friendly layout, keyboard focus states. Progress stays in the student's browser (`localStorage`) — no account, no tracking, no fees. Progress from the earlier PyMaster version is migrated automatically.

## Project structure

```text
py-aura-60-days/  (repository name kept so existing links keep working)
├── index.html              # App shell: dashboard, roadmap, lesson, playground, progress, certificate
├── assets/
│   ├── py-aura-logo.svg    # Py-Aura logo
│   └── preview.png         # Social preview image
├── css/
│   └── styles.css          # Design system (navy, cyan, emerald, amber) + Urdu font + print styles
├── js/
│   ├── curriculum.js       # All 90 lessons: summaries, video starts, examples, 1080 problems, polls, mini projects, quizzes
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
