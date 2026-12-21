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
  pollsVoted: {},
  solvedProjects: [],
  activity: {},
  reminder: { time: "20:00", phone: "", notifiedDate: "" },
  profile: null,
  version: 3,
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
    if (!userState.version || userState.version < 3) {
      const remap = id => id.replace(/^(d\d+)_e2$/, "$1_e5").replace(/^(d\d+)_e3$/, "$1_e9");
      userState.solvedExercises = [...new Set((userState.solvedExercises || []).map(remap))];
      userState.assistedExercises = [...new Set((userState.assistedExercises || []).map(remap))];
      const drafts = {};
      Object.entries(userState.drafts || {}).forEach(([k, v]) => { drafts[remap(k)] = v; });
      userState.drafts = drafts;
      userState.version = 3;
    }
    userState.pollsVoted = userState.pollsVoted || {};
    userState.solvedProjects = userState.solvedProjects || [];
    userState.activity = userState.activity || {};
    userState.reminder = { time: "20:00", phone: "", notifiedDate: "", ...(userState.reminder || {}) };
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
function recordActivity(xp) {
  const today = todayKey(0);
  if (!userState.activity[today]) userState.activity[today] = { actions: 0, xp: 0 };
  userState.activity[today].actions += 1;
  userState.activity[today].xp += xp || 0;
  touchStreak();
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
  for (let d = 1; d <= 90; d++) if (!userState.completedDays.includes(d)) return d;
  return 90;
}

// ---------- Dashboard ----------
function renderDashboard() {
  const completedCount = userState.completedDays.length;
  document.getElementById("statDaysCompleted").textContent = `${completedCount} / 90`;
  document.getElementById("statCourseProgress").textContent = `${Math.round(completedCount / 90 * 100)}%`;
  document.getElementById("statExercisesPassed").textContent = `${userState.solvedExercises.length} / 1080`;
  document.getElementById("statTotalXp").textContent = userState.xp;
  const nextDay = nextIncompleteDay();
  const continueBtn = document.getElementById("heroContinueBtn");
  continueBtn.textContent = completedCount === 90 ? "Course complete — view certificate 🎓" : `Continue Day ${String(nextDay).padStart(2, "0")}: ${SYLLABUS_TITLES[nextDay - 1]}`;
  continueBtn.onclick = () => completedCount === 90 ? switchView("view-certificate") : openDay(nextDay);

  document.getElementById("dashboardMilestones").innerHTML = PHASES.map(phase => {
    const start = (phase.id - 1) * 10 + 1;
    let done = 0;
    for (let d = start; d < start + 10; d++) if (userState.completedDays.includes(d)) done++;
    return `<div class="milestone">
      <div class="milestone-row"><span>${phase.title} <span class="urdu" dir="rtl">(${phase.urdu})</span> — ${phase.range}</span><span class="accent">${done}/10 • ${done * 10}%</span></div>
      <div class="progress-track"><div class="progress-fill" style="width:${done * 10}%"></div></div>
    </div>`;
  }).join("");
  renderLevels();
  renderGraphInto("dashboardGraph");
  setupReminder();
}

