let pyodideInstance = null;
let pyodideReady = false;

const STORAGE_KEY = "pymaster_60_progress_v1";

let userState = {
  theme: "dark",
  studentName: "Python Learner",
  currentDay: 1,
  completedDays: [],
  solvedExercises: [],
  passedQuizzes: [],
  xp: 0
};

function loadState() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      userState = { ...userState, ...JSON.parse(saved) };
    }
  } catch (e) {
    console.warn("Could not load state:", e);
  }
  applyTheme(userState.theme);
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(userState));
  updateHeaderStats();
}

function applyTheme(theme) {
  userState.theme = theme;
  document.documentElement.setAttribute("data-theme", theme);
  const btn = document.getElementById("themeToggleBtn");
  if (btn) {
    btn.textContent = theme === "dark" ? "Light Mode" : "Dark Mode";
  }
}

function toggleTheme() {
  const next = userState.theme === "dark" ? "light" : "dark";
  applyTheme(next);
  saveState();
}

async function initPyodideRuntime() {
  const statusEls = document.querySelectorAll(".py-status");
  try {
    pyodideInstance = await loadPyodide();
    pyodideReady = true;
    statusEls.forEach(el => {
      el.textContent = "Python 3.11 Ready (WASM)";
      el.classList.add("ready");
    });
  } catch (err) {
    statusEls.forEach(el => {
      el.textContent = "Python Runtime Offline";
    });
    console.error("Pyodide load error:", err);
  }
}

async function runPythonCode(code) {
  if (!pyodideReady || !pyodideInstance) {
    return { output: "", error: "Python runtime is still initializing. Please wait a few seconds and try again." };
  }
  try {
    pyodideInstance.runPython(`
import sys, io
sys.stdout = io.StringIO()
sys.stderr = io.StringIO()
`);
    await pyodideInstance.runPythonAsync(code);
    const stdout = pyodideInstance.runPython("sys.stdout.getvalue()");
    const stderr = pyodideInstance.runPython("sys.stderr.getvalue()");
    if (stderr) {
      return { output: stdout, error: stderr };
    }
    return { output: stdout.replace(/\n$/, ""), error: null };
  } catch (err) {
    return { output: "", error: err.message };
  }
}

// Navigation
function switchView(viewId) {
  document.querySelectorAll(".view-section").forEach(sec => sec.classList.remove("active"));
  document.querySelectorAll(".nav-btn").forEach(btn => btn.classList.remove("active"));

  const target = document.getElementById(viewId);
  if (target) target.classList.add("active");

  const activeNav = document.querySelector(`.nav-btn[data-view="${viewId}"]`);
  if (activeNav) activeNav.classList.add("active");

  if (viewId === "view-dashboard") renderDashboard();
  if (viewId === "view-roadmap") renderRoadmap();
  if (viewId === "view-lesson") renderLessonWorkspace(userState.currentDay);
  if (viewId === "view-analytics") renderAnalytics();
  if (viewId === "view-certificate") renderCertificate();
}

function updateHeaderStats() {
  const xpEl = document.getElementById("headerXp");
  if (xpEl) xpEl.textContent = `${userState.xp} XP`;
}

// Dashboard
function renderDashboard() {
  const completedCount = userState.completedDays.length;
  const exercisesCount = userState.solvedExercises.length;
  const pct = Math.round((completedCount / 60) * 100);

  document.getElementById("statDaysCompleted").textContent = `${completedCount} / 60`;
  document.getElementById("statCourseProgress").textContent = `${pct}%`;
  document.getElementById("statExercisesPassed").textContent = exercisesCount;
  document.getElementById("statTotalXp").textContent = userState.xp;

  const continueBtn = document.getElementById("heroContinueBtn");
  continueBtn.textContent = `Continue Day ${String(userState.currentDay).padStart(2, "0")} Lesson`;
  continueBtn.onclick = () => openDay(userState.currentDay);

  const milestonesContainer = document.getElementById("dashboardMilestones");
  milestonesContainer.innerHTML = PHASES.map(phase => {
    const start = (phase.id - 1) * 10 + 1;
    const end = phase.id * 10;
    let doneInPhase = 0;
    for (let d = start; d <= end; d++) {
      if (userState.completedDays.includes(d)) doneInPhase++;
    }
    const phasePct = doneInPhase * 10;
    return `
      <div style="margin-bottom: 1rem;">
        <div style="display:flex; justify-content:space-between; font-size:0.88rem; font-weight:600;">
          <span>${phase.title} (${phase.range})</span>
          <span style="color:var(--accent-cyan);">${phasePct}%</span>
        </div>
        <div class="progress-track">
          <div class="progress-fill" style="width: ${phasePct}%;"></div>
        </div>
      </div>
    `;
  }).join("");
}

