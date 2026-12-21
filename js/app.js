// Py-Aura app engine — progress, Pyodide runner, video, problems, quiz, certificate.
let pyodideInstance = null;
let pyodideReady = false;

const STORAGE_KEY = "pyaura_60_progress_v2";
const LEGACY_STORAGE_KEY = "pymaster_60_progress_v1"; // progress from the PyMaster version is kept

let userState = {
  theme: "dark",
  studentName: "Python Learner",
  currentDay: 1,
  completedDays: [],
  solvedExercises: [],
  assistedExercises: [],
  passedQuizzes: [],
  watchedVideos: [],
  drafts: {},
  xp: 0,
  streak: 0,
  lastActive: "",
  summaryLang: "en",
  videoLang: "urdu"
};

function loadState() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY) || localStorage.getItem(LEGACY_STORAGE_KEY);
    if (saved) userState = { ...userState, ...JSON.parse(saved) };
  } catch (e) { console.warn("Could not load state:", e); }
  applyTheme(userState.theme || "dark");
}

function saveState() {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(userState)); } catch (e) { console.warn(e); }
  updateHeaderStats();
}

function applyTheme(theme) {
  userState.theme = theme;
  document.documentElement.setAttribute("data-theme", theme);
  const btn = document.getElementById("themeToggleBtn");
  if (btn) btn.textContent = theme === "dark" ? "Light Mode" : "Dark Mode";
}
function toggleTheme() { applyTheme(userState.theme === "dark" ? "light" : "dark"); saveState(); }

function todayKey(offsetDays) {
  const d = new Date();
  d.setDate(d.getDate() + (offsetDays || 0));
  return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
}
function touchStreak() {
  const today = todayKey(0);
  if (userState.lastActive === today) return;
  userState.streak = userState.lastActive === todayKey(-1) ? (userState.streak || 0) + 1 : 1;
  userState.lastActive = today;
}

// ---------- Python runtime ----------
async function initPyodideRuntime() {
  const statusEls = document.querySelectorAll(".py-status");
  try {
    pyodideInstance = await loadPyodide();
    pyodideReady = true;
    statusEls.forEach(el => { el.textContent = "Python ready ✓"; el.classList.add("ready"); });
  } catch (err) {
    statusEls.forEach(el => { el.textContent = "Python runtime could not load — check internet and refresh"; });
    console.error("Pyodide load error:", err);
  }
}

async function runPythonCode(code, inputText) {
  if (!pyodideReady || !pyodideInstance) {
    return { output: "", error: "Python is still loading. Wait a few seconds and try again.\nPython ابھی لوڈ ہو رہا ہے، تھوڑا انتظار کریں۔" };
  }
  const inputLines = (inputText || "").length ? String(inputText).split("\n") : [];
  try {
    pyodideInstance.globals.set("_pyaura_inputs_json", JSON.stringify(inputLines));
    pyodideInstance.runPython(`
import sys, io, builtins, json
_pyaura_inputs = json.loads(_pyaura_inputs_json)
def _pyaura_input(prompt=""):
    if _pyaura_inputs:
        return _pyaura_inputs.pop(0)
    raise EOFError("No input value left. Add values in the Input box, one per line.")
builtins.input = _pyaura_input
sys.stdout = io.StringIO()
sys.stderr = io.StringIO()
`);
    await pyodideInstance.runPythonAsync(code);
    const stdout = pyodideInstance.runPython("sys.stdout.getvalue()");
    const stderr = pyodideInstance.runPython("sys.stderr.getvalue()");
    if (stderr && stderr.trim()) return { output: stdout.replace(/\n$/, ""), error: friendlyError(stderr) };
    return { output: stdout.replace(/\n$/, ""), error: null };
  } catch (err) {
    let partial = "";
    try { partial = pyodideInstance.runPython("sys.stdout.getvalue()").replace(/\n$/, ""); } catch (e) {}
    return { output: partial, error: friendlyError(err.message || String(err)) };
  }
}