// ---------- Roadmap ----------
let roadmapLevel = "all";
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
      if (roadmapLevel !== "all" && levelForDay(d).id !== Number(roadmapLevel)) continue;
      const solved = daySolvedCount(d);
      const locked = !isDayUnlocked(d);
      const quiz = userState.passedQuizzes.includes(d) ? "Quiz ✓" : "Quiz pending";
      const poll = userState.pollsVoted[d] !== undefined ? "Poll ✓" : "Poll pending";
      const project = d % 5 === 0 ? ` • 🛠 Project ${userState.solvedProjects.includes(d) ? "✓" : "pending"}` : "";
      cards += `<button class="day-card ${isDone ? "completed" : ""} ${locked ? "locked" : ""}" onclick="openDay(${d})" aria-label="Day ${d} ${escapeHtml(title)}${locked ? " locked" : ""}">
        <span class="day-card-top"><span class="day-num">DAY ${String(d).padStart(2, "0")}</span>
        <span class="status-dot ${isDone ? "status-done" : "status-pending"}">${isDone ? "Completed ✓" : locked ? "🔒 Locked" : "Start"}</span></span>
        <span class="day-title">${escapeHtml(title)}</span>
        <span class="day-meta">▶ Video • Problems ${solved}/12 • ${quiz} • ${poll}${project}</span>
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
  if (!isDayUnlocked(dayNum)) {
    const current = nextIncompleteDay();
    alert(`Day ${dayNum} is locked 🔒\nFirst complete Day ${current} — اگلا سبق پچھلا مکمل کرنے پر کھلے گا۔`);
    dayNum = current;
  }
  userState.currentDay = dayNum;
  activeExerciseIndex = 0;
  saveState();
  switchView("view-lesson");
}

function daySolvedCount(dayNum) {
  let n = 0;
  for (let i = 1; i <= 12; i++) if (userState.solvedExercises.includes(`d${dayNum}_e${i}`)) n++;
  return n;
}
function dayPartCounts(dayNum) {
  return [0, 1, 2].map(part => {
    let n = 0;
    for (let i = part * 4 + 1; i <= part * 4 + 4; i++) if (userState.solvedExercises.includes(`d${dayNum}_e${i}`)) n++;
    return n;
  });
}
function dayReadyToComplete(dayNum) {
  const parts = dayPartCounts(dayNum);
  const projectOk = dayNum % 5 !== 0 || userState.solvedProjects.includes(dayNum);
  return daySolvedCount(dayNum) >= 9 && parts.every(n => n >= 2)
    && userState.passedQuizzes.includes(dayNum)
    && userState.pollsVoted[dayNum] !== undefined
    && projectOk;
}
function isDayUnlocked(dayNum) {
  if (dayNum <= 1 || userState.completedDays.includes(dayNum)) return true;
  for (let d = 1; d < dayNum; d++) if (!userState.completedDays.includes(d)) return false;
  return true;
}

function renderLessonWorkspace(dayNum) {
  const lesson = getLessonForDay(dayNum);
  const isDayDone = userState.completedDays.includes(dayNum);
  document.getElementById("lessonHeaderTitle").textContent = `Day ${String(dayNum).padStart(2, "0")} — ${lesson.title}`;
  document.getElementById("lessonPhaseBadge").textContent = lesson.phase.title;
  renderSummary(lesson);
  document.getElementById("lessonExampleCode").textContent = lesson.exampleCode;
  document.getElementById("lessonBreakdown").innerHTML = lesson.keyPoints.map(p => `<li>${escapeHtml(p)}</li>`).join("");
  renderLevelBanner(lesson);
  renderVideoPanel(lesson);
  renderGoals(lesson, isDayDone);
  renderPoll(lesson);
  renderProject(lesson);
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
  completeBtn.textContent = isDayDone ? "Day Completed ✓ — next day unlocked" : ready ? "Mark Day as Complete (+50 XP) & Unlock Next" : "Complete 9/12 problems + quiz + poll" + (dayNum % 5 === 0 ? " + mini project" : "") + " to unlock";
  completeBtn.onclick = () => completeDay(dayNum);
  document.getElementById("completeHint").textContent = isDayDone
    ? "Well done — move to the next day, or revise any problem."
    : `Progress: problems ${daySolvedCount(dayNum)}/12 (need 9+, at least 2 in each part) • quiz ${quizPassed ? "passed ✓" : "pending"} • poll ${userState.pollsVoted[dayNum] !== undefined ? "voted ✓" : "pending"}${dayNum % 5 === 0 ? " • mini project " + (userState.solvedProjects.includes(dayNum) ? "done ✓" : "pending") : ""}. اگلا دن اسی دن کی تکمیل پر کھلے گا۔`;

  const prev = document.getElementById("prevDayBtn");
  const next = document.getElementById("nextDayBtn");
  prev.disabled = dayNum <= 1; prev.onclick = () => openDay(dayNum - 1);
  next.disabled = dayNum >= 90 || !isDayUnlocked(dayNum + 1);
  next.textContent = dayNum < 90 && !isDayUnlocked(dayNum + 1) ? "Next Day 🔒" : "Next Day →";
  next.onclick = () => openDay(dayNum + 1);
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
    { text: `Solve 12 problems in 3 parts, at least 9 — مسائل (${daySolvedCount(dayNum)}/12)`, done: daySolvedCount(dayNum) >= 9 },
    { text: "Pass the quiz — کوئز پاس کریں", done: userState.passedQuizzes.includes(dayNum) },
    { text: "Vote in the lesson poll — پول میں ووٹ دیں", done: userState.pollsVoted[dayNum] !== undefined },
    ...(dayNum % 5 === 0 ? [{ text: "Complete the mini project — چھوٹا پروجیکٹ", done: userState.solvedProjects.includes(dayNum) }] : []),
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
  const partNames = ["Part 1 • Easy — آسان", "Part 2 • Medium — درمیانہ", "Part 3 • Hard — مشکل"];
  document.getElementById("exerciseTabs").innerHTML = [0, 1, 2].map(part => {
    const tabs = lesson.exercises.slice(part * 4, part * 4 + 4).map((ex, j) => {
      const idx = part * 4 + j;
      const solved = userState.solvedExercises.includes(ex.id);
      return `<button class="ex-tab ${idx === activeExerciseIndex ? "active" : ""} ${solved ? "solved" : ""}"
        onclick="selectExercise(${idx})" aria-label="${ex.level} problem ${j + 1}">${ex.level[0]}${j + 1}${solved ? " ✓" : ""}</button>`;
    }).join("");
    return `<div class="ex-part"><div class="ex-part-label">${partNames[part]} (${dayPartCounts(lesson.day)[part]}/4)</div><div class="ex-part-tabs">${tabs}</div></div>`;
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
        : `Success! Problem solved ${assisted ? "(with solution help) " : ""}+${assisted ? 5 : 10} XP 🎉`;
      banner.style.display = "block";
      if (!already) {
        userState.solvedExercises.push(ex.id);
        userState.xp += assisted ? 5 : 10;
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
  btn.textContent = isDayDone ? "Day Completed ✓ — next day unlocked" : ready ? "Mark Day as Complete (+50 XP) & Unlock Next" : "Complete 9/12 problems + quiz + poll" + (dayNum % 5 === 0 ? " + mini project" : "") + " to unlock";
  document.getElementById("completeHint").textContent = isDayDone
    ? "Well done — move to the next day, or revise any problem."
    : `Progress: problems ${daySolvedCount(dayNum)}/12 (need 9+) • quiz ${userState.passedQuizzes.includes(dayNum) ? "passed ✓" : "pending"} • poll ${userState.pollsVoted[dayNum] !== undefined ? "voted ✓" : "pending"}${dayNum % 5 === 0 ? " • project " + (userState.solvedProjects.includes(dayNum) ? "done ✓" : "pending") : ""}.`;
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
      recordActivity(25);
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
  recordActivity(50);
  if (dayNum < 90) userState.currentDay = dayNum + 1;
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
  document.getElementById("analyticsDays").textContent = `${userState.completedDays.length} / 90`;
  document.getElementById("analyticsExercises").textContent = `${userState.solvedExercises.length} / 1080`;
  document.getElementById("analyticsQuizzes").textContent = `${userState.passedQuizzes.length} / 90`;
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
    { name: "Code Runner", desc: "Solve 100 problems", unlocked: userState.solvedExercises.length >= 100 },
    { name: "Century", desc: "Solve 300 problems", unlocked: userState.solvedExercises.length >= 300 },
    { name: "All Problems", desc: "Solve all 1080 problems", unlocked: userState.solvedExercises.length >= 1080 },
    { name: "Quiz Master", desc: "Pass 45 quizzes", unlocked: userState.passedQuizzes.length >= 45 },
    { name: "Project Builder", desc: "Complete 9 mini projects", unlocked: userState.solvedProjects.length >= 9 },
    { name: "Poll Voter", desc: "Vote in 45 lesson polls", unlocked: Object.keys(userState.pollsVoted).length >= 45 },
    { name: "Beginner Graduate", desc: "Complete Py-Aura for Beginners (30 days)", unlocked: levelProgress(LEVELS[0]) === 30 },
    { name: "Intermediate Graduate", desc: "Complete Py-Aura for Intermediate (30 days)", unlocked: levelProgress(LEVELS[1]) === 30 },
    { name: "Advanced Graduate", desc: "Complete Py-Aura for Advanced (30 days)", unlocked: levelProgress(LEVELS[2]) === 30 },
    { name: "7-Day Streak", desc: "Learn 7 days in a row", unlocked: (userState.streak || 0) >= 7 },
    ...PHASES.map(p => ({ name: p.title.split("—")[1].trim(), desc: `Complete ${p.range}`, unlocked: phaseDone(p.id) })),
    { name: "Py-Aura Graduate", desc: "Complete all 90 days", unlocked: userState.completedDays.length === 90 }
  ];
  renderGraphInto("analyticsGraphs");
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
  const unlocked = done === 90;
  document.getElementById("certStatsSummary").textContent =
    `Completed ${done}/90 days • ${userState.solvedExercises.length}/1080 problems • ${userState.solvedProjects.length}/18 mini projects • ${userState.passedQuizzes.length}/90 quizzes • ${Object.keys(userState.pollsVoted).length}/90 polls • ${userState.xp} XP`;
  document.getElementById("certDate").textContent = unlocked
    ? "Issued: " + new Date().toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })
    : "";
  const lock = document.getElementById("certLockMessage");
  lock.textContent = unlocked
    ? "🎓 Course complete — your certificate is unlocked. Add your name and print or save as PDF."
    : `🔒 Certificate unlocks after all 90 days are complete. ${90 - done} day${90 - done === 1 ? "" : "s"} remaining — keep going, one day at a time.`;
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
  enableTabKey("projectCodeInput", "projectLineNumbers");
  document.querySelectorAll(".level-tab").forEach(btn => {
    btn.onclick = () => {
      roadmapLevel = btn.dataset.level;
      document.querySelectorAll(".level-tab").forEach(b => b.classList.toggle("active-lang", b === btn));
      renderRoadmap();
    };
  });
  setInterval(checkReminderTime, 30000);
  setupPlayground();
  setupBackup();
  document.getElementById("roadmapSearch").addEventListener("input", renderRoadmap);
  document.getElementById("roadmapIncompleteOnly").addEventListener("change", renderRoadmap);
  renderDashboard();
  initPyodideRuntime();
});

// ===== Three levels, graphs, poll, mini project, reminder =====
const LEVELS = [
  { id: 1, name: "Py-Aura for Beginners", urdu: "ابتدائی", days: "Days 1–30", start: 1, end: 30,
    structure: "Video-first • Urdu summary • 12 guided problems • poll • mini project every 5 days • bridge preview of Intermediate at the end",
    focus: "Print, variables, input, strings, conditions and loops — confidence first." },
  { id: 2, name: "Py-Aura for Intermediate Learners", urdu: "درمیانہ", days: "Days 31–60", start: 31, end: 60,
    structure: "Problem-first • data structures • functions • files & error handling • bigger mini projects • bridge preview of Advanced at the end",
    focus: "Lists, dictionaries, comprehensions, reusable functions and safe programs." },
  { id: 3, name: "Py-Aura for Advanced Learners", urdu: "اعلیٰ", days: "Days 61–90", start: 61, end: 90,
    structure: "Project-first • OOP design • JSON & APIs • capstone • portfolio-ready apps",
    focus: "Classes, inheritance, real data and complete applications." }
];
function levelForDay(day) { return LEVELS.find(l => day >= l.start && day <= l.end); }
function levelProgress(level) {
  let done = 0;
  for (let d = level.start; d <= level.end; d++) if (userState.completedDays.includes(d)) done++;
  return done;
}
function renderLevels() {
  const el = document.getElementById("levelsGrid");
  if (!el) return;
  el.innerHTML = LEVELS.map(level => {
    const done = levelProgress(level);
    const locked = level.id > 1 && levelProgress(LEVELS[level.id - 2]) < 30;
    return `<div class="level-card ${locked ? "locked" : ""}">
      <div class="level-card-head"><strong>Level ${level.id} • ${level.name}</strong><span class="urdu" dir="rtl">${level.urdu}</span></div>
      <div class="muted small">${level.days} ${locked ? "• 🔒 complete previous level first" : ""}</div>
      <p class="small">${level.focus}</p>
      <p class="muted small">${level.structure}</p>
      <div class="progress-track"><div class="progress-fill" style="width:${Math.round(done / 30 * 100)}%"></div></div>
      <div class="muted small">${done}/30 days • ${Math.round(done / 30 * 100)}%</div>
    </div>`;
  }).join("");
}
function renderLevelBanner(lesson) {
  const level = levelForDay(lesson.day);
  const el = document.getElementById("levelBanner");
  if (el) el.innerHTML = `<strong>Level ${level.id} • ${level.name}</strong> <span class="urdu" dir="rtl">(${level.urdu})</span> — ${escapeHtml(level.structure)}`;
}

function barRow(label, value, max, suffix) {
  const pct = max > 0 ? Math.round(value / max * 100) : 0;
  return `<div class="graph-row"><span class="graph-label">${escapeHtml(label)}</span>
    <span class="graph-track"><span class="graph-fill" style="width:${pct}%"></span></span>
    <span class="graph-value">${value}${suffix || ""} (${pct}%)</span></div>`;
}
function renderGraphInto(elementId) {
  const el = document.getElementById(elementId);
  if (!el) return;
  const phaseBars = PHASES.map(phase => {
    const start = (phase.id - 1) * 10 + 1;
    let done = 0;
    for (let d = start; d < start + 10; d++) if (userState.completedDays.includes(d)) done++;
    return barRow(`Phase ${phase.id}`, done, 10, "/10 days");
  }).join("");
  const levelBars = LEVELS.map(level => barRow(`${level.name}`, levelProgress(level), 30, "/30 days")).join("");
  const partTotals = [0, 0, 0];
  userState.solvedExercises.forEach(id => {
    const m = id.match(/_e(\d+)$/);
    if (m) partTotals[Math.floor((Number(m[1]) - 1) / 4)]++;
  });
  const partBars = ["Easy problems", "Medium problems", "Hard problems"]
    .map((label, i) => barRow(label, partTotals[i], 360, "/360")).join("");
  const days14 = [];
  for (let i = 13; i >= 0; i--) {
    const key = todayKey(-i);
    const act = userState.activity[key] || { actions: 0, xp: 0 };
    days14.push({ key, label: key.slice(5), actions: act.actions, xp: act.xp });
  }
  const maxActions = Math.max(1, ...days14.map(d => d.actions));
  const activityBars = days14.map(d =>
    `<div class="activity-col" title="${d.key}: ${d.actions} activities, ${d.xp} XP">
       <div class="activity-bar" style="height:${Math.max(4, Math.round(d.actions / maxActions * 100))}%"></div>
       <div class="activity-label">${d.label}</div>
     </div>`).join("");
  el.innerHTML = `
    <div class="graph-grid">
      <div><h4 class="sub-head">By level — درجے کے مطابق</h4>${levelBars}</div>
      <div><h4 class="sub-head">By phase</h4>${phaseBars}</div>
      <div><h4 class="sub-head">Problems by part</h4>${partBars}
        <p class="muted small">Mini projects: ${userState.solvedProjects.length}/18 • Polls voted: ${Object.keys(userState.pollsVoted).length}/90 • Streak: ${userState.streak || 0} days</p></div>
    </div>
    <h4 class="sub-head">Last 14 days activity — پچھلے 14 دن</h4>
    <div class="activity-chart" role="img" aria-label="Bar chart of learning activity for the last 14 days">${activityBars}</div>
    <p class="muted small">Activity counts problems solved, quizzes, polls, projects and completed days. Graph starts recording from today.</p>`;
}

function renderPoll(lesson) {
  const poll = lesson.poll;
  const voted = userState.pollsVoted[lesson.day];
  document.getElementById("pollQuestion").textContent = poll.question;
  const feedback = document.getElementById("pollFeedback");
  document.getElementById("pollOptions").innerHTML = poll.options.map((opt, idx) => {
    let cls = "quiz-option";
    if (voted !== undefined && idx === poll.bestIndex) cls += " correct";
    if (voted !== undefined && idx === voted && idx !== poll.bestIndex) cls += " wrong";
    return `<button class="${cls}" onclick="votePoll(${lesson.day}, ${idx})">${escapeHtml(opt)}${voted === idx ? " • your vote" : ""}</button>`;
  }).join("");
  feedback.style.color = "var(--text-secondary)";
  feedback.textContent = voted === undefined
    ? "Vote first, then see the best answer. پہلے ووٹ دیں، پھر بہترین جواب دیکھیں۔"
    : `Best answer: ${poll.options[poll.bestIndex]}. ${poll.explanation}`;
}
function votePoll(dayNum, idx) {
  const first = userState.pollsVoted[dayNum] === undefined;
  userState.pollsVoted[dayNum] = idx;
  if (first) { userState.xp += 5; recordActivity(5); }
  saveState();
  const lesson = getLessonForDay(dayNum);
  renderPoll(lesson);
  renderGoals(lesson, userState.completedDays.includes(dayNum));
  refreshCompleteButton(dayNum);
}

let projectSolutionArmed = false;
function renderProject(lesson) {
  const panel = document.getElementById("projectPanel");
  if (!lesson.project) { panel.hidden = true; return; }
  panel.hidden = false;
  projectSolutionArmed = false;
  const project = lesson.project;
  const solved = userState.solvedProjects.includes(lesson.day);
  document.getElementById("projectTitle").textContent = `🛠 Mini Project (Day ${lesson.day}) — ${project.title} • ${project.urdu}${solved ? " ✓" : ""}`;
  document.getElementById("projectBrief").textContent = project.brief;
  document.getElementById("projectTasks").innerHTML = project.tasks.map(t => `<li>${escapeHtml(t)}</li>`).join("");
  const editor = document.getElementById("projectCodeInput");
  const inputBox = document.getElementById("projectInputValues");
  const draft = userState.drafts["project" + lesson.day];
  editor.value = draft && typeof draft.code === "string" ? draft.code : project.starter;
  inputBox.value = draft && typeof draft.input === "string" ? draft.input : (project.inputValues || "");
  updateLineNumbers("projectCodeInput", "projectLineNumbers");
  const saveDraft = () => {
    userState.drafts["project" + lesson.day] = { code: editor.value, input: inputBox.value };
    saveState();
  };
  editor.oninput = () => { updateLineNumbers("projectCodeInput", "projectLineNumbers"); saveDraft(); };
  inputBox.oninput = saveDraft;
  const outEl = document.getElementById("projectConsoleOutput");
  outEl.textContent = solved ? "Project already completed ✓ — run again to revise." : "Build the project, then Run & Check.";
  outEl.classList.remove("console-error");
  const banner = document.getElementById("projectBanner");
  banner.style.display = "none";
  const hintBox = document.getElementById("projectHintBox");
  hintBox.hidden = true;
  const solutionBtn = document.getElementById("solutionProjectBtn");
  solutionBtn.textContent = "Show Solution";

  document.getElementById("runProjectBtn").onclick = async () => {
    saveDraft();
    outEl.textContent = "Running project…";
    outEl.classList.remove("console-error");
    const res = await runPythonCode(editor.value, inputBox.value);
    if (res.error) {
      outEl.textContent = (res.output ? res.output + "\n" : "") + res.error;
      outEl.classList.add("console-error");
      banner.className = "validation-banner fail";
      banner.textContent = "Error — fix one thing and run again.";
      banner.style.display = "block";
      return;
    }
    outEl.textContent = res.output || "(No output printed)";
    if (res.output.trim() === project.expectedOutput.trim()) {
      const already = userState.solvedProjects.includes(lesson.day);
      banner.className = "validation-banner pass";
      banner.textContent = already ? "Project correct again ✓" : "Mini project complete! +50 XP 🎉";
      banner.style.display = "block";
      if (!already) {
        userState.solvedProjects.push(lesson.day);
        userState.xp += 50;
        recordActivity(50);
        saveState();
        renderGoals(lesson, userState.completedDays.includes(lesson.day));
        refreshCompleteButton(lesson.day);
        document.getElementById("projectTitle").textContent += " ✓";
      }
    } else {
      banner.className = "validation-banner fail";
      banner.textContent = `Not yet. Expected output:\n${project.expectedOutput}\n\nYour output:\n${res.output.trim() || "(nothing)"}`;
      banner.style.display = "block";
    }
  };
  document.getElementById("hintProjectBtn").onclick = () => {
    hintBox.hidden = !hintBox.hidden;
    hintBox.textContent = "💡 Hint: " + project.hint;
  };
  solutionBtn.onclick = () => {
    if (!projectSolutionArmed && !userState.solvedProjects.includes(lesson.day)) {
      projectSolutionArmed = true;
      solutionBtn.textContent = "Tap again to reveal solution";
      hintBox.hidden = false;
      hintBox.textContent = "Try with the hint first — projects teach most when you struggle a little.";
      return;
    }
    editor.value = project.solution;
    updateLineNumbers("projectCodeInput", "projectLineNumbers");
    saveDraft();
  };
  document.getElementById("resetProjectBtn").onclick = () => {
    editor.value = project.starter;
    inputBox.value = project.inputValues || "";
    delete userState.drafts["project" + lesson.day];
    saveState();
    updateLineNumbers("projectCodeInput", "projectLineNumbers");
  };
}

// ----- Daily reminder (WhatsApp / calendar / browser) -----
function reminderMessage() {
  const day = nextIncompleteDay();
  return `Assalamu alaikum! Py-Aura reminder: today complete Day ${day} — ${SYLLABUS_TITLES[day - 1]}. Watch the video, solve the problems, vote in the poll. https://mwaseem121.github.io/py-aura-60-days/`;
}
function setupReminder() {
  const timeInput = document.getElementById("reminderTime");
  if (!timeInput || timeInput.dataset.ready) return;
  timeInput.dataset.ready = "1";
  const phoneInput = document.getElementById("reminderPhone");
  const status = document.getElementById("reminderStatus");
  timeInput.value = userState.reminder.time || "20:00";
  phoneInput.value = userState.reminder.phone || "";
  const showStatus = () => {
    status.textContent = `Reminder set for ${userState.reminder.time} daily. Next lesson: Day ${nextIncompleteDay()} — ${SYLLABUS_TITLES[nextIncompleteDay() - 1]}.`;
  };
  showStatus();
  document.getElementById("saveReminderBtn").onclick = () => {
    userState.reminder.time = timeInput.value || "20:00";
    userState.reminder.phone = phoneInput.value.replace(/[^0-9]/g, "");
    saveState(); showStatus();
    status.textContent += " Saved ✓";
  };
  document.getElementById("whatsappReminderBtn").onclick = () => {
    userState.reminder.time = timeInput.value || "20:00";
    userState.reminder.phone = phoneInput.value.replace(/[^0-9]/g, "");
    saveState();
    const text = encodeURIComponent(reminderMessage());
    const url = userState.reminder.phone
      ? `https://wa.me/${userState.reminder.phone}?text=${text}`
      : `https://wa.me/?text=${text}`;
    window.open(url, "_blank", "noopener");
  };
  document.getElementById("calendarReminderBtn").onclick = () => {
    const time = (timeInput.value || "20:00").replace(":", "") + "00";
    const today = todayKey(0).replace(/-/g, "");
    const ics = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Py-Aura//Reminder//EN", "BEGIN:VEVENT",
      `UID:pyaura-daily-${today}@mwaseem121.github.io`, `DTSTART:${today}T${time}`,
      "RRULE:FREQ=DAILY", "SUMMARY:Py-Aura — complete today's Python lesson",
      `DESCRIPTION:${reminderMessage()}`, "BEGIN:VALARM", "TRIGGER:PT0M", "ACTION:DISPLAY",
      "DESCRIPTION:Py-Aura lesson time", "END:VALARM", "END:VEVENT", "END:VCALENDAR"].join("\r\n");
    downloadText(ics, "pyaura-daily-reminder.ics", "text/calendar");
    status.textContent = "Calendar reminder downloaded — open it once to add the daily alarm to your phone calendar.";
  };
  document.getElementById("notifyReminderBtn").onclick = async () => {
    if (!("Notification" in window)) { status.textContent = "This browser does not support notifications."; return; }
    const permission = await Notification.requestPermission();
    status.textContent = permission === "granted"
      ? `Browser notification on for ${userState.reminder.time} while Py-Aura is open.`
      : "Notification permission was not granted.";
  };
}
function checkReminderTime() {
  if (!userState.reminder || !userState.reminder.time) return;
  const now = new Date();
  const hhmm = String(now.getHours()).padStart(2, "0") + ":" + String(now.getMinutes()).padStart(2, "0");
  if (hhmm !== userState.reminder.time || userState.reminder.notifiedDate === todayKey(0)) return;
  userState.reminder.notifiedDate = todayKey(0);
  saveState();
  if ("Notification" in window && Notification.permission === "granted") {
    new Notification("Py-Aura — lesson time", { body: reminderMessage() });
  }
  const status = document.getElementById("reminderStatus");
  if (status) status.textContent = "⏰ " + reminderMessage();
}