// 60-Day Roadmap
function renderRoadmap() {
  const container = document.getElementById("roadmapContainer");
  container.innerHTML = PHASES.map(phase => {
    const start = (phase.id - 1) * 10 + 1;
    const end = phase.id * 10;
    let cardsHtml = "";
    for (let d = start; d <= end; d++) {
      const isDone = userState.completedDays.includes(d);
      const title = SYLLABUS_TITLES[d - 1];
      cardsHtml += `
        <div class="day-card ${isDone ? "completed" : ""}" onclick="openDay(${d})">
          <div>
            <div class="day-card-top">
              <span class="day-num">DAY ${String(d).padStart(2, "0")}</span>
              <span class="status-dot ${isDone ? "status-done" : "status-pending"}">
                ${isDone ? "Completed" : "Start"}
              </span>
            </div>
            <div class="day-title">${title}</div>
          </div>
          <div class="day-meta">3 Practice Levels • Quiz • IDE</div>
        </div>
      `;
    }
    return `
      <div class="phase-block">
        <div class="phase-header">
          <div>
            <h3>${phase.title}</h3>
            <p style="font-size:0.85rem; color:var(--text-secondary);">${phase.desc}</p>
          </div>
          <span class="day-num">${phase.range}</span>
        </div>
        <div class="days-grid">${cardsHtml}</div>
      </div>
    `;
  }).join("");
}

// Daily Lesson & Practice Workspace
let activeExerciseIndex = 0;

function openDay(dayNum) {
  userState.currentDay = dayNum;
  activeExerciseIndex = 0;
  saveState();
  switchView("view-lesson");
}

function renderLessonWorkspace(dayNum) {
  const lesson = getLessonForDay(dayNum);
  const isDayDone = userState.completedDays.includes(dayNum);

  document.getElementById("lessonHeaderTitle").textContent = `Day ${String(dayNum).padStart(2, "0")} — ${lesson.title}`;
  document.getElementById("lessonPhaseBadge").textContent = lesson.phase.title;
  document.getElementById("lessonSummary").textContent = lesson.summary;
  document.getElementById("lessonExampleCode").textContent = lesson.exampleCode;

  document.getElementById("lessonBreakdown").innerHTML = lesson.breakdown.map(item => `
    <li><code>${escapeHtml(item.code)}</code> — ${item.desc}</li>
  `).join("");

  document.getElementById("lessonGoals").innerHTML = lesson.goals.map(g => `
    <div class="goal-item">
      <input type="checkbox" ${isDayDone ? "checked" : ""} />
      <span>${g}</span>
    </div>
  `).join("");

  // Exercise Tabs
  const tabsEl = document.getElementById("exerciseTabs");
  tabsEl.innerHTML = lesson.exercises.map((ex, idx) => {
    const solved = userState.solvedExercises.includes(ex.id);
    return `
      <button class="ex-tab ${idx === activeExerciseIndex ? "active" : ""} ${solved ? "solved" : ""}"
        onclick="selectExercise(${idx})">
        ${ex.level} ${solved ? "✓" : ""}
      </button>
    `;
  }).join("");

  loadExerciseIntoEditor(lesson.exercises[activeExerciseIndex]);

  // Quiz
  const quizPassed = userState.passedQuizzes.includes(dayNum);
  document.getElementById("quizQuestion").textContent = lesson.quiz.question;
  document.getElementById("quizFeedback").textContent = quizPassed ? "Quiz passed! (+25 XP earned)" : "";
  document.getElementById("quizOptions").innerHTML = lesson.quiz.options.map((opt, idx) => `
    <button class="quiz-option" onclick="submitQuizAnswer(${dayNum}, ${idx}, ${lesson.quiz.answerIndex}, this)">
      ${opt}
    </button>
  `).join("");

  // Complete Day Button
  const completeBtn = document.getElementById("markDayCompleteBtn");
  completeBtn.textContent = isDayDone ? "Day Completed ✓" : "Mark Day as Complete (+50 XP)";
  completeBtn.onclick = () => completeDay(dayNum);

  // Prev / Next Day buttons
  document.getElementById("prevDayBtn").disabled = dayNum <= 1;
  document.getElementById("prevDayBtn").onclick = () => openDay(dayNum - 1);
  document.getElementById("nextDayBtn").disabled = dayNum >= 60;
  document.getElementById("nextDayBtn").onclick = () => openDay(dayNum + 1);
}