function friendlyError(raw) {
  const lines = String(raw).trim().split("\n").filter(l => l.trim());
  const last = lines.length ? lines[lines.length - 1].trim() : "Unknown error";
  const tips = [
    ["SyntaxError", "Syntax ghalti: brackets, quotes aur colon (:) check karen."],
    ["IndentationError", "Indentation ghalti: if/for/def ke andar wali lines se pehle 4 spaces den."],
    ["NameError", "Name ghalti: variable ka naam spelling samet check karen, pehle define karen."],
    ["TypeError", "Type ghalti: text aur number ko seedha jama nahi kar sakte — int() ya str() use karen."],
    ["ValueError", "Value ghalti: int() ko number wala text chahiye."],
    ["ZeroDivisionError", "Zero se taqseem mumkin nahi."],
    ["EOFError", "Input khatam ho gaya: Input box mein har input() ke liye ek line likhen."],
    ["KeyError", "Dictionary mein ye key mojood nahi — .get() use karen."],
    ["IndexError", "Index had se bahar hai: pehli cheez ka index 0 hota hai."]
  ];
  for (const [name, tip] of tips) if (last.includes(name)) return last + "\n\n💡 " + tip;
  return last;
}

// ---------- Navigation ----------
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
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function updateHeaderStats() {
  const xpEl = document.getElementById("headerXp");
  if (xpEl) xpEl.textContent = `${userState.xp} XP`;
  const streakEl = document.getElementById("headerStreak");
  if (streakEl) streakEl.textContent = `${userState.streak || 0} day streak`;
}

function nextIncompleteDay() {
  for (let d = 1; d <= 60; d++) if (!userState.completedDays.includes(d)) return d;
  return 60;
}

// ---------- Dashboard ----------
function renderDashboard() {
  const completedCount = userState.completedDays.length;
  document.getElementById("statDaysCompleted").textContent = `${completedCount} / 60`;
  document.getElementById("statCourseProgress").textContent = `${Math.round(completedCount / 60 * 100)}%`;
  document.getElementById("statExercisesPassed").textContent = `${userState.solvedExercises.length} / 180`;
  document.getElementById("statTotalXp").textContent = userState.xp;
  const nextDay = nextIncompleteDay();
  const continueBtn = document.getElementById("heroContinueBtn");
  continueBtn.textContent = completedCount === 60 ? "Course complete — view certificate 🎓" : `Continue Day ${String(nextDay).padStart(2, "0")}: ${SYLLABUS_TITLES[nextDay - 1]}`;
  continueBtn.onclick = () => completedCount === 60 ? switchView("view-certificate") : openDay(nextDay);

  document.getElementById("dashboardMilestones").innerHTML = PHASES.map(phase => {
    const start = (phase.id - 1) * 10 + 1;
    let done = 0;
    for (let d = start; d < start + 10; d++) if (userState.completedDays.includes(d)) done++;
    return `<div class="milestone">
      <div class="milestone-row"><span>${phase.title} <span class="urdu" dir="rtl">(${phase.urdu})</span> — ${phase.range}</span><span class="accent">${done}/10 • ${done * 10}%</span></div>
      <div class="progress-track"><div class="progress-fill" style="width:${done * 10}%"></div></div>
    </div>`;
  }).join("");
}

// ---------- Roadmap ----------
function renderRoadmap() {
  const query = (document.getElementById("roadmapSearch").value || "").toLowerCase().trim();
  const incompleteOnly = document.getElementById("roadmapIncompleteOnly").checked;
  let visible = 0;
  const html = PHASES.map(phase => {
    const start = (phase.id - 1) * 10 + 1;
    let cards = "";
    for (let d = start; d < start + 10; d++) {
      const title = SYLLABUS_TITLES[d - 1];
      const isDone = userState.completedDays.includes(d);
      if (query && !title.toLowerCase().includes(query) && !String(d).includes(query)) continue;
      if (incompleteOnly && isDone) continue;
      visible++;
      const solved = [1, 2, 3].filter(i => userState.solvedExercises.includes(`d${d}_e${i}`)).length;
      const quiz = userState.passedQuizzes.includes(d) ? "Quiz ✓" : "Quiz pending";
      cards += `<button class="day-card ${isDone ? "completed" : ""}" onclick="openDay(${d})">
        <span class="day-card-top"><span class="day-num">DAY ${String(d).padStart(2, "0")}</span>
        <span class="status-dot ${isDone ? "status-done" : "status-pending"}">${isDone ? "Completed ✓" : "Start"}</span></span>
        <span class="day-title">${escapeHtml(title)}</span>
        <span class="day-meta">▶ Video • Problems ${solved}/3 • ${quiz}</span>
      </button>`;
    }
    if (!cards) return "";
    return `<div class="phase-block">
      <div class="phase-header"><div><h3>${phase.title} <span class="urdu" dir="rtl">(${phase.urdu})</span></h3>
      <p class="muted small">${phase.desc}</p></div><span class="day-num">${phase.range}</span></div>
      <div class="days-grid">${cards}</div></div>`;
  }).join("");
  document.getElementById("roadmapContainer").innerHTML = html;
  document.getElementById("roadmapEmpty").hidden = visible > 0;
}

