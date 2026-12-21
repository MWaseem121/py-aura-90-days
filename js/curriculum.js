const PHASES = [
  { id: 1, title: "Phase 1 — Python Foundations", range: "Days 01–10", desc: "Learn core syntax, variables, data types, and write your first interactive programs." },
  { id: 2, title: "Phase 2 — Logic & Control Flow", range: "Days 11–20", desc: "Master decision making with conditionals and automate tasks with loops." },
  { id: 3, title: "Phase 3 — Data Structures", range: "Days 21–30", desc: "Organize and manipulate complex datasets using Lists, Tuples, Sets, and Dictionaries." },
  { id: 4, title: "Phase 4 — Intermediate Python", range: "Days 31–40", desc: "Write reusable modular functions, handle files safely, and debug errors." },
  { id: 5, title: "Phase 5 — Advanced Foundations (OOP & APIs)", range: "Days 41–50", desc: "Design object-oriented software and work with JSON and standard libraries." },
  { id: 6, title: "Phase 6 — Projects & Mastery", range: "Days 51–60", desc: "Build real-world capstone applications and earn your PyMaster Certification." }
];

const SYLLABUS_TITLES = [
  "Introduction & First Program", "print() and Comments", "Variables", "Data Types", "User Input",
  "Type Conversion", "Operators", "Strings", "String Methods", "Foundation Assessment",
  "Comparison Operators", "if Statements", "if-else", "elif and Nested Conditions", "Logical Operators",
  "for Loops", "while Loops", "break and continue", "Nested Loops", "Logic Challenge",
  "Lists", "List Methods", "Tuples", "Sets", "Dictionaries",
  "Dictionary Methods", "List Comprehensions", "Nested Data Structures", "Data Manipulation", "Data Structures Assessment",
  "Functions", "Parameters & Arguments", "Return Values", "Lambda Functions", "Scope",
  "Modules & Imports", "File Handling", "Exception Handling", "Debugging", "Intermediate Assessment",
  "Object-Oriented Programming", "Classes & Objects", "Constructors", "Inheritance", "Encapsulation",
  "Polymorphism", "Python Standard Libraries", "JSON & Data", "APIs & HTTP Basics", "OOP Assessment",
  "Project Planning", "Calculator Application", "Number Guessing Game", "Quiz Application", "Contact Book",
  "Expense Tracker", "File-Based Student Management", "API-Based Mini Project", "Final Capstone Project", "Final Exam & Certification"
];