// ===== Bridge previews + registration =====
// Bridge: the end of Beginner previews Intermediate, and the end of
// Intermediate previews Advanced, so the next level feels familiar.
const BRIDGE_NOTES = {
  26: "🌉 Bridge to Intermediate: dictionary methods today become API/JSON data handling later.",
  27: "🌉 Bridge to Intermediate: comprehensions are the first step toward data processing.",
  28: "🌉 Bridge to Intermediate: nested data is exactly how API responses look.",
  29: "🌉 Bridge to Intermediate: cleaning data prepares you for CSV, JSON and databases.",
  30: "🌉 Beginner complete after today. Next: Py-Aura for Intermediate — functions first, then files, OOP and projects. You have already previewed its data skills.",
  56: "🌉 Bridge to Advanced: expense data becomes CSV/SQLite databases in Advanced.",
  57: "🌉 Bridge to Advanced: file-based storage prepares you for JSON and databases.",
  58: "🌉 Bridge to Advanced: API mini project previews HTTP/REST and security.",
  59: "🌉 Bridge to Advanced: capstone structure previews decorators, dataclasses and testing.",
  60: "🌉 Intermediate complete after today. Next: Py-Aura for Advanced — decorators, generators, SQLite, APIs, automation and AI-assisted apps. You have already previewed its project style.",
  86: "🌉 Bridge to Portfolio: AI-assisted building becomes your public portfolio evidence.",
  87: "🌉 Bridge to Portfolio: Git/GitHub is how employers will see this work.",
  88: "🌉 Bridge to Portfolio: deployment turns learning into a live link you can share.",
  89: "🌉 Bridge to Portfolio: polish today, present tomorrow.",
  90: "🎓 Final day: after this capstone, share your live app and GitHub on LinkedIn."
};
const _renderLevelBannerBase = renderLevelBanner;
renderLevelBanner = function(lesson) {
  _renderLevelBannerBase(lesson);
  const bridge = document.getElementById("bridgeBanner");
  if (!bridge) return;
  const note = BRIDGE_NOTES[lesson.day];
  bridge.hidden = !note;
  bridge.textContent = note || "";
};