// ---------- Lesson ----------
let activeExerciseIndex = 0;
let solutionArmed = false;

function openDay(dayNum) {
  userState.currentDay = dayNum;
  activeExerciseIndex = 0;
  saveState();
  switchView("view-lesson");
}

function daySolvedCount(dayNum) {
  return [1, 2, 3].filter(i => userState.solvedExercises.includes(`d${dayNum}_e${i}`)).length;
}
function dayReadyToComplete(dayNum) {
  return daySolvedCount(dayNum) === 3 && userState.passedQuizzes.includes(dayNum);
}

function renderLessonWorkspace(dayNum) {
  const lesson = getLessonForDay(dayNum);
  const isDayDone = userState.completedDays.includes(dayNum);
  document.getElementById("lessonHeaderTitle").textContent = `Day ${String(dayNum).padStart(2, "0")} — ${lesson.title}`;
  document.getElementById("lessonPhaseBadge").textContent = lesson.phase.title;
  renderSummary(lesson);
  document.getElementById("lessonExampleCode").textContent = lesson.exampleCode;
  document.getElementById("lessonBreakdown").innerHTML = lesson.keyPoints.map(p => `<li>${escapeHtml(p)}</li>`).join("");
  renderVideoPanel(lesson);
  renderGoals(lesson, isDayDone);
  renderExerciseTabs(lesson);
  loadExerciseIntoEditor(lesson.exercises[activeExerciseIndex], lesson);

  const quizPassed = userState.passedQuizzes.includes(dayNum);
  document.getElementById("quizQuestion").textContent = lesson.quiz.question;
  const feedback = document.getElementById("quizFeedback");
  feedback.textContent = quizPassed ? "Quiz passed ✓ (+25 XP earned)" : "";
  feedback.style.color = "var(--accent-emerald)";
  document.getElementById("quizOptions").innerHTML = lesson.quiz.options.map((opt, idx) =>
    `<button class="quiz-option" onclick="submitQuizAnswer(${dayNum}, ${idx}, ${lesson.quiz.answerIndex}, this)">${escapeHtml(opt)}</button>`).join("");

  const completeBtn = document.getElementById("markDayCompleteBtn");
  const ready = dayReadyToComplete(dayNum);
  completeBtn.disabled = isDayDone || !ready;
  completeBtn.textContent = isDayDone ? "Day Completed ✓" : ready ? "Mark Day as Complete (+50 XP)" : "Complete the 3 problems + quiz to unlock";
  completeBtn.onclick = () => completeDay(dayNum);
  document.getElementById("completeHint").textContent = isDayDone
    ? "Well done — move to the next day, or revise any problem."
    : `Progress: problems ${daySolvedCount(dayNum)}/3 • quiz ${quizPassed ? "passed ✓" : "pending"}. Day completion unlocks when all are done — no shortcuts, real learning.`;

  const prev = document.getElementById("prevDayBtn");
  const next = document.getElementById("nextDayBtn");
  prev.disabled = dayNum <= 1; prev.onclick = () => openDay(dayNum - 1);
  next.disabled = dayNum >= 60; next.onclick = () => openDay(dayNum + 1);
}

function renderSummary(lesson) {
  const el = document.getElementById("lessonSummary");
  const btn = document.getElementById("summaryLangBtn");
  if (userState.summaryLang === "ur") {
    el.textContent = lesson.urduSummary;
    el.classList.add("urdu"); el.setAttribute("dir", "rtl");
    btn.textContent = "Read in English";
  } else {
    el.textContent = lesson.summary;
    el.classList.remove("urdu"); el.removeAttribute("dir");
    btn.textContent = "اردو میں پڑھیں";
  }
  btn.onclick = () => {
    userState.summaryLang = userState.summaryLang === "ur" ? "en" : "ur";
    saveState(); renderSummary(lesson);
  };
}