const DETAILED_LESSONS = {
  1: {
    summary: "Welcome to Day 1 of PyMaster! Python is a readable, high-level programming language used in web development, AI, automation, and data science. Today you will write and execute your very first Python instructions using the built-in print() function.",
    exampleCode: `print("Hello, PyMaster!")
print("Day 1: Think in Code. Build with Python.")
print(2026)`,
    breakdown: [
      { code: 'print("Hello, PyMaster!")', desc: "Calls Python's built-in print() function to display text enclosed in quotation marks." },
      { code: 'print("Day 1: ...")', desc: "Each print() statement automatically outputs on a brand new line." },
      { code: 'print(2026)', desc: "Numbers do not need quotation marks when printed directly." }
    ],
    goals: [
      "Understand how the print() function outputs text and numbers",
      "Execute your first Python program in the built-in IDE",
      "Complete Easy, Medium, and Hard coding exercises",
      "Pass the Day 01 Knowledge Quiz"
    ],
    exercises: [
      {
        id: "d1_e1",
        level: "Easy",
        title: "Hello World Output",
        prompt: "Write a Python program that prints exactly: Hello, Python!",
        starter: `# Write your code below
`,
        hint: 'Use print("Hello, Python!") with exact capitalization and punctuation.',
        solution: `print("Hello, Python!")`,
        expectedOutput: "Hello, Python!"
      },
      {
        id: "d1_e2",
        level: "Medium",
        title: "Two-Line Motivation",
        prompt: "Print two lines:
Line 1: Learning Python
Line 2: Day 1 Complete",
        starter: `print("Learning Python")
# Print the second line below
`,
        hint: "Use two separate print() calls.",
        solution: `print("Learning Python")
print("Day 1 Complete")`,
        expectedOutput: "Learning Python
Day 1 Complete"
      },
      {
        id: "d1_e3",
        level: "Hard",
        title: "Banner Challenge",
        prompt: "Print a 3-line ASCII badge:
***
PY
***",
        starter: `# Create the 3-line badge
`,
        hint: "Call print() three times with '***', 'PY', and '***'.",
        solution: `print("***")
print("PY")
print("***")`,
        expectedOutput: "***
PY
***"
      }
    ],
    quiz: {
      question: "Which Python function is used to display output on the screen?",
      options: ["echo()", "console.log()", "print()", "display()"],
      answerIndex: 2
    }
  },
  2: {
    summary: "Comments let you leave human-readable notes inside your code that Python ignores during execution. Single-line comments start with the # symbol. You can also pass multiple items separated by commas into print().",
    exampleCode: `# This is a single-line comment
print("Python", "is", "awesome")
print("Score:", 100) # Inline comment`,
    breakdown: [
      { code: '# This is a single-line comment', desc: "Anything after # on that line is ignored by the Python interpreter." },
      { code: 'print("Python", "is", "awesome")', desc: "Commas inside print() automatically insert a single space between items." },
      { code: 'print("Score:", 100)', desc: "Combines text strings and integers cleanly in one output line." }
    ],
    goals: [
      "Write clear single-line comments using #",
      "Print multiple comma-separated values",
      "Solve all 3 coding levels",
      "Pass the Day 02 Knowledge Quiz"
    ],
    exercises: [
      {
        id: "d2_e1",
        level: "Easy",
        title: "Add a Comment & Print",
        prompt: "Add a comment on line 1, then print: Comments are ignored",
        starter: `# Add your comment here
`,
        hint: 'Write # My note on line 1, then print("Comments are ignored") on line 2.',
        solution: `# My note
print("Comments are ignored")`,
        expectedOutput: "Comments are ignored"
      },
      {
        id: "d2_e2",
        level: "Medium",
        title: "Comma-Separated Values",
        prompt: "Use a single print() statement with commas to output: Level 2 Unlocked",
        starter: `print("Level", 2, ...)
`,
        hint: 'Pass three arguments: "Level", 2, "Unlocked"',
        solution: `print("Level", 2, "Unlocked")`,
        expectedOutput: "Level 2 Unlocked"
      },
      {
        id: "d2_e3",
        level: "Hard",
        title: "Custom Separator",
        prompt: "Print 2026-11-15 using print(2026, 11, 15, sep='-')",
        starter: `# Use the sep parameter inside print()
`,
        hint: "print(2026, 11, 15, sep='-')",
        solution: `print(2026, 11, 15, sep='-')`,
        expectedOutput: "2026-11-15"
      }
    ],
    quiz: {
      question: "Which symbol begins a single-line comment in Python?",
      options: ["//", "/*", "#", "--"],
      answerIndex: 2
    }
  },
  3: {
    summary: "Variables act as labeled containers that store data in memory. In Python, you create a variable simply by assigning a value using the = operator—no explicit type declaration is required.",
    exampleCode: `student_name = "Waseem"
course_days = 60
is_active = True
print(student_name, "is on a", course_days, "day journey")`,
    breakdown: [
      { code: 'student_name = "Waseem"', desc: "Creates a string variable named student_name using snake_case naming." },
      { code: 'course_days = 60', desc: "Stores the integer 60 in course_days." },
      { code: 'is_active = True', desc: "Stores a Boolean value (True or False)." }
    ],
    goals: [
      "Create variables following Python snake_case naming rules",
      "Update variable values dynamically",
      "Combine variables inside print() statements"
    ],
    exercises: [
      {
        id: "d3_e1",
        level: "Easy",
        title: "Store & Print Language",
        prompt: "Create a variable named language with value 'Python' and print it.",
        starter: `language = ""
`,
        hint: 'Set language = "Python" and call print(language).',
        solution: `language = "Python"
print(language)`,
        expectedOutput: "Python"
      },
      {
        id: "d3_e2",
        level: "Medium",
        title: "Variable Reassignment",
        prompt: "Set score = 10, then update score = 25, and print score.",
        starter: `score = 10
# Update score below
`,
        hint: "Assign score = 25 on the next line, then print(score).",
        solution: `score = 10
score = 25
print(score)`,
        expectedOutput: "25"
      },
      {
        id: "d3_e3",
        level: "Hard",
        title: "Swap Two Variables",
        prompt: "Given a = 5 and b = 9, swap their values and print a and b on one line (Output: 9 5).",
        starter: `a = 5
b = 9
# Swap a and b

print(a, b)`,
        hint: "In Python you can swap in one line: a, b = b, a",
        solution: `a = 5
b = 9
a, b = b, a
print(a, b)`,
        expectedOutput: "9 5"
      }
    ],
    quiz: {
      question: "Which variable name is invalid in Python?",
      options: ["user_age", "_score", "2nd_player", "totalAmount"],
      answerIndex: 2
    }
  }
};