// Registration counting: a static GitHub Pages site cannot count all users
// by itself. Set REGISTRATION_ENDPOINT to a form/backend URL (Google Form,
// Formspree, Supabase, etc.) and each registration is POSTed there as JSON,
// where the teacher can count total learners.
const REGISTRATION_ENDPOINT = "";
function setupRegistration() {
  const nameInput = document.getElementById("regName");
  if (!nameInput || nameInput.dataset.ready) return;
  nameInput.dataset.ready = "1";
  const contactInput = document.getElementById("regContact");
  const cityInput = document.getElementById("regCity");
  const levelInput = document.getElementById("regLevel");
  const status = document.getElementById("regStatus");
  const profile = userState.profile || {};
  nameInput.value = profile.name || "";
  contactInput.value = profile.contact || "";
  cityInput.value = profile.city || "";
  if (profile.level) levelInput.value = profile.level;
  const show = () => {
    status.textContent = userState.profile && userState.profile.name
      ? `Registered ✓ ${userState.profile.name} • ${userState.profile.level} • since ${userState.profile.registeredAt}. Your name will appear on your certificate.`
      : "Not registered yet — registration is free and takes 20 seconds.";
  };
  show();
  document.getElementById("registerBtn").onclick = async () => {
    const name = nameInput.value.trim();
    if (!name) { status.textContent = "Please write your full name first."; nameInput.focus(); return; }
    userState.profile = {
      name,
      contact: contactInput.value.trim(),
      city: cityInput.value.trim(),
      level: levelInput.value,
      registeredAt: (userState.profile && userState.profile.registeredAt) || todayKey(0)
    };
    if (!userState.studentName) userState.studentName = name;
    saveState(); show();
    if (REGISTRATION_ENDPOINT) {
      try {
        await fetch(REGISTRATION_ENDPOINT, {
          method: "POST", headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ app: "Py-Aura", ...userState.profile })
        });
        status.textContent += " Sent to teacher registration list ✓";
      } catch (e) {
        status.textContent += " Saved on this device; server send failed, will stay local.";
      }
    }
    openDay(nextIncompleteDay());
  };
  document.getElementById("exportRegBtn").onclick = () => {
    const p = userState.profile || {};
    const csv = "name,contact,city,level,registeredAt,daysCompleted,problemsSolved\n" +
      [p.name || "", p.contact || "", p.city || "", p.level || "", p.registeredAt || "",
       userState.completedDays.length, userState.solvedExercises.length]
        .map(v => `"${String(v).replace(/"/g, '""')}"`).join(",");
    downloadText(csv, "pyaura-registration.csv", "text/csv");
  };
}
const _renderDashboardBase = renderDashboard;
renderDashboard = function() {
  _renderDashboardBase();
  setupRegistration();
};