function renderGoals(lesson, isDayDone) {
  const dayNum = lesson.day;
  const goals = [
    { text: "Watch the video segment — ویڈیو دیکھیں", done: userState.watchedVideos.includes(dayNum) },
    { text: `Solve the 3 problems — مسائل حل کریں (${daySolvedCount(dayNum)}/3)`, done: daySolvedCount(dayNum) === 3 },
    { text: "Pass the quiz — کوئز پاس کریں", done: userState.passedQuizzes.includes(dayNum) },
    { text: "Mark the day complete — دن مکمل کریں", done: isDayDone }
  ];
  document.getElementById("lessonGoals").innerHTML = goals.map(g =>
    `<div class="goal-item ${g.done ? "goal-done" : ""}"><span class="goal-check">${g.done ? "✓" : "○"}</span><span>${escapeHtml(g.text)}</span></div>`).join("");
}

// ---------- Video ----------
function renderVideoPanel(lesson) {
  const frame = document.getElementById("videoFrame");
  const isUrdu = userState.videoLang !== "english";
  const video = isUrdu ? VIDEO_URDU : VIDEO_ENGLISH;
  document.getElementById("videoUrduBtn").classList.toggle("active-lang", isUrdu);
  document.getElementById("videoEnglishBtn").classList.toggle("active-lang", !isUrdu);
  document.getElementById("videoUrduBtn").onclick = () => { userState.videoLang = "urdu"; saveState(); renderVideoPanel(lesson); };
  document.getElementById("videoEnglishBtn").onclick = () => { userState.videoLang = "english"; saveState(); renderVideoPanel(lesson); };

  const start = isUrdu ? lesson.videoStart : 0;
  const startLabel = isUrdu && start > 0 ? ` (starts at ${Math.floor(start / 60)}:${String(start % 60).padStart(2, "0")})` : "";
  document.getElementById("videoCredit").textContent =
    `Video: “${video.title}”${startLabel} — embedded from the official YouTube upload. All rights belong to the creator.`;
  frame.innerHTML = `<button class="video-load" id="videoLoadBtn">
      <span class="video-play">▶</span>
      <span>Load ${isUrdu ? "today's Urdu video segment" : "English full course"}${startLabel}</span>
      <span class="muted small">Loads from YouTube only when you tap — saves your data.</span>
    </button>`;
  document.getElementById("videoLoadBtn").onclick = () => {
    frame.innerHTML = `<iframe class="video-iframe" title="${escapeHtml(video.title)}"
      src="https://www.youtube-nocookie.com/embed/${video.id}?start=${start}&rel=0"
      allow="accelerometer; autoplay; encrypted-media; picture-in-picture" allowfullscreen loading="lazy"></iframe>`;
    if (!userState.watchedVideos.includes(lesson.day)) {
      userState.watchedVideos.push(lesson.day);
      saveState(); renderGoals(lesson, userState.completedDays.includes(lesson.day));
    }
  };
}

// ---------- Exercises ----------
function renderExerciseTabs(lesson) {
  document.getElementById("exerciseTabs").innerHTML = lesson.exercises.map((ex, idx) => {
    const solved = userState.solvedExercises.includes(ex.id);
    return `<button class="ex-tab ${idx === activeExerciseIndex ? "active" : ""} ${solved ? "solved" : ""}"
      onclick="selectExercise(${idx})">${ex.level}${solved ? " ✓" : ""}</button>`;
  }).join("");
}

function selectExercise(idx) {
  activeExerciseIndex = idx;
  const lesson = getLessonForDay(userState.currentDay);
  renderExerciseTabs(lesson);
  loadExerciseIntoEditor(lesson.exercises[idx], lesson);
}