function getLessonForDay(dayNumber) {
  if (DETAILED_LESSONS[dayNumber]) {
    return {
      day: dayNumber,
      title: SYLLABUS_TITLES[dayNumber - 1],
      phase: PHASES[Math.floor((dayNumber - 1) / 10)],
      ...DETAILED_LESSONS[dayNumber]
    };
  }

  const title = SYLLABUS_TITLES[dayNumber - 1];
  const phase = PHASES[Math.floor((dayNumber - 1) / 10)];

  return {
    day: dayNumber,
    title: title,
    phase: phase,
    summary: `Welcome to Day ${String(dayNumber).padStart(2, '0')}: ${title}. In this module of ${phase.title}, you will master how "${title}" works in Python through structured hands-on coding exercises and immediate output validation.`,
    exampleCode: `# Day ${String(dayNumber).padStart(2, '0')} — ${title}
topic = "${title}"
day = ${dayNumber}
print(f"Mastering Day {day}: {topic}")`,
    breakdown: [
      { code: `topic = "${title}"`, desc: `Stores today's core concept (${title}) in a descriptive string variable.` },
      { code: `day = ${dayNumber}`, desc: "Tracks your current milestone number in the 60-day curriculum." },
      { code: `print(f"Mastering Day {day}: {topic}")`, desc: "Uses an f-string to format variables cleanly into readable output." }
    ],
    goals: [
      `Read and understand the core rules of ${title}`,
      "Analyze the line-by-line code example",
      "Solve the Easy, Medium, and Hard coding exercises",
      `Pass the Day ${String(dayNumber).padStart(2, '0')} Knowledge Check`
    ],
    exercises: [
      {
        id: `d${dayNumber}_e1`,
        level: "Easy",
        title: `${title} — Warmup`,
        prompt: `Print the exact confirmation message: Day ${dayNumber} Ready`,
        starter: `# Write your Python solution below
`,
        hint: `Use print("Day ${dayNumber} Ready")`,
        solution: `print("Day ${dayNumber} Ready")`,
        expectedOutput: `Day ${dayNumber} Ready`
      },
      {
        id: `d${dayNumber}_e2`,
        level: "Medium",
        title: `${title} — Applied Logic`,
        prompt: `Create a variable x = ${dayNumber * 2} and print x + 10.`,
        starter: `x = ${dayNumber * 2}
# Print x + 10 below
`,
        hint: "Use print(x + 10)",
        solution: `x = ${dayNumber * 2}
print(x + 10)`,
        expectedOutput: `${dayNumber * 2 + 10}`
      },
      {
        id: `d${dayNumber}_e3`,
        level: "Hard",
        title: `${title} — Mastery Challenge`,
        prompt: `Write a loop or expression that prints the numbers 1, 2, and 3 on separate lines.`,
        starter: `# Output 1, 2, 3 on separate lines
`,
        hint: "Use for i in range(1, 4): print(i)",
        solution: `for i in range(1, 4):
    print(i)`,
        expectedOutput: "1
2
3"
      }
    ],
    quiz: {
      question: `What is the key focus of Day ${String(dayNumber).padStart(2, '0')} in PyMaster?`,
      options: [title, "HTML Styling", "SQL Database Joins", "CSS Flexbox"],
      answerIndex: 0
    }
  };
}