function selectExercise(idx) {
  activeExerciseIndex = idx;
  renderLessonWorkspace(userState.currentDay);
}

function loadExerciseIntoEditor(ex) {
  document.getElementById("exTitle").textContent = ex.title;
  const badge = document.getElementById("exDifficulty");
  badge.textContent = ex.level;
  badge.className = `diff-badge diff-${ex.level}`;
  document.getElementById("exPrompt").textContent = ex.prompt;

  const editor = document.getElementById("lessonCodeInput");
  editor.value = ex.starter;
  updateLineNumbers("lessonCodeInput", "lessonLineNumbers");

  document.getElementById("lessonConsoleOutput").textContent = "Click 'Run & Validate' to execute your Python code.";
  document.getElementById("lessonConsoleOutput").classList.remove("console-error");
  const banner = document.getElementById("validationBanner");
  banner.style.display = "none";

  document.getElementById("runLessonCodeBtn").onclick = async () => {
    const code = editor.value;
    const outEl = document.getElementById("lessonConsoleOutput");
    outEl.textContent = "Running Python...";
    outEl.classList.remove("console-error");

    const res = await runPythonCode(code);
    if (res.error) {
      outEl.textContent = res.error;
      outEl.classList.add("console-error");
      banner.className = "validation-banner fail";
      banner.textContent = "Syntax or Runtime Error. Check the traceback above and try again.";
      banner.style.display = "block";
      return;
    }

    outEl.textContent = res.output || "(No output printed)";
    const normalizedActual = res.output.trim();
    const normalizedExpected = ex.expectedOutput.trim();

    if (normalizedActual === normalizedExpected) {
      banner.className = "validation-banner pass";
      banner.textContent = "Success! Output matches expected result. Exercise passed (+20 XP)!";
      banner.style.display = "block";
      if (!userState.solvedExercises.includes(ex.id)) {
        userState.solvedExercises.push(ex.id);
        userState.xp += 20;
        saveState();
        renderLessonWorkspace(userState.currentDay);
      }
    } else {
      banner.className = "validation-banner fail";
      banner.textContent = `Expected output:\n${normalizedExpected}\n\nYour output:\n${normalizedActual}`;
      banner.style.display = "block";
    }
  };

  document.getElementById("hintLessonBtn").onclick = () => {
    alert("Hint: " + ex.hint);
  };

  document.getElementById("solutionLessonBtn").onclick = () => {
    editor.value = ex.solution;
    updateLineNumbers("lessonCodeInput", "lessonLineNumbers");
  };

  document.getElementById("resetLessonBtn").onclick = () => {
    editor.value = ex.starter;
    updateLineNumbers("lessonCodeInput", "lessonLineNumbers");
  };
}

function submitQuizAnswer(dayNum, selectedIdx, correctIdx, btnEl) {
  const feedbackEl = document.getElementById("quizFeedback");
  document.querySelectorAll(".quiz-option").forEach(b => b.classList.remove("correct", "wrong"));

  if (selectedIdx === correctIdx) {
    btnEl.classList.add("correct");
    feedbackEl.style.color = "var(--accent-emerald)";
    feedbackEl.textContent = "Correct! Knowledge test passed (+25 XP).";
    if (!userState.passedQuizzes.includes(dayNum)) {
      userState.passedQuizzes.push(dayNum);
      userState.xp += 25;
      saveState();
    }
  } else {
    btnEl.classList.add("wrong");
    feedbackEl.style.color = "var(--accent-rose)";
    feedbackEl.textContent = "Not quite right. Review the lesson summary and try again.";
  }
}

function completeDay(dayNum) {
  if (!userState.completedDays.includes(dayNum)) {
    userState.completedDays.push(dayNum);
    userState.xp += 50;
    if (dayNum < 60) userState.currentDay = dayNum + 1;
    saveState();
    renderLessonWorkspace(dayNum);
  }
}