function loadExerciseIntoEditor(ex, lesson) {
  solutionArmed = false;
  document.getElementById("exTitle").textContent = ex.title;
  const badge = document.getElementById("exDifficulty");
  badge.textContent = ex.level;
  badge.className = `diff-badge diff-${ex.level}`;
  document.getElementById("exPrompt").textContent = ex.prompt;

  const editor = document.getElementById("lessonCodeInput");
  const draft = userState.drafts[ex.id];
  editor.value = draft && typeof draft.code === "string" ? draft.code : ex.starter;
  const inputBox = document.getElementById("lessonInputValues");
  inputBox.value = draft && typeof draft.input === "string" ? draft.input : (ex.inputValues || "");
  updateLineNumbers("lessonCodeInput", "lessonLineNumbers");

  const saveDraft = () => {
    userState.drafts[ex.id] = { code: editor.value, input: inputBox.value };
    saveState();
  };
  editor.oninput = () => { updateLineNumbers("lessonCodeInput", "lessonLineNumbers"); saveDraft(); };
  inputBox.oninput = saveDraft;

  const outEl = document.getElementById("lessonConsoleOutput");
  outEl.textContent = userState.solvedExercises.includes(ex.id)
    ? "Already solved ✓ — run again to revise, or try the next level."
    : "Write your code, then tap “Run & Check”.";
  outEl.classList.remove("console-error");
  const banner = document.getElementById("validationBanner");
  banner.style.display = "none";
  const hintBox = document.getElementById("hintBox");
  hintBox.hidden = true;
  const solutionBtn = document.getElementById("solutionLessonBtn");
  solutionBtn.textContent = "Show Solution";

  document.getElementById("runLessonCodeBtn").onclick = async () => {
    saveDraft();
    outEl.textContent = "Running Python…";
    outEl.classList.remove("console-error");
    banner.style.display = "none";
    const res = await runPythonCode(editor.value, inputBox.value);
    if (res.error) {
      outEl.textContent = (res.output ? res.output + "\n" : "") + res.error;
      outEl.classList.add("console-error");
      banner.className = "validation-banner fail";
      banner.textContent = "Error — read the message above, fix one thing, and run again. غلطی پڑھ کر درست کریں۔";
      banner.style.display = "block";
      return;
    }
    outEl.textContent = res.output || "(No output printed — did you use print()?)";
    if (res.output.trim() === ex.expectedOutput.trim()) {
      const already = userState.solvedExercises.includes(ex.id);
      const assisted = userState.assistedExercises.includes(ex.id);
      banner.className = "validation-banner pass";
      banner.textContent = already
        ? "Correct again ✓ Output matches exactly."
        : `Success! Problem solved ${assisted ? "(with solution help) " : ""}+${assisted ? 10 : 20} XP 🎉`;
      banner.style.display = "block";
      if (!already) {
        userState.solvedExercises.push(ex.id);
        userState.xp += assisted ? 10 : 20;
        touchStreak();
        saveState();
        renderExerciseTabs(lesson);
        renderGoals(lesson, userState.completedDays.includes(lesson.day));
        refreshCompleteButton(lesson.day);
      }
    } else {
      banner.className = "validation-banner fail";
      banner.textContent = `Not yet. Expected output:\n${ex.expectedOutput}\n\nYour output:\n${res.output.trim() || "(nothing)"}\n\nCheck spelling, capital letters and spaces.`;
      banner.style.display = "block";
    }
  };

  document.getElementById("hintLessonBtn").onclick = () => {
    hintBox.hidden = !hintBox.hidden;
    hintBox.textContent = "💡 Hint: " + ex.hint;
  };

  solutionBtn.onclick = () => {
    if (!solutionArmed && !userState.solvedExercises.includes(ex.id)) {
      solutionArmed = true;
      solutionBtn.textContent = "Tap again to reveal (XP halved)";
      hintBox.hidden = false;
      hintBox.textContent = "Try once more with the hint first. Revealing the solution halves this problem's XP — learning honestly matters more than points.";
      return;
    }
    if (!userState.solvedExercises.includes(ex.id) && !userState.assistedExercises.includes(ex.id)) {
      userState.assistedExercises.push(ex.id);
      saveState();
    }
    editor.value = ex.solution;
    updateLineNumbers("lessonCodeInput", "lessonLineNumbers");
    saveDraft();
    solutionBtn.textContent = "Solution shown — now run it, then rewrite it yourself";
    hintBox.hidden = false;
    hintBox.textContent = "Read the solution line by line, run it, then reset and write it from memory. That is where learning happens.";
  };

  document.getElementById("resetLessonBtn").onclick = () => {
    editor.value = ex.starter;
    inputBox.value = ex.inputValues || "";
    delete userState.drafts[ex.id];
    saveState();
    updateLineNumbers("lessonCodeInput", "lessonLineNumbers");
    solutionArmed = false;
    solutionBtn.textContent = "Show Solution";
  };
  document.getElementById("copyLessonBtn").onclick = () => copyText(editor.value, document.getElementById("copyLessonBtn"));
  document.getElementById("downloadLessonBtn").onclick = () => downloadText(editor.value, `pyaura-day${lesson.day}-${ex.level.toLowerCase()}.py`);
}