// ===== Modern app pattern: PWA install, offline, share =====
if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("sw.js").catch(() => {});
  });
}
let deferredInstallPrompt = null;
window.addEventListener("beforeinstallprompt", event => {
  event.preventDefault();
  deferredInstallPrompt = event;
  const btn = document.getElementById("installAppBtn");
  if (btn) btn.hidden = false;
});
function setupShare() {
  const shareBtn = document.getElementById("shareAppBtn");
  if (!shareBtn || shareBtn.dataset.ready) return;
  shareBtn.dataset.ready = "1";
  const url = "https://mwaseem121.github.io/py-aura-60-days/";
  const text = "Py-Aura — free 90-day Python course (Beginners / Intermediate / Advanced, 30 days each) with Urdu videos, 1080 problems and mini projects.";
  document.getElementById("installAppBtn").onclick = async () => {
    if (!deferredInstallPrompt) return;
    deferredInstallPrompt.prompt();
    await deferredInstallPrompt.userChoice;
    deferredInstallPrompt = null;
    document.getElementById("installAppBtn").hidden = true;
  };
  shareBtn.onclick = async () => {
    if (navigator.share) { try { await navigator.share({ title: "Py-Aura", text, url }); } catch (e) {} }
    else {
      try { await navigator.clipboard.writeText(text + " " + url); shareBtn.textContent = "Link copied ✓"; }
      catch (e) { window.open(url, "_blank", "noopener"); }
    }
  };
  document.getElementById("shareWhatsAppBtn").onclick = () =>
    window.open("https://wa.me/?text=" + encodeURIComponent(text + " " + url), "_blank", "noopener");
  document.getElementById("shareLinkedInBtn").onclick = () =>
    window.open("https://www.linkedin.com/sharing/share-offsite/?url=" + encodeURIComponent(url), "_blank", "noopener");
}
const _renderDashboardBase2 = renderDashboard;
renderDashboard = function() {
  _renderDashboardBase2();
  setupShare();
};