// Standalone Playground
function setupPlayground() {
  const editor = document.getElementById("playgroundCodeInput");
  updateLineNumbers("playgroundCodeInput", "playgroundLineNumbers");

  document.getElementById("runPlaygroundBtn").onclick = async () => {
    const outEl = document.getElementById("playgroundConsoleOutput");
    outEl.textContent = "Executing...";
    outEl.classList.remove("console-error");
    const res = await runPythonCode(editor.value);
    if (res.error) {
      outEl.textContent = res.error;
      outEl.classList.add("console-error");
    } else {
      outEl.textContent = res.output || "(Program finished with no output)";
    }
  };

  document.getElementById("clearPlaygroundBtn").onclick = () => {
    editor.value = "";
    updateLineNumbers("playgroundCodeInput", "playgroundLineNumbers");
    document.getElementById("playgroundConsoleOutput").textContent = "";
  };
}

// Analytics & Certificate
function renderAnalytics() {
  document.getElementById("analyticsDays").textContent = `${userState.completedDays.length} / 60`;
  document.getElementById("analyticsExercises").textContent = userState.solvedExercises.length;
  document.getElementById("analyticsQuizzes").textContent = userState.passedQuizzes.length;
  document.getElementById("analyticsXp").textContent = userState.xp;

  const badges = [
    { name: "First Step", desc: "Complete Day 01", unlocked: userState.completedDays.includes(1) },
    { name: "Code Runner", desc: "Solve 5 Coding Exercises", unlocked: userState.solvedExercises.length >= 5 },
    { name: "Foundation Master", desc: "Complete Days 1–10", unlocked: [1,2,3,4,5,6,7,8,9,10].every(d => userState.completedDays.includes(d)) },
    { name: "PyMaster Graduate", desc: "Complete All 60 Days", unlocked: userState.completedDays.length === 60 }
  ];

  document.getElementById("badgesGrid").innerHTML = badges.map(b => `
    <div class="stat-card" style="opacity: ${b.unlocked ? 1 : 0.45}; border-color: ${b.unlocked ? "var(--accent-emerald)" : "var(--border-color)"};">
      <div style="font-weight:800; color:var(--accent-cyan); margin-bottom:0.25rem;">${b.unlocked ? "★ " : "🔒 "}${b.name}</div>
      <div style="font-size:0.82rem; color:var(--text-secondary);">${b.desc}</div>
    </div>
  `).join("");
}

function renderCertificate() {
  const nameInput = document.getElementById("certNameInput");
  if (nameInput) {
    nameInput.value = userState.studentName;
    nameInput.oninput = (e) => {
      userState.studentName = e.target.value || "Python Learner";
      document.getElementById("certDisplayName").textContent = userState.studentName;
      saveState();
    };
  }
  document.getElementById("certDisplayName").textContent = userState.studentName;
  document.getElementById("certStatsSummary").textContent =
    `Completed ${userState.completedDays.length}/60 Days • ${userState.solvedExercises.length} Coding Exercises Solved • ${userState.xp} XP`;
}

function resetAllProgress() {
  if (confirm("Are you sure you want to reset all saved progress and XP?")) {
    localStorage.removeItem(STORAGE_KEY);
    location.reload();
  }
}

// Editor Helpers
function updateLineNumbers(textareaId, lineNumId) {
  const ta = document.getElementById(textareaId);
  const ln = document.getElementById(lineNumId);
  if (!ta || !ln) return;
  const lines = ta.value.split("\n").length;
  ln.innerHTML = Array.from({ length: Math.max(lines, 10) }, (_, i) => i + 1).join("<br>");
}

function enableTabKey(textareaId, lineNumId) {
  const ta = document.getElementById(textareaId);
  if (!ta) return;
  ta.addEventListener("input", () => updateLineNumbers(textareaId, lineNumId));
  ta.addEventListener("keydown", function(e) {
    if (e.key === "Tab") {
      e.preventDefault();
      const start = this.selectionStart;
      const end = this.selectionEnd;
      this.value = this.value.substring(0, start) + "    " + this.value.substring(end);
      this.selectionStart = this.selectionEnd = start + 4;
      updateLineNumbers(textareaId, lineNumId);
    }
  });
}

function escapeHtml(str) {
  return str.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

document.addEventListener("DOMContentLoaded", () => {
  loadState();
  updateHeaderStats();
  enableTabKey("lessonCodeInput", "lessonLineNumbers");
  enableTabKey("playgroundCodeInput", "playgroundLineNumbers");
  setupPlayground();
  renderDashboard();
  initPyodideRuntime();
});