function refreshCompleteButton(dayNum) {
  const isDayDone = userState.completedDays.includes(dayNum);
  const ready = dayReadyToComplete(dayNum);
  const btn = document.getElementById("markDayCompleteBtn");
  btn.disabled = isDayDone || !ready;
  btn.textContent = isDayDone ? "Day Completed ✓" : ready ? "Mark Day as Complete (+50 XP)" : "Complete the 3 problems + quiz to unlock";
  document.getElementById("completeHint").textContent = isDayDone
    ? "Well done — move to the next day, or revise any problem."
    : `Progress: problems ${daySolvedCount(dayNum)}/3 • quiz ${userState.passedQuizzes.includes(dayNum) ? "passed ✓" : "pending"}.`;
}

function submitQuizAnswer(dayNum, selectedIdx, correctIdx, btnEl) {
  const feedback = document.getElementById("quizFeedback");
  document.querySelectorAll(".quiz-option").forEach(b => b.classList.remove("correct", "wrong"));
  if (selectedIdx === correctIdx) {
    btnEl.classList.add("correct");
    feedback.style.color = "var(--accent-emerald)";
    feedback.textContent = userState.passedQuizzes.includes(dayNum) ? "Correct ✓" : "Correct! Quiz passed (+25 XP) 🎉";
    if (!userState.passedQuizzes.includes(dayNum)) {
      userState.passedQuizzes.push(dayNum);
      userState.xp += 25;
      touchStreak();
      saveState();
      const lesson = getLessonForDay(dayNum);
      renderGoals(lesson, userState.completedDays.includes(dayNum));
      refreshCompleteButton(dayNum);
    }
  } else {
    btnEl.classList.add("wrong");
    feedback.style.color = "var(--accent-rose)";
    feedback.textContent = "Not quite — review the key points above and try again.";
  }
}

function completeDay(dayNum) {
  if (userState.completedDays.includes(dayNum) || !dayReadyToComplete(dayNum)) return;
  userState.completedDays.push(dayNum);
  userState.xp += 50;
  touchStreak();
  if (dayNum < 60) userState.currentDay = dayNum + 1;
  saveState();
  renderLessonWorkspace(dayNum);
}

// ---------- Playground ----------
const PROJECT_STARTERS = [
  { name: "Calculator", code: `def calculate(a, op, b):\n    if op == "+":\n        return a + b\n    elif op == "-":\n        return a - b\n    elif op == "*":\n        return a * b\n    elif op == "/":\n        return "Error" if b == 0 else a / b\n\nprint(calculate(10, "+", 5))\nprint(calculate(10, "/", 0))\n` },
  { name: "Grade Checker", code: `students = [{"name": "Ali", "marks": 85}, {"name": "Bilal", "marks": 40}, {"name": "Sara", "marks": 92}]\nfor s in students:\n    status = "Pass" if s["marks"] >= 50 else "Fail"\n    print(f"{s['name']}: {s['marks']} ({status})")\n` },
  { name: "Expense Tracker", code: `expenses = []\n\ndef add(item, amount):\n    expenses.append({"item": item, "amount": amount})\n\nadd("Books", 800)\nadd("Food", 1200)\nadd("Transport", 500)\nprint("Total:", sum(e["amount"] for e in expenses))\n` },
  { name: "Quiz Game", code: `questions = [{"q": "2 + 2?", "a": "4"}, {"q": "Capital of Pakistan?", "a": "Islamabad"}]\nscore = 0\nfor item in questions:\n    answer = input(item["q"] + " ")\n    if answer.lower() == item["a"].lower():\n        score += 1\nprint(f"Score: {score}/{len(questions)}")\n` },
  { name: "Contact Book", code: `contacts = {"Ali": "0300-111", "Sara": "0300-222"}\ncontacts["Bilal"] = "0300-333"\nfor name in sorted(contacts):\n    print(name, contacts[name])\n` }
];

function setupPlayground() {
  const editor = document.getElementById("playgroundCodeInput");
  const inputBox = document.getElementById("playgroundInputValues");
  updateLineNumbers("playgroundCodeInput", "playgroundLineNumbers");
  editor.addEventListener("input", () => updateLineNumbers("playgroundCodeInput", "playgroundLineNumbers"));

  document.getElementById("projectStarters").innerHTML =
    `<span class="muted small"><strong>Mini project starters:</strong></span> ` +
    PROJECT_STARTERS.map((p, i) => `<button class="btn-secondary small" data-starter="${i}">${p.name}</button>`).join(" ");
  document.querySelectorAll("[data-starter]").forEach(btn => {
    btn.onclick = () => {
      editor.value = PROJECT_STARTERS[Number(btn.dataset.starter)].code;
      updateLineNumbers("playgroundCodeInput", "playgroundLineNumbers");
      document.getElementById("playgroundConsoleOutput").textContent = "Starter loaded — run it, then change it and make it yours.";
    };
  });

  document.getElementById("runPlaygroundBtn").onclick = async () => {
    const outEl = document.getElementById("playgroundConsoleOutput");
    outEl.textContent = "Running…";
    outEl.classList.remove("console-error");
    const res = await runPythonCode(editor.value, inputBox.value);
    if (res.error) {
      outEl.textContent = (res.output ? res.output + "\n" : "") + res.error;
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
  document.getElementById("copyPlaygroundBtn").onclick = () => copyText(editor.value, document.getElementById("copyPlaygroundBtn"));
  document.getElementById("downloadPlaygroundBtn").onclick = () => downloadText(editor.value, "pyaura-playground.py");
}

// ---------- Analytics, badges, backup ----------
function renderAnalytics() {
  document.getElementById("analyticsDays").textContent = `${userState.completedDays.length} / 60`;
  document.getElementById("analyticsExercises").textContent = `${userState.solvedExercises.length} / 180`;
  document.getElementById("analyticsQuizzes").textContent = `${userState.passedQuizzes.length} / 60`;
  document.getElementById("analyticsXp").textContent = userState.xp;
  document.getElementById("analyticsStreak").textContent = `${userState.streak || 0} day streak`;

  const phaseDone = id => {
    const start = (id - 1) * 10 + 1;
    for (let d = start; d < start + 10; d++) if (!userState.completedDays.includes(d)) return false;
    return true;
  };
  const badges = [
    { name: "First Step", desc: "Complete Day 01", unlocked: userState.completedDays.includes(1) },
    { name: "Problem Solver", desc: "Solve 10 problems", unlocked: userState.solvedExercises.length >= 10 },
    { name: "Code Runner", desc: "Solve 50 problems", unlocked: userState.solvedExercises.length >= 50 },
    { name: "Century", desc: "Solve 100 problems", unlocked: userState.solvedExercises.length >= 100 },
    { name: "All Problems", desc: "Solve all 180 problems", unlocked: userState.solvedExercises.length >= 180 },
    { name: "Quiz Master", desc: "Pass 30 quizzes", unlocked: userState.passedQuizzes.length >= 30 },
    { name: "7-Day Streak", desc: "Learn 7 days in a row", unlocked: (userState.streak || 0) >= 7 },
    ...PHASES.map(p => ({ name: p.title.split("—")[1].trim(), desc: `Complete ${p.range}`, unlocked: phaseDone(p.id) })),
    { name: "Py-Aura Graduate", desc: "Complete all 60 days", unlocked: userState.completedDays.length === 60 }
  ];
  document.getElementById("badgesGrid").innerHTML = badges.map(b =>
    `<div class="stat-card badge-card ${b.unlocked ? "unlocked" : "locked"}">
      <div class="badge-name">${b.unlocked ? "★ " : "🔒 "}${escapeHtml(b.name)}</div>
      <div class="muted small">${escapeHtml(b.desc)}</div>
    </div>`).join("");
}

function setupBackup() {
  document.getElementById("exportProgressBtn").onclick = () => {
    downloadText(JSON.stringify(userState, null, 2), "pyaura-progress-backup.json", "application/json");
  };
  document.getElementById("importProgressInput").onchange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    try {
      const data = JSON.parse(await file.text());
      if (!Array.isArray(data.completedDays) || !Array.isArray(data.solvedExercises)) throw new Error("bad backup");
      userState = { ...userState, ...data };
      saveState(); applyTheme(userState.theme || "dark");
      renderAnalytics(); updateHeaderStats();
      alert("Progress imported ✓");
    } catch (err) {
      alert("That file is not a valid Py-Aura progress backup.");
    }
    e.target.value = "";
  };
}

function resetAllProgress() {
  if (confirm("Reset all Py-Aura progress, XP and drafts in this browser?")) {
    localStorage.removeItem(STORAGE_KEY);
    localStorage.removeItem(LEGACY_STORAGE_KEY);
    location.reload();
  }
}

// ---------- Certificate ----------
function renderCertificate() {
  const nameInput = document.getElementById("certNameInput");
  nameInput.value = userState.studentName === "Python Learner" ? "" : userState.studentName;
  nameInput.oninput = (e) => {
    userState.studentName = e.target.value.trim() || "Python Learner";
    document.getElementById("certDisplayName").textContent = userState.studentName;
    saveState();
  };
  document.getElementById("certDisplayName").textContent = userState.studentName;
  const done = userState.completedDays.length;
  const unlocked = done === 60;
  document.getElementById("certStatsSummary").textContent =
    `Completed ${done}/60 days • ${userState.solvedExercises.length}/180 problems solved • ${userState.passedQuizzes.length}/60 quizzes passed • ${userState.xp} XP`;
  document.getElementById("certDate").textContent = unlocked
    ? "Issued: " + new Date().toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })
    : "";
  const lock = document.getElementById("certLockMessage");
  lock.textContent = unlocked
    ? "🎓 Course complete — your certificate is unlocked. Add your name and print or save as PDF."
    : `🔒 Certificate unlocks after all 60 days are complete. ${60 - done} day${60 - done === 1 ? "" : "s"} remaining — keep going, one day at a time.`;
  document.getElementById("certificateFrame").classList.toggle("locked-cert", !unlocked);
  document.getElementById("printCertBtn").disabled = !unlocked;
}

// ---------- Helpers ----------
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
  ta.addEventListener("keydown", function (e) {
    if (e.key === "Tab") {
      e.preventDefault();
      const start = this.selectionStart;
      this.value = this.value.substring(0, start) + "    " + this.value.substring(this.selectionEnd);
      this.selectionStart = this.selectionEnd = start + 4;
      updateLineNumbers(textareaId, lineNumId);
      this.dispatchEvent(new Event("input"));
    }
  });
  ta.addEventListener("scroll", () => {
    const ln = document.getElementById(lineNumId);
    if (ln) ln.scrollTop = ta.scrollTop;
  });
}
function escapeHtml(str) {
  return String(str).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}
async function copyText(text, btn) {
  try {
    await navigator.clipboard.writeText(text);
    const old = btn.textContent; btn.textContent = "Copied ✓";
    setTimeout(() => { btn.textContent = old; }, 1500);
  } catch (e) { alert("Copy failed — select the code and copy manually."); }
}
function downloadText(text, filename, type) {
  const blob = new Blob([text], { type: type || "text/x-python" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url; a.download = filename;
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

document.addEventListener("DOMContentLoaded", () => {
  loadState();
  updateHeaderStats();
  enableTabKey("lessonCodeInput", "lessonLineNumbers");
  enableTabKey("playgroundCodeInput", "playgroundLineNumbers");
  setupPlayground();
  setupBackup();
  document.getElementById("roadmapSearch").addEventListener("input", renderRoadmap);
  document.getElementById("roadmapIncompleteOnly").addEventListener("change", renderRoadmap);
  renderDashboard();
  initPyodideRuntime();
});
