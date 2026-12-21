// Py-Aura curriculum — 60 real lessons.
// Every day: Urdu + English summary, a video segment, an example,
// key points, three checked problems (Easy / Medium / Hard) and a quiz.
// Videos are embedded from their official YouTube uploads and credited in the UI.
const VIDEO_URDU = { id: "yG4ACOKft_A", title: "Complete Python Course in Urdu — CodePulse", lang: "Urdu" };
const VIDEO_ENGLISH = { id: "eWRfhZUzrAc", title: "Python for Beginners — Full Course (freeCodeCamp.org)", lang: "English" };

const PHASES = [
  { id: 1, title: "Phase 1 — Python Foundations", urdu: "بنیاد", range: "Days 01–10", desc: "Core syntax, variables, data types, input and strings — write your first real programs." },
  { id: 2, title: "Phase 2 — Logic & Control Flow", urdu: "منطق اور فیصلے", range: "Days 11–20", desc: "Decision making with conditionals and automation with loops." },
  { id: 3, title: "Phase 3 — Data Structures", urdu: "ڈیٹا کی تنظیم", range: "Days 21–30", desc: "Lists, tuples, sets and dictionaries for real data." },
  { id: 4, title: "Phase 4 — Intermediate Python", urdu: "درمیانی درجہ", range: "Days 31–40", desc: "Reusable functions, modules, files, errors and debugging." },
  { id: 5, title: "Phase 5 — OOP, JSON & APIs", urdu: "آبجیکٹ اور ڈیٹا", range: "Days 41–50", desc: "Classes and objects, the standard library, JSON and how APIs work." },
  { id: 6, title: "Phase 6 — Projects & Mastery", urdu: "پروجیکٹس", range: "Days 51–60", desc: "Build complete applications and finish with a capstone and final exam." }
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

// s = English summary, u = Urdu summary, v = video start (seconds, Urdu video),
// ex = example code, p = key points, e = exercises, q = quiz
// exercise: [level, title, problem, starter, hint, solution, expectedOutput, inputValues?]
const LESSONS = {
1:{s:"Python is a readable language used for web apps, automation, data and AI. Your first tool is print(), which shows output on the screen.",u:"Python ایک آسان اور واضح زبان ہے۔ پہلا قدم print() ہے، جو نتیجہ اسکرین پر دکھاتا ہے۔",v:0,
ex:`print("Assalamu alaikum, Py-Aura!")
print("Day 1: Think in Code")
print(2026)`,
p:["Text goes inside quotation marks: print(\"Hello\")","Numbers need no quotes: print(2026)","Each print() starts a new line"],
e:[["Easy","Hello, Python!","Print exactly: Hello, Python!","# Write your code below\n","Use print() with the exact text in quotes.",`print("Hello, Python!")`,"Hello, Python!"],
["Medium","Two lines","Print two lines:\nLearning Python\nDay 1 Complete","print(\"Learning Python\")\n# second line here\n","Use two print() calls.",`print("Learning Python")
print("Day 1 Complete")`,"Learning Python\nDay 1 Complete"],
["Hard","Badge","Print this 3-line badge:\n***\nPY\n***","# three print() calls\n","One print() per line.",`print("***")
print("PY")
print("***")`,"***\nPY\n***"]],
q:["Which function shows output on the screen?",["echo()","print()","show()","console.log()"],1]},
2:{s:"Comments start with # and are ignored by Python — they explain code to humans. print() can take several values separated by commas, and sep controls what goes between them.",u:"Comment # سے شروع ہوتا ہے اور Python اسے نظر انداز کرتا ہے۔ print() میں کاما سے کئی چیزیں ایک ساتھ چھپ سکتی ہیں۔",v:0,
ex:`# This is a comment
print("Python", "is", "fun")
print(2026, 12, 21, sep="-")`,
p:["# starts a comment","Commas in print() add a space automatically","sep=\"-\" changes the separator"],
e:[["Easy","Comment + print","Write a comment on line 1, then print: Comments are ignored","# your comment\n","Comment first, then print().",`# My first note
print("Comments are ignored")`,"Comments are ignored"],
["Medium","Comma values","In ONE print() with commas, print: Level 2 Unlocked","print(\"Level\", 2, ...)\n","Three values: \"Level\", 2, \"Unlocked\".",`print("Level", 2, "Unlocked")`,"Level 2 Unlocked"],
["Hard","Date with sep","Print 2026-12-21 using print() with sep.","# use sep\n","print(2026, 12, 21, sep=\"-\")",`print(2026, 12, 21, sep="-")`,"2026-12-21"]],
q:["Which symbol starts a comment in Python?",["//","#","/*","--"],1]},
3:{s:"A variable is a named box that stores a value. Use snake_case names, assign with =, and reuse the value anywhere.",u:"Variable ایک نام والا ڈبہ ہے جس میں قدر محفوظ ہوتی ہے۔ = سے قدر دی جاتی ہے اور نام چھوٹے حروف میں لکھا جاتا ہے۔",v:0,
ex:`student_name = "Waseem"
course_days = 60
print(student_name, "has", course_days, "days")`,
p:["name = value creates a variable","Use snake_case: student_name","A variable can be reassigned to a new value"],
e:[["Easy","Store a language","Create language = \"Python\" and print it.","language = \"\"\n","Set the value, then print(language).",`language = "Python"
print(language)`,"Python"],
["Medium","Update a score","Set score = 10, then update it to 25, and print score.","score = 10\n# update here\n","Assign score = 25 before printing.",`score = 10
score = 25
print(score)`,"25"],
["Hard","Swap values","a = 5 and b = 9. Swap them and print a and b on one line: 9 5","a = 5\nb = 9\n# swap here\nprint(a, b)\n","Python swap: a, b = b, a",`a = 5
b = 9
a, b = b, a
print(a, b)`,"9 5"]],
q:["Which variable name is INVALID?",["user_age","_score","2nd_player","total_marks"],2]},
4:{s:"Every value has a type: str (text), int (whole number), float (decimal) and bool (True/False). type() tells you the type.",u:"ہر قدر کی ایک قسم ہوتی ہے: متن، عدد، اعشاریہ یا True/False۔ type() قسم بتاتا ہے۔",v:0,
ex:`name = "Ali"
age = 20
height = 5.8
is_student = True
print(type(age))
print(type(name))`,
p:["str = text in quotes","int = whole number, float = decimal","bool is only True or False"],
e:[["Easy","Type of a number","Print the type of 42. Expected: <class 'int'>","# print the type\n","print(type(42))",`print(type(42))`,"<class 'int'>"],
["Medium","Types together","Print type of \"Python\" and type of 3.5, each on its own line.","# two print() calls\n","type(\"Python\") and type(3.5).",`print(type("Python"))
print(type(3.5))`,"<class 'str'>\n<class 'float'>"],
["Hard","Bool check","Create passed = True and print: Passed: True using the variable.","passed = True\n# print here\n","print(\"Passed:\", passed)",`passed = True
print("Passed:", passed)`,"Passed: True"]],
q:["What is the type of 3.5?",["int","str","float","bool"],2]},
5:{s:"input() asks the user a question and always returns text (str). In Py-Aura, type test values in the Input box — one value per line — before running.",u:"input() صارف سے جواب لیتا ہے اور ہمیشہ متن واپس کرتا ہے۔ یہاں Input خانے میں ایک لائن میں ایک قدر لکھیں۔",v:148,
ex:`name = input("Your name: ")
print("Assalamu alaikum,", name)`,
p:["input(\"prompt\") waits for the user's answer","The answer is always a string","Convert with int() before maths"],
e:[["Easy","Greet by name","Read a name with input() and print: Assalamu alaikum, Ali\n(Test input: Ali)","name = input(\"Your name: \")\n# print greeting\n","print(\"Assalamu alaikum,\", name)",`name = input("Your name: ")
print("Assalamu alaikum,", name)`,"Assalamu alaikum, Ali","Ali"],
["Medium","City line","Read a city and print: I live in Multan\n(Test input: Multan)","city = input(\"City: \")\n","Combine text and variable.",`city = input("City: ")
print("I live in", city)`,"I live in Multan","Multan"],
["Hard","Two answers","Read a name and a course, then print: Ali is learning Python\n(Test inputs: Ali, Python)","name = input(\"Name: \")\ncourse = input(\"Course: \")\n","Two input() calls, one print().",`name = input("Name: ")
course = input("Course: ")
print(name, "is learning", course)`,"Ali is learning Python","Ali\nPython"]],
q:["input() always returns which type?",["int","float","str","bool"],2]},
6:{s:"Type conversion changes one type into another: int(\"5\") is 5, float(\"2.5\") is 2.5, str(10) is \"10\". This is essential after input().",u:"قسم بدلنے کو type conversion کہتے ہیں۔ input() کے بعد حساب کے لیے int() ضروری ہے۔",v:148,
ex:`age_text = "20"
age = int(age_text)
print(age + 1)
print(float("2.5") * 2)`,
p:["int(\"5\") → 5","float(\"2.5\") → 2.5","str(10) → \"10\" for joining text"],
e:[["Easy","Text to number","Convert \"15\" to int, add 5, print the result: 20","# convert and print\n","int(\"15\") + 5",`print(int("15") + 5)`,"20"],
["Medium","Age next year","Read age with input(), convert to int, print age + 1.\n(Test input: 20)","age = int(input(\"Age: \"))\n","Print age + 1.",`age = int(input("Age: "))
print(age + 1)`,"21","20"],
["Hard","Price with tax","price = \"1000\". Convert to float, add 10% tax, print: 1100.0","price = \"1000\"\n","float(price) * 1.10",`price = "1000"
total = float(price) * 1.10
print(total)`,"1100.0"]],
q:["What does int(\"7\") + 3 give?",["\"73\"","10","Error","7.3"],1]},
7:{s:"Operators do maths and comparisons: + - * / for division, // for whole-number division, % for remainder, ** for power.",u:"Operators حساب کرتے ہیں: جمع، تفریق، ضرب، تقسیم، باقی % اور طاقت **۔",v:0,
ex:`print(10 + 3)
print(10 // 3)
print(10 % 3)
print(2 ** 3)`,
p:["/ gives a float: 10 / 4 = 2.5","// drops the decimal part","% gives the remainder"],
e:[["Easy","Simple maths","Print 12 * 4.","# print the answer\n","print(12 * 4)",`print(12 * 4)`,"48"],
["Medium","Remainder","A class of 29 students sits in rows of 5. Print how many students are left over (29 % 5).","students = 29\n# print remainder\n","Use % operator.",`students = 29
print(students % 5)`,"4"],
["Hard","Average marks","marks are 80, 90 and 100. Print their average: 90.0","# add, then divide by 3\n","(80 + 90 + 100) / 3",`print((80 + 90 + 100) / 3)`,"90.0"]],
q:["What is 17 % 5?",["3","2","3.4","12"],1]},
8:{s:"Strings are text. Join them with +, repeat with *, and build clean sentences with f-strings: f\"Hello {name}\". Indexing starts at 0.",u:"String متن ہے۔ f-string سے جملہ آسانی سے بنتا ہے اور گنتی صفر سے شروع ہوتی ہے۔",v:148,
ex:`name = "Fatima"
course = "Python"
print(f"{name} is learning {course}")
word = "Py-Aura"
print(word[0], word[-1], len(word))`,
p:["f\"...{variable}...\" inserts values","word[0] is the first letter","len() counts characters"],
e:[["Easy","f-string intro","name = \"Ali\", age = 20. Print with an f-string: Ali is 20 years old","name = \"Ali\"\nage = 20\n","f\"{name} is {age} years old\"",`name = "Ali"
age = 20
print(f"{name} is {age} years old")`,"Ali is 20 years old"],
["Medium","First and last","word = \"Python\". Print its first and last letters on one line: P n","word = \"Python\"\n","word[0] and word[-1].",`word = "Python"
print(word[0], word[-1])`,"P n"],
["Hard","Repeat a pattern","Print \"Py-\" repeated 3 times, then \"Aura\": Py-Py-Py-Aura","# use * to repeat\n","\"Py-\" * 3 + \"Aura\"",`print("Py-" * 3 + "Aura")`,"Py-Py-Py-Aura"]],
q:["In \"Python\", what is word[1]?",["P","y","t","Error"],1]},
9:{s:"String methods clean and change text: .upper(), .lower(), .strip(), .replace(), .split() and .title().",u:"String methods متن کو صاف اور تبدیل کرتے ہیں، جیسے بڑے حروف، خالی جگہ ختم کرنا اور لفظ بدلنا۔",v:148,
ex:`text = "  python is fun  "
print(text.strip().title())
print("I love Java".replace("Java", "Python"))
print("a,b,c".split(","))`,
p:[".strip() removes outer spaces",".replace(old, new) swaps text",".split(\",\") makes a list"],
e:[["Easy","Shout it","Print \"python\" in upper case.","# use a method\n","\"python\".upper()",`print("python".upper())`,"PYTHON"],
["Medium","Clean a name","name = \"  waseem mukhtar  \". Print it stripped and title-cased: Waseem Mukhtar","name = \"  waseem mukhtar  \"\n","name.strip().title()",`name = "  waseem mukhtar  "
print(name.strip().title())`,"Waseem Mukhtar"],
["Hard","Count words","sentence = \"Python is easy to learn\". Print the number of words: 5","sentence = \"Python is easy to learn\"\n","len(sentence.split())",`sentence = "Python is easy to learn"
print(len(sentence.split()))`,"5"]],
q:["Which method removes spaces from both ends?",[".clean()",".strip()",".trim()",".cut()"],1]},
10:{s:"Foundation check: variables, input, conversion, operators and f-strings together in small real programs.",u:"بنیاد کی جانچ: variable، input، conversion اور f-string ملا کر چھوٹے پروگرام بنائیں۔",v:148,
ex:`item = "Notebook"
price = 250
qty = 3
print(f"{qty} x {item} = Rs {price * qty}")`,
p:["Combine everything from Days 1–9","Convert input before maths","f-strings make output readable"],
e:[["Easy","Bill line","item = \"Pen\", price = 50, qty = 4. Print: 4 x Pen = Rs 200","item = \"Pen\"\nprice = 50\nqty = 4\n","Use an f-string with price * qty.",`item = "Pen"
price = 50
qty = 4
print(f"{qty} x {item} = Rs {price * qty}")`,"4 x Pen = Rs 200"],
["Medium","Marks percentage","Read obtained marks with input() (out of 100) and print: Percentage: 85%\n(Test input: 85)","marks = int(input(\"Marks: \"))\n","f-string with marks.",`marks = int(input("Marks: "))
print(f"Percentage: {marks}%")`,"Percentage: 85%","85"],
["Hard","Temperature","celsius = 30. Convert to Fahrenheit (C * 9/5 + 32) and print: 86.0","celsius = 30\n","celsius * 9 / 5 + 32",`celsius = 30
print(celsius * 9 / 5 + 32)`,"86.0"]],
q:["Which line correctly reads a number for maths?",["age = input()","age = int(input())","age = str(input())","age = print(input())"],1]}
};

Object.assign(LESSONS, {
11:{s:"Comparison operators ask questions and answer True or False: == equal, != not equal, > < >= <=.",u:"موازنہ والے operators سوال پوچھتے ہیں اور جواب True یا False دیتے ہیں۔",v:291,
ex:`marks = 75
print(marks >= 50)
print(marks == 100)
print(marks != 0)`,
p:["== compares, = assigns — do not mix them","Result is always True or False",">= means greater than or equal"],
e:[["Easy","Adult check","age = 18. Print age >= 18.","age = 18\n","Print the comparison.",`age = 18
print(age >= 18)`,"True"],
["Medium","Pass or not","marks = 40. Print marks >= 50, then marks < 50, each on its own line.","marks = 40\n","Two comparisons.",`marks = 40
print(marks >= 50)
print(marks < 50)`,"False\nTrue"],
["Hard","Equal strings","city = \"Multan\". Print city == \"Multan\" and city != \"Lahore\" on separate lines.","city = \"Multan\"\n","Text comparison is case-sensitive.",`city = "Multan"
print(city == "Multan")
print(city != "Lahore")`,"True\nTrue"]],
q:["Which operator checks equality?",["=","==","=>","equals"],1]},
12:{s:"An if statement runs its indented block only when the condition is True. Indentation (4 spaces) is part of Python syntax.",u:"if کا block صرف تب چلتا ہے جب شرط درست ہو۔ اندر والی لائنوں سے پہلے چار spaces ضروری ہیں۔",v:291,
ex:`marks = 80
if marks >= 50:
    print("You passed")
print("Result checked")`,
p:["End the if line with a colon :","Indent the block with 4 spaces","Code outside the block always runs"],
e:[["Easy","Pass message","marks = 65. If marks >= 50, print: Pass","marks = 65\n# if here\n","if marks >= 50: then indented print.",`marks = 65
if marks >= 50:
    print("Pass")`,"Pass"],
["Medium","Discount","total = 1200. If total > 1000, print: Discount applied","total = 1200\n","Condition total > 1000.",`total = 1200
if total > 1000:
    print("Discount applied")`,"Discount applied"],
["Hard","Even check","number = 14. If number % 2 == 0, print: Even number","number = 14\n","Remainder 0 means even.",`number = 14
if number % 2 == 0:
    print("Even number")`,"Even number"]],
q:["What must end an if line?",[";","{",":","."],2]},
13:{s:"if-else chooses between two paths: the if block when True, otherwise the else block. Exactly one of them runs.",u:"if-else دو راستوں میں سے ایک چنتا ہے۔ شرط درست ہو تو پہلا، ورنہ دوسرا block چلتا ہے۔",v:291,
ex:`age = 16
if age >= 18:
    print("Adult")
else:
    print("Minor")`,
p:["else needs no condition","Only one branch runs","Both blocks are indented"],
e:[["Easy","Pass or fail","marks = 35. Print Pass if marks >= 50, otherwise Fail.","marks = 35\n","if / else with print in each.",`marks = 35
if marks >= 50:
    print("Pass")
else:
    print("Fail")`,"Fail"],
["Medium","Even or odd","number = 7. Print Even or Odd correctly.","number = 7\n","number % 2 == 0 means even.",`number = 7
if number % 2 == 0:
    print("Even")
else:
    print("Odd")`,"Odd"],
["Hard","Login check","password = \"python123\". If it equals \"python123\", print Welcome, otherwise Wrong password.","password = \"python123\"\n","Compare with ==.",`password = "python123"
if password == "python123":
    print("Welcome")
else:
    print("Wrong password")`,"Welcome"]],
q:["When does the else block run?",["Always","When the if condition is False","When the if condition is True","Never"],1]},
14:{s:"elif checks more conditions in order — perfect for grades. Nested if means an if inside another if.",u:"elif کئی شرطیں ترتیب سے جانچتا ہے، جیسے گریڈ۔ ایک if کے اندر دوسرا if بھی ہو سکتا ہے۔",v:291,
ex:`marks = 82
if marks >= 90:
    print("A")
elif marks >= 75:
    print("B")
elif marks >= 50:
    print("C")
else:
    print("Fail")`,
p:["Conditions are checked top to bottom","First True branch wins","Order matters: highest first for grades"],
e:[["Easy","Grade B","marks = 82. Print A for 90+, B for 75+, C for 50+, else Fail.","marks = 82\n","if / elif / elif / else.",`marks = 82
if marks >= 90:
    print("A")
elif marks >= 75:
    print("B")
elif marks >= 50:
    print("C")
else:
    print("Fail")`,"B"],
["Medium","Weather","temp = 38. Print Hot if 35+, Warm if 25+, else Cool.","temp = 38\n","Check highest first.",`temp = 38
if temp >= 35:
    print("Hot")
elif temp >= 25:
    print("Warm")
else:
    print("Cool")`,"Hot"],
["Hard","Nested check","age = 20, has_id = True. If age >= 18 and inside it has_id, print: Entry allowed. Otherwise print: Entry denied (one else is enough at the outer level, and print denied also when no ID).","age = 20\nhas_id = True\n","Nested if inside if, else for both failures: use if age>=18 and has_id for simplicity is also accepted by output.",`age = 20
has_id = True
if age >= 18:
    if has_id:
        print("Entry allowed")
    else:
        print("Entry denied")
else:
    print("Entry denied")`,"Entry allowed"]],
q:["How many elif branches can run in one chain?",["All of them","At most one","Two","None"],1]},
15:{s:"Logical operators combine conditions: and (both True), or (at least one True), not (reverse).",u:"and میں دونوں شرطیں، or میں کوئی ایک شرط درست ہونا کافی ہے، not نتیجہ الٹ دیتا ہے۔",v:291,
ex:`age = 22
has_degree = True
print(age >= 18 and has_degree)
print(age < 18 or has_degree)
print(not has_degree)`,
p:["and needs both sides True","or needs one side True","not True is False"],
e:[["Easy","Both true","x = 10. Print x > 5 and x < 20.","x = 10\n","Combine with and.",`x = 10
print(x > 5 and x < 20)`,"True"],
["Medium","Weekend","day = \"Sunday\". If day is Saturday or Sunday, print: Weekend. Else print: Weekday.","day = \"Sunday\"\n","day == \"Saturday\" or day == \"Sunday\"",`day = "Sunday"
if day == "Saturday" or day == "Sunday":
    print("Weekend")
else:
    print("Weekday")`,"Weekend"],
["Hard","Eligible","age = 19, marks = 70. If age >= 18 and marks >= 60, print Eligible, else Not eligible.","age = 19\nmarks = 70\n","Both conditions with and.",`age = 19
marks = 70
if age >= 18 and marks >= 60:
    print("Eligible")
else:
    print("Not eligible")`,"Eligible"]],
q:["True and False gives?",["True","False","Error","None"],1]},
16:{s:"A for loop repeats for each item in a sequence. range(1, 6) gives 1 to 5 — the end value is not included.",u:"for loop ہر چیز کے لیے دہراتا ہے۔ range(1, 6) میں 1 سے 5 تک آتا ہے، 6 شامل نہیں۔",v:291,
ex:`for day in range(1, 4):
    print("Day", day)
for letter in "Py":
    print(letter)`,
p:["range(start, stop) excludes stop","Loop variable changes each round","Indent the loop body"],
e:[["Easy","Count 1 to 3","Use a for loop to print 1, 2, 3 on separate lines.","# for loop here\n","range(1, 4)",`for i in range(1, 4):
    print(i)`,"1\n2\n3"],
["Medium","Table of 5","Print the table: 5 x 1 = 5 up to 5 x 3 = 15 (three lines).","# loop 1 to 3\n","f-string inside the loop.",`for i in range(1, 4):
    print(f"5 x {i} = {5 * i}")`,"5 x 1 = 5\n5 x 2 = 10\n5 x 3 = 15"],
["Hard","Sum 1 to 10","Use a loop to add numbers 1 to 10 and print the total: 55","total = 0\n# loop here\nprint(total)\n","total += i inside the loop.",`total = 0
for i in range(1, 11):
    total += i
print(total)`,"55"]],
q:["range(2, 5) produces?",["2,3,4,5","2,3,4","1,2,3,4","5,4,3,2"],1]},
17:{s:"A while loop repeats while its condition stays True. Always change something inside, or the loop never ends.",u:"while loop تب تک چلتا ہے جب شرط درست رہے۔ اندر قدر بدلنا ضروری ہے ورنہ loop رکتا نہیں۔",v:291,
ex:`count = 3
while count > 0:
    print(count)
    count -= 1
print("Go!")`,
p:["Check condition before each round","Update the variable inside","count -= 1 means count = count - 1"],
e:[["Easy","Countdown","Use while to print 3, 2, 1 on separate lines.","count = 3\n# while here\n","while count > 0 with count -= 1.",`count = 3
while count > 0:
    print(count)
    count -= 1`,"3\n2\n1"],
["Medium","Double until big","n = 1. While n < 20, double n (n *= 2). Then print n: 32","n = 1\n# while here\nprint(n)\n","Loop while n < 20.",`n = 1
while n < 20:
    n *= 2
print(n)`,"32"],
["Hard","Sum with while","Add numbers 1 to 5 using while and print total: 15","total = 0\ni = 1\n# while here\nprint(total)\n","while i <= 5: total += i; i += 1",`total = 0
i = 1
while i <= 5:
    total += i
    i += 1
print(total)`,"15"]],
q:["A while loop stops when?",["After 10 rounds","Its condition becomes False","Python gets tired","It never stops"],1]},
18:{s:"break exits a loop immediately. continue skips the rest of this round and moves to the next one.",u:"break loop فوراً ختم کرتا ہے، continue اس چکر کو چھوڑ کر اگلے پر جاتا ہے۔",v:291,
ex:`for i in range(1, 8):
    if i == 4:
        continue
    if i == 6:
        break
    print(i)`,
p:["break = stop the whole loop","continue = skip this round only","Both work in for and while"],
e:[["Easy","Stop at 3","Loop i from 1 to 10, print i, but break when i == 3 (after printing? print first, then break). Output: 1 2 3 on separate lines.","# loop here\n","Print, then if i == 3: break",`for i in range(1, 11):
    print(i)
    if i == 3:
        break`,"1\n2\n3"],
["Medium","Skip evens","Loop 1 to 6 and print only odd numbers using continue.","# loop here\n","if i % 2 == 0: continue",`for i in range(1, 7):
    if i % 2 == 0:
        continue
    print(i)`,"1\n3\n5"],
["Hard","Find first multiple","Loop 1 to 50, find the first number divisible by both 3 and 7, print it and break: 21","# loop here\n","i % 3 == 0 and i % 7 == 0",`for i in range(1, 51):
    if i % 3 == 0 and i % 7 == 0:
        print(i)
        break`,"21"]],
q:["continue does what?",["Ends the program","Skips to the next loop round","Repeats the same round","Prints the value"],1]},
19:{s:"A nested loop is a loop inside a loop — the inner loop completes fully for every outer round. Useful for patterns and tables.",u:"ایک loop کے اندر دوسرا loop ہو تو اندر والا ہر بار مکمل چلتا ہے۔ یہ pattern بنانے میں کام آتا ہے۔",v:291,
ex:`for row in range(1, 4):
    line = ""
    for col in range(row):
        line += "*"
    print(line)`,
p:["Inner loop runs fully each outer round","Build a string, then print it","Total rounds = outer x inner"],
e:[["Easy","Star triangle","Print:\n*\n**\n***","# nested loops\n","Outer 1..3, inner adds stars.",`for row in range(1, 4):
    line = ""
    for col in range(row):
        line += "*"
    print(line)`,"*\n**\n***"],
["Medium","Pairs","For a in [1,2] and b in [10,20], print a + b each on its own line: 11, 21, 12, 22","# nested loops\n","Outer a, inner b.",`for a in [1, 2]:
    for b in [10, 20]:
        print(a + b)`,"11\n21\n12\n22"],
["Hard","Number grid","Print a 3x3 grid of the row number:\n111\n222\n333","# nested loops\n","Build line = str(row) * 3 or inner loop.",`for row in range(1, 4):
    line = ""
    for col in range(3):
        line += str(row)
    print(line)`,"111\n222\n333"]],
q:["Outer loop 3 rounds, inner loop 4 rounds: inner body runs how many times?",["7","12","4","3"],1]},
20:{s:"Logic challenge day: combine conditions, loops and operators. FizzBuzz is the classic interview problem.",u:"آج منطق کی مشق ہے: شرطیں، loop اور operators ملا کر مسئلہ حل کریں۔",v:291,
ex:`for i in range(1, 16):
    if i % 15 == 0:
        print("FizzBuzz")
    elif i % 3 == 0:
        print("Fizz")
    elif i % 5 == 0:
        print("Buzz")
    else:
        print(i)`,
p:["Check the combined case (15) first","elif order prevents double printing","% tells divisibility"],
e:[["Easy","Fizz only","Loop 1 to 6: print Fizz for multiples of 3, otherwise the number.","# loop here\n","if i % 3 == 0.",`for i in range(1, 7):
    if i % 3 == 0:
        print("Fizz")
    else:
        print(i)`,"1\n2\nFizz\n4\n5\nFizz"],
["Medium","FizzBuzz 1–10","Print FizzBuzz/Fizz/Buzz/number for 1 to 10.","# loop here\n","Check % 15 first.",`for i in range(1, 11):
    if i % 15 == 0:
        print("FizzBuzz")
    elif i % 3 == 0:
        print("Fizz")
    elif i % 5 == 0:
        print("Buzz")
    else:
        print(i)`,"1\n2\nFizz\n4\nBuzz\nFizz\n7\n8\nFizz\nBuzz"],
["Hard","Count evens and odds","Loop 1 to 20, count evens and odds, print: Evens: 10, Odds: 10 (two lines: Evens: 10 then Odds: 10)","evens = 0\nodds = 0\n# loop here\n","if i % 2 == 0: evens += 1 else odds += 1",`evens = 0
odds = 0
for i in range(1, 21):
    if i % 2 == 0:
        evens += 1
    else:
        odds += 1
print("Evens:", evens)
print("Odds:", odds)`,"Evens: 10\nOdds: 10"]],
q:["In FizzBuzz, why check % 15 before % 3?",["It is faster","Multiples of 15 are also multiples of 3, so they would print Fizz only","Python requires it","No reason"],1]}
});

Object.assign(LESSONS, {
21:{s:"A list stores many values in order: marks = [80, 90, 75]. Access by index from 0, slice with [start:stop], and len() counts items.",u:"List کئی قدریں ترتیب سے رکھتی ہے۔ پہلی چیز کا نمبر صفر ہوتا ہے۔",v:533,
ex:`marks = [80, 90, 75, 60]
print(marks[0], marks[-1])
print(len(marks))
print(marks[1:3])`,
p:["Index starts at 0, -1 is last","marks[1:3] gives items 1 and 2","Lists can hold mixed types"],
e:[["Easy","First fruit","fruits = [\"apple\", \"banana\", \"mango\"]. Print the first and last fruit on one line.","fruits = [\"apple\", \"banana\", \"mango\"]\n","fruits[0] and fruits[-1].",`fruits = ["apple", "banana", "mango"]
print(fruits[0], fruits[-1])`,"apple mango"],
["Medium","Total marks","marks = [70, 80, 90]. Print their sum using sum(): 240","marks = [70, 80, 90]\n","print(sum(marks))",`marks = [70, 80, 90]
print(sum(marks))`,"240"],
["Hard","Average","marks = [60, 80, 100, 80]. Print the average: 80.0","marks = [60, 80, 100, 80]\n","sum(marks) / len(marks)",`marks = [60, 80, 100, 80]
print(sum(marks) / len(marks))`,"80.0"]],
q:["For [10, 20, 30], index of 20 is?",["1","2","0","-1"],0]},
22:{s:"List methods change the list: .append() adds at the end, .insert() at a position, .remove() deletes a value, .sort() orders it, .pop() removes and returns the last item.",u:"List methods فہرست بدلتے ہیں: شامل کرنا، حذف کرنا اور ترتیب دینا۔",v:533,
ex:`names = ["Ali", "Fatima"]
names.append("Bilal")
names.sort()
print(names)
print(names.pop())`,
p:[".append(x) adds at the end",".sort() sorts in place",".pop() returns the removed item"],
e:[["Easy","Add a name","names = [\"Ali\"]. Append \"Sara\" and print the list.","names = [\"Ali\"]\n","names.append(\"Sara\")",`names = ["Ali"]
names.append("Sara")
print(names)`,"['Ali', 'Sara']"],
["Medium","Sort numbers","nums = [5, 2, 8, 1]. Sort and print the list.","nums = [5, 2, 8, 1]\n","nums.sort()",`nums = [5, 2, 8, 1]
nums.sort()
print(nums)`,"[1, 2, 5, 8]"],
["Hard","Remove and count","items = [\"pen\", \"book\", \"pen\", \"bag\"]. Remove one \"pen\", then print the list and its length on separate lines.","items = [\"pen\", \"book\", \"pen\", \"bag\"]\n","items.remove(\"pen\") removes the first match.",`items = ["pen", "book", "pen", "bag"]
items.remove("pen")
print(items)
print(len(items))`,"['book', 'pen', 'bag']\n3"]],
q:["Which method adds an item at the end?",[".add()",".push()",".append()",".insert_end()"],2]},
23:{s:"A tuple is like a list but cannot be changed after creation — use it for fixed data like coordinates or days of the week.",u:"Tuple list جیسا ہے مگر بننے کے بعد بدلا نہیں جا سکتا۔ مقررہ ڈیٹا کے لیے موزوں ہے۔",v:533,
ex:`point = (10, 20)
days = ("Mon", "Tue", "Wed")
print(point[0], point[1])
x, y = point
print(x + y)`,
p:["Tuples use parentheses ()","Unpack: x, y = point","Trying to change a tuple raises an error"],
e:[["Easy","Read a tuple","colors = (\"red\", \"green\", \"blue\"). Print the second color.","colors = (\"red\", \"green\", \"blue\")\n","Index 1.",`colors = ("red", "green", "blue")
print(colors[1])`,"green"],
["Medium","Unpack","student = (\"Ali\", 85). Unpack into name and marks, print: Ali scored 85","student = (\"Ali\", 85)\n","name, marks = student",`student = ("Ali", 85)
name, marks = student
print(name, "scored", marks)`,"Ali scored 85"],
["Hard","Tuple to list","nums = (3, 1, 2). Convert to a list, sort it, print the list.","nums = (3, 1, 2)\n","list(nums), then .sort()",`nums = (3, 1, 2)
lst = list(nums)
lst.sort()
print(lst)`,"[1, 2, 3]"]],
q:["A tuple differs from a list because it is?",["Faster to type","Immutable (cannot change)","Always numbers","Sorted"],1]},
24:{s:"A set stores unique values only — duplicates disappear. Perfect for removing repeats and checking membership with in.",u:"Set میں ہر قدر ایک ہی بار رہتی ہے۔ دہرائی ہوئی چیزیں ختم کرنے کے لیے بہترین ہے۔",v:533,
ex:`nums = {1, 2, 2, 3, 3, 3}
print(len(nums))
print(2 in nums)
print(sorted(nums))`,
p:["Duplicates are removed automatically","Sets have no index/order","x in set checks membership"],
e:[["Easy","Unique count","Print len({1, 1, 2, 3, 3}): expect 3.","# print the length\n","Duplicates collapse.",`print(len({1, 1, 2, 3, 3}))`,"3"],
["Medium","Clean a list","items = [\"a\", \"b\", \"a\", \"c\", \"b\"]. Print the sorted unique items as a list.","items = [\"a\", \"b\", \"a\", \"c\", \"b\"]\n","sorted(set(items))",`items = ["a", "b", "a", "c", "b"]
print(sorted(set(items)))`,"['a', 'b', 'c']"],
["Hard","Common subjects","a = {\"Math\", \"English\", \"Urdu\"}, b = {\"English\", \"Science\"}. Print the sorted common subjects using &.","a = {\"Math\", \"English\", \"Urdu\"}\nb = {\"English\", \"Science\"}\n","a & b is intersection.",`a = {"Math", "English", "Urdu"}
b = {"English", "Science"}
print(sorted(a & b))`,"['English']"]],
q:["len({5, 5, 5}) is?",["3","1","0","Error"],1]},
25:{s:"A dictionary stores key: value pairs — like a real dictionary. Access with student[\"name\"], add with student[\"city\"] = \"Multan\".",u:"Dictionary میں ہر قدر ایک نام (key) کے ساتھ محفوظ ہوتی ہے، جیسے طالب علم کا ریکارڈ۔",v:533,
ex:`student = {"name": "Ali", "marks": 85, "city": "Multan"}
print(student["name"])
student["grade"] = "A"
print(student)`,
p:["Keys are usually strings","dict[key] reads a value","Assigning a new key adds it"],
e:[["Easy","Read a value","book = {\"title\": \"Python Basics\", \"pages\": 200}. Print the title.","book = {\"title\": \"Python Basics\", \"pages\": 200}\n","book[\"title\"]",`book = {"title": "Python Basics", "pages": 200}
print(book["title"])`,"Python Basics"],
["Medium","Add a key","student = {\"name\": \"Sara\"}. Add \"marks\": 92 and print the dictionary.","student = {\"name\": \"Sara\"}\n","student[\"marks\"] = 92",`student = {"name": "Sara"}
student["marks"] = 92
print(student)`,"{'name': 'Sara', 'marks': 92}"],
["Hard","Price total","prices = {\"pen\": 50, \"book\": 300, \"bag\": 1500}. Print the total of all prices: 1850","prices = {\"pen\": 50, \"book\": 300, \"bag\": 1500}\n","sum(prices.values())",`prices = {"pen": 50, "book": 300, "bag": 1500}
print(sum(prices.values()))`,"1850"]],
q:["In {\"a\": 1}, \"a\" is called the?",["Value","Key","Index","Item type"],1]},
26:{s:"Dictionary methods: .keys(), .values(), .items() for looping, and .get(key, default) which never crashes on a missing key.",u:".get() محفوظ طریقہ ہے: key نہ ملے تو error کے بجائے مقررہ قدر ملتی ہے۔",v:533,
ex:`student = {"name": "Ali", "marks": 85}
for key, value in student.items():
    print(key, "=", value)
print(student.get("city", "Unknown"))`,
p:[".items() gives key, value pairs",".get(k, default) is safe",".keys() and .values() list each side"],
e:[["Easy","Safe get","user = {\"name\": \"Bilal\"}. Print user.get(\"email\", \"No email\").","user = {\"name\": \"Bilal\"}\n","Missing key returns the default.",`user = {"name": "Bilal"}
print(user.get("email", "No email"))`,"No email"],
["Medium","Loop items","marks = {\"Math\": 80, \"English\": 90}. Loop .items() and print: Math: 80 then English: 90","marks = {\"Math\": 80, \"English\": 90}\n","for subject, score in marks.items():",`marks = {"Math": 80, "English": 90}
for subject, score in marks.items():
    print(f"{subject}: {score}")`,"Math: 80\nEnglish: 90"],
["Hard","Word counter","words = [\"py\", \"code\", \"py\", \"py\", \"code\"]. Count each word in a dict and print it.","words = [\"py\", \"code\", \"py\", \"py\", \"code\"]\n# count here\nprint(counts)\n","counts[w] = counts.get(w, 0) + 1",`words = ["py", "code", "py", "py", "code"]
counts = {}
for w in words:
    counts[w] = counts.get(w, 0) + 1
print(counts)`,"{'py': 3, 'code': 2}"]],
q:["d.get(\"x\", 0) when \"x\" is missing returns?",["Error","None always","0","\"x\""],2]},
27:{s:"A list comprehension builds a list in one line: [x*x for x in range(5)] and can filter: [x for x in nums if x > 0].",u:"List comprehension ایک لائن میں نئی list بناتی ہے اور شرط بھی لگ سکتی ہے۔",v:533,
ex:`squares = [x * x for x in range(1, 6)]
print(squares)
evens = [x for x in range(1, 11) if x % 2 == 0]
print(evens)`,
p:["Pattern: [expression for item in sequence]","Add if to filter","Readable beats clever — keep it simple"],
e:[["Easy","Squares","Use a comprehension to print squares of 1 to 4: [1, 4, 9, 16]","# comprehension here\n","[x*x for x in range(1, 5)]",`print([x * x for x in range(1, 5)])`,"[1, 4, 9, 16]"],
["Medium","Upper names","names = [\"ali\", \"sara\"]. Print a list of upper-case names.","names = [\"ali\", \"sara\"]\n","[n.upper() for n in names]",`names = ["ali", "sara"]
print([n.upper() for n in names])`,"['ALI', 'SARA']"],
["Hard","Passed students","marks = [45, 67, 89, 30, 55]. Print only marks >= 50 using a comprehension with if.","marks = [45, 67, 89, 30, 55]\n","[m for m in marks if m >= 50]",`marks = [45, 67, 89, 30, 55]
print([m for m in marks if m >= 50])`,"[67, 89, 55]"]],
q:["[x+1 for x in [1,2]] gives?",["[1, 2]","[2, 3]","3","Error"],1]},
28:{s:"Real data nests: a list of dictionaries is how students, products and API results are stored. Loop and pick fields.",u:"اصل ڈیٹا اکثر list کے اندر dictionaries ہوتا ہے، جیسے طلبہ کی فہرست۔",v:533,
ex:`students = [
    {"name": "Ali", "marks": 85},
    {"name": "Sara", "marks": 92},
]
for s in students:
    print(s["name"], s["marks"])`,
p:["List of dicts = table of records","s[\"name\"] picks a field","Nested access chains brackets"],
e:[["Easy","Names only","students = [{\"name\": \"Ali\"}, {\"name\": \"Sara\"}]. Print each name on its own line.","students = [{\"name\": \"Ali\"}, {\"name\": \"Sara\"}]\n","Loop and print s[\"name\"].",`students = [{"name": "Ali"}, {"name": "Sara"}]
for s in students:
    print(s["name"])`,"Ali\nSara"],
["Medium","Top scorer","students = [{\"name\": \"Ali\", \"marks\": 85}, {\"name\": \"Sara\", \"marks\": 92}]. Print the name with highest marks using max with key.","students = [{\"name\": \"Ali\", \"marks\": 85}, {\"name\": \"Sara\", \"marks\": 92}]\n","max(students, key=lambda s: s[\"marks\"])",`students = [{"name": "Ali", "marks": 85}, {"name": "Sara", "marks": 92}]
top = max(students, key=lambda s: s["marks"])
print(top["name"])`,"Sara"],
["Hard","Class average","students marks are 80, 90, 100 in dicts. Print the average: 90.0","students = [{\"marks\": 80}, {\"marks\": 90}, {\"marks\": 100}]\n","sum of s[\"marks\"] divided by len.",`students = [{"marks": 80}, {"marks": 90}, {"marks": 100}]
total = sum(s["marks"] for s in students)
print(total / len(students))`,"90.0"]],
q:["students[0][\"name\"] means?",["First student's name","Name of first key","Error","All names"],0]},
29:{s:"Data manipulation combines sorting, filtering and transforming. sorted() returns a new list; key= controls the sorting rule.",u:"ڈیٹا کو ترتیب دینا، چھانٹنا اور بدلنا روزمرہ کا کام ہے۔ sorted() نئی list دیتا ہے۔",v:533,
ex:`nums = [40, 10, 30, 20]
print(sorted(nums))
print(sorted(nums, reverse=True))
words = ["banana", "fig", "apple"]
print(sorted(words, key=len))`,
p:["sorted() does not change the original","reverse=True sorts descending","key=len sorts by length"],
e:[["Easy","Sort descending","nums = [3, 9, 1]. Print sorted descending.","nums = [3, 9, 1]\n","sorted(nums, reverse=True)",`nums = [3, 9, 1]
print(sorted(nums, reverse=True))`,"[9, 3, 1]"],
["Medium","Filter prices","prices = [100, 450, 200, 900]. Print prices under 500, sorted.","prices = [100, 450, 200, 900]\n","Comprehension then sorted, or sorted with filter.",`prices = [100, 450, 200, 900]
print(sorted([p for p in prices if p < 500]))`,"[100, 200, 450]"],
["Hard","Sort by marks","students = [{\"name\": \"Ali\", \"marks\": 85}, {\"name\": \"Sara\", \"marks\": 92}, {\"name\": \"Bilal\", \"marks\": 78}]. Print names sorted by marks, highest first, one per line.","students = [{\"name\": \"Ali\", \"marks\": 85}, {\"name\": \"Sara\", \"marks\": 92}, {\"name\": \"Bilal\", \"marks\": 78}]\n","sorted(..., key=lambda s: s[\"marks\"], reverse=True)",`students = [{"name": "Ali", "marks": 85}, {"name": "Sara", "marks": 92}, {"name": "Bilal", "marks": 78}]
for s in sorted(students, key=lambda s: s["marks"], reverse=True):
    print(s["name"])`,"Sara\nAli\nBilal"]],
q:["sorted([2,1]) returns?",["[2, 1]","[1, 2]","None","1"],1]},
30:{s:"Data structures assessment: choose the right structure — list for order, dict for records, set for uniqueness — and combine them.",u:"جانچ: ترتیب کے لیے list، ریکارڈ کے لیے dict اور انفرادیت کے لیے set چنیں۔",v:533,
ex:`cart = {"pen": 2, "book": 1}
prices = {"pen": 50, "book": 300}
total = sum(cart[item] * prices[item] for item in cart)
print("Total:", total)`,
p:["Match the structure to the job","Loop dicts with .items() or keys","Comprehensions keep code short"],
e:[["Easy","Cart total","cart = {\"pen\": 3}, prices = {\"pen\": 50}. Print the total: 150","cart = {\"pen\": 3}\nprices = {\"pen\": 50}\n","cart[\"pen\"] * prices[\"pen\"]",`cart = {"pen": 3}
prices = {"pen": 50}
print(cart["pen"] * prices["pen"])`,"150"],
["Medium","Unique cities","cities = [\"Multan\", \"Lahore\", \"Multan\", \"Karachi\", \"Lahore\"]. Print how many unique cities: 3","cities = [\"Multan\", \"Lahore\", \"Multan\", \"Karachi\", \"Lahore\"]\n","len(set(cities))",`cities = ["Multan", "Lahore", "Multan", "Karachi", "Lahore"]
print(len(set(cities)))`,"3"],
["Hard","Passed names","students = [{\"name\": \"Ali\", \"marks\": 85}, {\"name\": \"Bilal\", \"marks\": 40}, {\"name\": \"Sara\", \"marks\": 92}]. Print names of students with marks >= 50, one per line.","students = [{\"name\": \"Ali\", \"marks\": 85}, {\"name\": \"Bilal\", \"marks\": 40}, {\"name\": \"Sara\", \"marks\": 92}]\n","Loop with if.",`students = [{"name": "Ali", "marks": 85}, {"name": "Bilal", "marks": 40}, {"name": "Sara", "marks": 92}]
for s in students:
    if s["marks"] >= 50:
        print(s["name"])`,"Ali\nSara"]],
q:["Best structure for a student record (name, marks, city)?",["Set","Tuple of numbers","Dictionary","String"],2]}
});

Object.assign(LESSONS, {
31:{s:"A function packages reusable code: define with def, call by name. Write once, use many times.",u:"Function دوبارہ استعمال ہونے والا کوڈ ایک جگہ رکھتا ہے۔ def سے بنتا ہے اور نام سے چلتا ہے۔",v:738,
ex:`def greet():
    print("Assalamu alaikum!")
    print("Welcome to Py-Aura")

greet()
greet()`,
p:["def name(): defines, name() calls","Indent the function body","Define before you call"],
e:[["Easy","Say hello","Define greet() that prints Hello, Student! then call it.","# define and call\n","def greet(): with indented print.",`def greet():
    print("Hello, Student!")

greet()`,"Hello, Student!"],
["Medium","Call twice","Define line() printing ---------- and call it twice.","# define line(), call twice\n","Two calls, two lines.",`def line():
    print("----------")

line()
line()`,"----------\n----------"],
["Hard","Report header","Define header() printing three lines: Py-Aura, Python Course, ---------- then call it once.","# define header()\n","Three prints inside.",`def header():
    print("Py-Aura")
    print("Python Course")
    print("----------")

header()`,"Py-Aura\nPython Course\n----------"]],
q:["Which keyword defines a function?",["func","def","function","make"],1]},
32:{s:"Parameters are inputs to a function; arguments are the values you pass. Default values make arguments optional.",u:"Parameter فنکشن کا ان پٹ ہے۔ Default قدر ہو تو argument دینا اختیاری ہو جاتا ہے۔",v:738,
ex:`def greet(name, course="Python"):
    print(f"Assalamu alaikum {name}, welcome to {course}")

greet("Ali")
greet("Sara", "SEO")`,
p:["def f(name): — name is a parameter","f(\"Ali\") passes an argument","Defaults come after required parameters"],
e:[["Easy","Greet a name","Define greet(name) printing Hello, Ali when called with \"Ali\".","# define greet(name)\ngreet(\"Ali\")\n","f-string inside.",`def greet(name):
    print(f"Hello, {name}")

greet("Ali")`,"Hello, Ali"],
["Medium","Add two numbers","Define add(a, b) that prints a + b. Call add(7, 8): prints 15","# define add(a, b)\nadd(7, 8)\n","print(a + b) inside.",`def add(a, b):
    print(a + b)

add(7, 8)`,"15"],
["Hard","Default course","Define enroll(name, course=\"Python\") printing: Ali enrolled in Python. Call enroll(\"Ali\") and enroll(\"Sara\", \"Graphics\").","# define enroll\n","Default value course=\"Python\".",`def enroll(name, course="Python"):
    print(f"{name} enrolled in {course}")

enroll("Ali")
enroll("Sara", "Graphics")`,"Ali enrolled in Python\nSara enrolled in Graphics"]],
q:["In def f(x=5), x=5 means?",["x always equals 5","Default value if no argument is passed","Error","x is a string"],1]},
33:{s:"return sends a value back to the caller so you can store, print or reuse it. print only displays; return gives data.",u:"return قدر واپس دیتا ہے تاکہ اسے محفوظ یا دوبارہ استعمال کیا جا سکے۔ print صرف دکھاتا ہے۔",v:738,
ex:`def square(n):
    return n * n

result = square(6)
print(result)
print(square(3) + square(4))`,
p:["return ends the function","Returned values can be stored","No return means None"],
e:[["Easy","Square it","Define square(n) returning n*n. Print square(9): 81","# define square(n)\nprint(square(9))\n","return n * n",`def square(n):
    return n * n

print(square(9))`,"81"],
["Medium","Discount price","Define discounted(price) returning price with 10% off. Print discounted(1000): 900.0","# define discounted(price)\nprint(discounted(1000))\n","return price * 0.9",`def discounted(price):
    return price * 0.9

print(discounted(1000))`,"900.0"],
["Hard","Grade function","Define grade(marks) returning \"Pass\" if marks >= 50 else \"Fail\". Print grade(72) and grade(30).","# define grade(marks)\n","if/else with return in each branch.",`def grade(marks):
    if marks >= 50:
        return "Pass"
    else:
        return "Fail"

print(grade(72))
print(grade(30))`,"Pass\nFail"]],
q:["A function with no return gives back?",["0","\"\"","None","Error"],2]},
34:{s:"A lambda is a small one-line function, often used as a sorting key: sorted(students, key=lambda s: s[\"marks\"]).",u:"Lambda چھوٹا ایک لائن کا فنکشن ہے، اکثر sorting کی key کے طور پر استعمال ہوتا ہے۔",v:738,
ex:`double = lambda x: x * 2
print(double(7))
words = ["banana", "fig", "apple"]
print(sorted(words, key=lambda w: len(w)))`,
p:["lambda x: expression","No return keyword needed","Best for short key functions"],
e:[["Easy","Triple","triple = lambda x: x * 3. Print triple(5): 15","# define and print\n","lambda x: x * 3",`triple = lambda x: x * 3
print(triple(5))`,"15"],
["Medium","Sort by length","words = [\"python\", \"py\", \"code\"]. Print sorted by length using lambda.","words = [\"python\", \"py\", \"code\"]\n","key=lambda w: len(w)",`words = ["python", "py", "code"]
print(sorted(words, key=lambda w: len(w)))`,"['py', 'code', 'python']"],
["Hard","Sort by price","items = [{\"name\": \"pen\", \"price\": 50}, {\"name\": \"bag\", \"price\": 1500}, {\"name\": \"book\", \"price\": 300}]. Print names cheapest first, one per line.","items = [{\"name\": \"pen\", \"price\": 50}, {\"name\": \"bag\", \"price\": 1500}, {\"name\": \"book\", \"price\": 300}]\n","sorted with key=lambda i: i[\"price\"]",`items = [{"name": "pen", "price": 50}, {"name": "bag", "price": 1500}, {"name": "book", "price": 300}]
for item in sorted(items, key=lambda i: i["price"]):
    print(item["name"])`,"pen\nbook\nbag"]],
q:["lambda x: x + 1 is?",["A loop","A small anonymous function","A class","A comment"],1]},
35:{s:"Scope decides where a variable can be used. Variables created inside a function are local; outside ones are global. Prefer passing values in and returning results.",u:"Function کے اندر بنی variable باہر استعمال نہیں ہوتی۔ قدر اندر بھیجیں اور نتیجہ return کریں۔",v:738,
ex:`course = "Python"  # global

def show():
    topic = "Functions"  # local
    print(course, "-", topic)

show()
print(course)`,
p:["Local variables live inside the function","Global variables are readable inside","Return values instead of relying on globals"],
e:[["Easy","Local value","Define show() with local msg = \"Inside\" and print it inside the function. Call show().","# define show()\nshow()\n","msg defined and printed inside.",`def show():
    msg = "Inside"
    print(msg)

show()`,"Inside"],
["Medium","Use global","city = \"Multan\" outside. Define show_city() printing it. Call it.","city = \"Multan\"\n# define and call\n","Global is readable inside.",`city = "Multan"

def show_city():
    print(city)

show_city()`,"Multan"],
["Hard","Return, don't reach","Define total(a, b) returning a + b. Store result = total(20, 22) and print result: 42","# define total(a, b)\n","return a + b, then print the stored result.",`def total(a, b):
    return a + b

result = total(20, 22)
print(result)`,"42"]],
q:["A variable created inside a function is?",["Global","Local","Constant","Shared"],1]},
36:{s:"Modules are ready-made code libraries. import math, random and datetime give you powerful tools without writing them yourself.",u:"Module تیار شدہ کوڈ کی لائبریری ہے۔ math اور random جیسے اوزار import کر کے استعمال کریں۔",v:930,
ex:`import math
print(math.sqrt(144))
print(math.pi)
from math import ceil
print(ceil(4.2))`,
p:["import module, then module.function()","from module import name imports one tool","Standard library is built into Python"],
e:[["Easy","Square root","Import math and print math.sqrt(81): 9.0","# import and print\n","import math first.",`import math
print(math.sqrt(81))`,"9.0"],
["Medium","Ceiling and floor","Import math. Print math.ceil(7.1) and math.floor(7.9) on separate lines: 8 and 7.","# import math\n","ceil rounds up, floor rounds down.",`import math
print(math.ceil(7.1))
print(math.floor(7.9))`,"8\n7"],
["Hard","Seeded random","import random, random.seed(7), then print random.randint(1, 10). (Seed makes it repeatable.)","# import random, seed, print\n","seed(7) then randint(1, 10) gives 6.",`import random
random.seed(7)
print(random.randint(1, 10))`,"6"]],
q:["Which line imports the math module?",["include math","import math","using math","load math"],1]},
37:{s:"Files store data permanently. open(name, \"w\") writes, \"r\" reads, and with closes the file safely. In the browser this uses a temporary file system — on your computer it is a real file.",u:"فائل ڈیٹا مستقل محفوظ کرتی ہے۔ with استعمال کرنے سے فائل خود بند ہو جاتی ہے۔",v:1100,
ex:`with open("notes.txt", "w") as f:
    f.write("Day 37: Files\\n")
    f.write("Py-Aura")

with open("notes.txt") as f:
    print(f.read())`,
p:["\"w\" writes (replaces), \"a\" appends, \"r\" reads","with open(...) as f: closes automatically","f.read() returns the whole text"],
e:[["Easy","Write and read","Write \"Hello File\" to data.txt, then read and print it.","# write, then read\n","Two with blocks.",`with open("data.txt", "w") as f:
    f.write("Hello File")

with open("data.txt") as f:
    print(f.read())`,"Hello File"],
["Medium","Two lines","Write two lines to diary.txt: Day 37 and Files done (each ending with newline except maybe last), then read and print the file.","# write two lines, read back\n","Use \\n between lines.",`with open("diary.txt", "w") as f:
    f.write("Day 37\\n")
    f.write("Files done")

with open("diary.txt") as f:
    print(f.read())`,"Day 37\nFiles done"],
["Hard","Count lines","Write 3 lines (a, b, c) to lines.txt, read with .readlines() and print the count: 3","# write 3 lines, count them\n","len(f.readlines())",`with open("lines.txt", "w") as f:
    f.write("a\\nb\\nc\\n")

with open("lines.txt") as f:
    print(len(f.readlines()))`,"3"]],
q:["open(\"x.txt\", \"w\") does what if the file exists?",["Appends","Replaces its content","Errors","Reads it"],1]},
38:{s:"try/except handles errors gracefully instead of crashing: try the risky code, except catches the problem. ValueError and ZeroDivisionError are common.",u:"try/except غلطی پر پروگرام گرنے کے بجائے سنبھل کر جواب دیتا ہے۔",v:1100,
ex:`try:
    number = int("abc")
except ValueError:
    print("That is not a number")

try:
    print(10 / 0)
except ZeroDivisionError:
    print("Cannot divide by zero")`,
p:["Risky code goes in try","except names the error type","else runs if no error, finally always runs"],
e:[["Easy","Catch ValueError","Try int(\"xyz\"); on ValueError print: Invalid number","# try/except here\n","except ValueError:",`try:
    number = int("xyz")
except ValueError:
    print("Invalid number")`,"Invalid number"],
["Medium","Safe divide","Define safe_divide(a, b) returning a / b, or \"Error\" on ZeroDivisionError. Print safe_divide(10, 2) and safe_divide(10, 0).","# define safe_divide(a, b)\n","try return a/b, except return \"Error\".",`def safe_divide(a, b):
    try:
        return a / b
    except ZeroDivisionError:
        return "Error"

print(safe_divide(10, 2))
print(safe_divide(10, 0))`,"5.0\nError"],
["Hard","Age validator","Read age with input(); try converting to int and print Age accepted: 25. On ValueError print: Please enter a number.\n(Test input: 25)","# read, try, except\n","int(input(...)) inside try.",`try:
    age = int(input("Age: "))
    print("Age accepted:", age)
except ValueError:
    print("Please enter a number")`,"Age accepted: 25","25"]],
q:["Which error does int(\"abc\") raise?",["TypeError","ValueError","KeyError","IndexError"],1]},
39:{s:"Debugging is detective work: read the last line of the error, check the line number, print values to see what the program actually holds, and fix one thing at a time.",u:"غلطی کی آخری لائن پڑھیں، لائن نمبر دیکھیں اور قدریں print کر کے اصل حالت جانیں۔",v:1100,
ex:`# Bug: average of an empty list crashes
marks = [80, 90]
print("Count:", len(marks))
print("Average:", sum(marks) / len(marks))`,
p:["Read the error name and line first","print() values to inspect them","Common bugs: typo, wrong type, off-by-one"],
e:[["Easy","Fix the typo","This code should print the total. Fix it:\nmarks = [10, 20]\nprint(sum(marks))  — write the corrected program printing 30.","marks = [10, 20]\n# print total correctly\n","sum() is the built-in name.",`marks = [10, 20]
print(sum(marks))`,"30"],
["Medium","Guard empty list","marks = []. If the list is empty print No marks yet, else print the average.","marks = []\n","if len(marks) == 0.",`marks = []
if len(marks) == 0:
    print("No marks yet")
else:
    print(sum(marks) / len(marks))`,"No marks yet"],
["Hard","Trace the loop","total should be 1+2+3 = 6. Write a correct loop and print total. (Bug version forgot total += i.)","total = 0\n# loop 1 to 3, add each\nprint(total)\n","total += i inside the loop.",`total = 0
for i in range(1, 4):
    total += i
print(total)`,"6"]],
q:["First step when Python shows an error?",["Rewrite everything","Read the error message and line number","Restart the computer","Delete the file"],1]},
40:{s:"Intermediate assessment: functions, modules, files and error handling in one small program.",u:"درمیانی جانچ: فنکشن، module، فائل اور غلطی سنبھالنا ایک پروگرام میں۔",v:738,
ex:`import math

def circle_area(radius):
    return round(math.pi * radius * radius, 2)

print(circle_area(7))`,
p:["Functions + modules together","round(x, 2) keeps 2 decimals","Handle bad input with try/except"],
e:[["Easy","Circle area","Import math, define circle_area(r) returning round(math.pi * r * r, 2). Print circle_area(7): 153.94","# import, define, print\n","math.pi * 7 * 7 rounded to 2.",`import math

def circle_area(radius):
    return round(math.pi * radius * radius, 2)

print(circle_area(7))`,"153.94"],
["Medium","Save a result","Write \"Score: 95\" to score.txt, read it back and print it.","# write then read\n","Two with blocks.",`with open("score.txt", "w") as f:
    f.write("Score: 95")

with open("score.txt") as f:
    print(f.read())`,"Score: 95"],
["Hard","Safe percentage","Define percentage(obtained, total) returning obtained/total*100, or 0 if total is 0 (use try/except). Print percentage(45, 50) and percentage(10, 0).","# define percentage(obtained, total)\n","try return, except ZeroDivisionError return 0.",`def percentage(obtained, total):
    try:
        return obtained / total * 100
    except ZeroDivisionError:
        return 0

print(percentage(45, 50))
print(percentage(10, 0))`,"90.0\n0"]],
q:["round(3.14159, 2) gives?",["3.14","3.141","3","3.15"],0]}
});

Object.assign(LESSONS, {
41:{s:"Object-oriented programming groups data and behaviour together. A class is the blueprint; an object is a real thing built from it.",u:"Class نقشہ ہے اور object اس نقشے سے بنی اصل چیز۔ ڈیٹا اور عمل ایک جگہ رہتے ہیں۔",v:930,
ex:`class Student:
    pass

ali = Student()
ali.name = "Ali"
ali.marks = 85
print(ali.name, ali.marks)`,
p:["class Name: defines a blueprint","Student() creates an object","Attributes store object data"],
e:[["Easy","First object","Define class Dog with pass. Create rex = Dog(), set rex.name = \"Rex\", print rex.name.","# class, object, attribute\n","rex.name = \"Rex\"",`class Dog:
    pass

rex = Dog()
rex.name = "Rex"
print(rex.name)`,"Rex"],
["Medium","Book object","Define class Book. Create b, set b.title = \"Python Basics\" and b.pages = 200. Print: Python Basics has 200 pages","# class Book, object b\n","f-string with b.title and b.pages.",`class Book:
    pass

b = Book()
b.title = "Python Basics"
b.pages = 200
print(f"{b.title} has {b.pages} pages")`,"Python Basics has 200 pages"],
["Hard","Two objects","Define class Student. Create s1 (Ali, 85) and s2 (Sara, 92) with name/marks attributes. Print the name with higher marks.","# class Student, two objects\n","Compare s1.marks and s2.marks with if.",`class Student:
    pass

s1 = Student()
s1.name = "Ali"
s1.marks = 85
s2 = Student()
s2.name = "Sara"
s2.marks = 92
if s1.marks > s2.marks:
    print(s1.name)
else:
    print(s2.name)`,"Sara"]],
q:["A class is best described as?",["An object","A blueprint for objects","A variable","A loop"],1]},
42:{s:"Methods are functions inside a class. self refers to the object itself, so methods can read its attributes.",u:"Method class کے اندر کا فنکشن ہے۔ self اسی object کی طرف اشارہ کرتا ہے۔",v:930,
ex:`class Student:
    def introduce(self):
        print(f"I am {self.name} and I scored {self.marks}")

ali = Student()
ali.name = "Ali"
ali.marks = 85
ali.introduce()`,
p:["Methods take self as first parameter","self.name reads the object's attribute","Call with object.method()"],
e:[["Easy","Introduce","Class Student with introduce(self) printing: I am Ali. Set name and call it.","# class with method\n","print(f\"I am {self.name}\")",`class Student:
    def introduce(self):
        print(f"I am {self.name}")

s = Student()
s.name = "Ali"
s.introduce()`,"I am Ali"],
["Medium","Is passed","Class Student with result(self) returning \"Pass\" if self.marks >= 50 else \"Fail\". Set marks = 72, print s.result().","# class with result method\n","return based on self.marks.",`class Student:
    def result(self):
        if self.marks >= 50:
            return "Pass"
        else:
            return "Fail"

s = Student()
s.marks = 72
print(s.result())`,"Pass"],
["Hard","Rectangle area","Class Rectangle with area(self) returning self.width * self.height. Set width 5, height 4, print area: 20","# class Rectangle\n","return self.width * self.height",`class Rectangle:
    def area(self):
        return self.width * self.height

r = Rectangle()
r.width = 5
r.height = 4
print(r.area())`,"20"]],
q:["Inside a method, self refers to?",["The class","The current object","Python","The first argument passed by user"],1]},
43:{s:"The constructor __init__ runs automatically when an object is created, setting up its attributes in one clean step.",u:"__init__ object بنتے ہی خود چلتا ہے اور اس کی خصوصیات مقرر کر دیتا ہے۔",v:930,
ex:`class Student:
    def __init__(self, name, marks):
        self.name = name
        self.marks = marks

    def introduce(self):
        print(f"{self.name}: {self.marks}")

sara = Student("Sara", 92)
sara.introduce()`,
p:["__init__ is the constructor","self.name = name stores the value","Create with Student(\"Sara\", 92)"],
e:[["Easy","Constructor","Class Student with __init__(self, name). Create Student(\"Ali\") and print s.name.","# class with __init__\n","self.name = name inside __init__.",`class Student:
    def __init__(self, name):
        self.name = name

s = Student("Ali")
print(s.name)`,"Ali"],
["Medium","Name and marks","Class Student(name, marks) with introduce() printing: Sara: 92. Create and call.","# class Student with __init__ and introduce\n","Store both, print with f-string.",`class Student:
    def __init__(self, name, marks):
        self.name = name
        self.marks = marks

    def introduce(self):
        print(f"{self.name}: {self.marks}")

s = Student("Sara", 92)
s.introduce()`,"Sara: 92"],
["Hard","Bank account","Class Account(owner, balance) with deposit(amount) adding to balance. Create Account(\"Ali\", 1000), deposit 500, print balance: 1500","# class Account\n","self.balance += amount in deposit.",`class Account:
    def __init__(self, owner, balance):
        self.owner = owner
        self.balance = balance

    def deposit(self, amount):
        self.balance += amount

acc = Account("Ali", 1000)
acc.deposit(500)
print(acc.balance)`,"1500"]],
q:["__init__ runs when?",["When Python starts","When an object is created","When the program ends","Only if called manually"],1]},
44:{s:"Inheritance lets a child class reuse and extend a parent class: class Teacher(Person) gets Person's methods for free.",u:"Inheritance میں بچہ class والد class کی خصوصیات لے کر آگے بڑھتی ہے۔",v:930,
ex:`class Person:
    def __init__(self, name):
        self.name = name
    def greet(self):
        print(f"Assalamu alaikum, I am {self.name}")

class Teacher(Person):
    def teach(self):
        print(f"{self.name} is teaching Python")

t = Teacher("Waseem")
t.greet()
t.teach()`,
p:["class Child(Parent): inherits","Child can add its own methods","super().__init__() calls the parent constructor"],
e:[["Easy","Inherit greet","Person with greet() printing Hello, I am Ali (using self.name). Student(Person) with no extra code (pass). Create Student(\"Ali\"), call greet().","# Person, Student(Person)\n","Student inherits __init__ and greet.",`class Person:
    def __init__(self, name):
        self.name = name
    def greet(self):
        print(f"Hello, I am {self.name}")

class Student(Person):
    pass

s = Student("Ali")
s.greet()`,"Hello, I am Ali"],
["Medium","Add a method","Animal with speak() printing Some sound. Dog(Animal) overrides speak() printing Woof. Create Dog and call speak().","# Animal and Dog\n","Child method replaces parent method.",`class Animal:
    def speak(self):
        print("Some sound")

class Dog(Animal):
    def speak(self):
        print("Woof")

d = Dog()
d.speak()`,"Woof"],
["Hard","Use super","Person(name). Teacher(Person) with __init__(name, subject) using super().__init__(name). Print: Waseem teaches Python","# Person and Teacher with super\n","super().__init__(name), store subject.",`class Person:
    def __init__(self, name):
        self.name = name

class Teacher(Person):
    def __init__(self, name, subject):
        super().__init__(name)
        self.subject = subject

t = Teacher("Waseem", "Python")
print(f"{t.name} teaches {t.subject}")`,"Waseem teaches Python"]],
q:["class Dog(Animal) means Dog?",["Creates Animal","Inherits from Animal","Deletes Animal","Is unrelated"],1]},
45:{s:"Encapsulation protects data: a leading underscore (_balance) signals 'private — use methods'. Getter/setter methods validate changes.",u:"نام سے پہلے _ لگانا بتاتا ہے کہ یہ اندرونی ڈیٹا ہے۔ تبدیلی method کے ذریعے کریں تاکہ جانچ ہو سکے۔",v:930,
ex:`class Account:
    def __init__(self, balance):
        self._balance = balance
    def deposit(self, amount):
        if amount > 0:
            self._balance += amount
    def get_balance(self):
        return self._balance

acc = Account(1000)
acc.deposit(-50)
acc.deposit(200)
print(acc.get_balance())`,
p:["_name means treat as private","Methods validate before changing data","Getters return values safely"],
e:[["Easy","Private balance","Class Account with _balance = 500 in __init__ and get_balance(). Print the balance.","# class Account\n","return self._balance",`class Account:
    def __init__(self):
        self._balance = 500
    def get_balance(self):
        return self._balance

acc = Account()
print(acc.get_balance())`,"500"],
["Medium","Validated deposit","Account starts 1000. deposit(amount) only adds if amount > 0. Deposit -100 then 300, print balance: 1300","# class Account with deposit\n","if amount > 0 inside deposit.",`class Account:
    def __init__(self):
        self._balance = 1000
    def deposit(self, amount):
        if amount > 0:
            self._balance += amount
    def get_balance(self):
        return self._balance

acc = Account()
acc.deposit(-100)
acc.deposit(300)
print(acc.get_balance())`,"1300"],
["Hard","Safe withdraw","Account starts 1000. withdraw(amount) subtracts only if amount <= balance, else prints Insufficient funds. Withdraw 1500, then 400, print balance. Output lines: Insufficient funds, then 600","# class Account with withdraw\n","Check amount <= self._balance.",`class Account:
    def __init__(self):
        self._balance = 1000
    def withdraw(self, amount):
        if amount <= self._balance:
            self._balance -= amount
        else:
            print("Insufficient funds")
    def get_balance(self):
        return self._balance

acc = Account()
acc.withdraw(1500)
acc.withdraw(400)
print(acc.get_balance())`,"Insufficient funds\n600"]],
q:["self._balance with underscore signals?",["Error","Private by convention","A constant","A method"],1]},
46:{s:"Polymorphism: different objects respond to the same method call in their own way — one loop, many behaviours.",u:"ایک ہی method کا نام، مگر ہر object کا اپنا جواب — یہی polymorphism ہے۔",v:930,
ex:`class Cat:
    def speak(self):
        return "Meow"
class Dog:
    def speak(self):
        return "Woof"

for animal in [Cat(), Dog()]:
    print(animal.speak())`,
p:["Same method name, different behaviour","Loop over objects uniformly","No need to check types"],
e:[["Easy","Two voices","Cat.speak returns Meow, Dog.speak returns Woof. Loop over [Cat(), Dog()] and print each speak().","# Cat and Dog classes\n","for animal in [...]: print(animal.speak())",`class Cat:
    def speak(self):
        return "Meow"

class Dog:
    def speak(self):
        return "Woof"

for animal in [Cat(), Dog()]:
    print(animal.speak())`,"Meow\nWoof"],
["Medium","Areas","Square(side) area returns side*side. Circle(radius) area returns round(3.14159*r*r, 2). Print Square(4).area() and Circle(1).area(): 16 and 3.14","# Square and Circle\n","Each class computes its own area.",`class Square:
    def __init__(self, side):
        self.side = side
    def area(self):
        return self.side * self.side

class Circle:
    def __init__(self, radius):
        self.radius = radius
    def area(self):
        return round(3.14159 * self.radius * self.radius, 2)

print(Square(4).area())
print(Circle(1).area())`,"16\n3.14"],
["Hard","Payment methods","Cash.pay(amount) returns f\"Paid {amount} in cash\". Card.pay(amount) returns f\"Paid {amount} by card\". Loop over [Cash(), Card()] printing pay(500).","# Cash and Card classes\n","Same pay() name, different message.",`class Cash:
    def pay(self, amount):
        return f"Paid {amount} in cash"

class Card:
    def pay(self, amount):
        return f"Paid {amount} by card"

for method in [Cash(), Card()]:
    print(method.pay(500))`,"Paid 500 in cash\nPaid 500 by card"]],
q:["Polymorphism means?",["Many classes","Same interface, different behaviour","Copying code","Private data"],1]},
47:{s:"The standard library is huge: datetime for dates, collections.Counter for counting, statistics for averages. Learn to look tools up instead of reinventing them.",u:"Python کی standard library میں تاریخ، گنتی اور اوسط جیسے تیار اوزار موجود ہیں۔",v:930,
ex:`from collections import Counter
import statistics

words = ["py", "code", "py"]
print(Counter(words))
print(statistics.mean([80, 90, 100]))`,
p:["Counter counts items instantly","statistics.mean/median for data","datetime handles dates and times"],
e:[["Easy","Mean","Import statistics and print statistics.mean([10, 20, 30]): 20","# import statistics\n","statistics.mean([...])",`import statistics
print(statistics.mean([10, 20, 30]))`,"20"],
["Medium","Counter","from collections import Counter. Count [\"a\", \"b\", \"a\"] and print Counter result as dict via dict(...).","# import Counter\n","dict(Counter([...]))",`from collections import Counter
print(dict(Counter(["a", "b", "a"])))`,"{'a': 2, 'b': 1}"],
["Hard","Date maths","from datetime import date, timedelta. start = date(2026, 12, 21). Print start + timedelta(days=10): 2026-12-31","# import date, timedelta\n","date + timedelta(days=10)",`from datetime import date, timedelta
start = date(2026, 12, 21)
print(start + timedelta(days=10))`,"2026-12-31"]],
q:["statistics.mean([2, 4]) gives?",["2","3","4","6"],1]},
48:{s:"JSON is the language of data exchange: json.dumps turns Python dicts into JSON text, json.loads turns JSON text back into Python.",u:"JSON ڈیٹا بھیجنے اور محفوظ کرنے کی عام شکل ہے۔ dumps متن بناتا ہے، loads واپس Python ڈیٹا۔",v:1100,
ex:`import json

student = {"name": "Ali", "marks": 85}
text = json.dumps(student)
print(text)
data = json.loads(text)
print(data["marks"])`,
p:["dumps = dict → JSON text","loads = JSON text → dict","JSON keys use double quotes"],
e:[["Easy","Dict to JSON","import json. Print json.dumps({\"city\": \"Multan\"}).","# import json\n","json.dumps({...})",`import json
print(json.dumps({"city": "Multan"}))`,"{\"city\": \"Multan\"}"],
["Medium","JSON to dict","import json. data = json.loads('{\"marks\": 92}'). Print data[\"marks\"].","# import json\n","loads then access the key.",`import json
data = json.loads('{"marks": 92}')
print(data["marks"])`,"92"],
["Hard","Save students JSON","import json. students = [{\"name\": \"Ali\"}, {\"name\": \"Sara\"}]. Write json.dumps(students) to students.json, read it back with json.load and print the second name.","# write JSON file, read it back\n","json.dump to file, json.load from file.",`import json
students = [{"name": "Ali"}, {"name": "Sara"}]
with open("students.json", "w") as f:
    json.dump(students, f)

with open("students.json") as f:
    data = json.load(f)
print(data[1]["name"])`,"Sara"]],
q:["json.loads does what?",["Writes a file","Turns JSON text into Python data","Prints JSON","Deletes JSON"],1]},
49:{s:"APIs let programs talk: you send an HTTP request (GET) and receive JSON. In the browser we practise with sample JSON; on your computer the requests library does the live call.",u:"API پروگراموں کی آپس میں بات چیت ہے: درخواست بھیجیں، JSON جواب پائیں۔ یہاں نمونہ JSON سے مشق کریں۔",v:1100,
ex:`import json

# Sample response like a real weather API would return
response_text = '{"city": "Multan", "temp": 32, "condition": "Sunny"}'
data = json.loads(response_text)
print(data["city"], data["temp"], data["condition"])`,
p:["GET requests fetch data","Responses usually arrive as JSON","Check status codes: 200 means OK"],
e:[["Easy","Read API data","data = {\"city\": \"Lahore\", \"temp\": 28}. Print: Lahore: 28C using f-string.","data = {\"city\": \"Lahore\", \"temp\": 28}\n","f\"{data['city']}: {data['temp']}C\"",`data = {"city": "Lahore", "temp": 28}
print(f"{data['city']}: {data['temp']}C")`,"Lahore: 28C"],
["Medium","Parse response","import json. text = '{\"name\": \"Ali\", \"followers\": 120}'. Parse and print followers.","# import json, parse\n","json.loads(text)[\"followers\"]",`import json
text = '{"name": "Ali", "followers": 120}'
data = json.loads(text)
print(data["followers"])`,"120"],
["Hard","List from API","users = [{\"name\": \"Ali\", \"active\": True}, {\"name\": \"Bilal\", \"active\": False}, {\"name\": \"Sara\", \"active\": True}]. Print names of active users, one per line.","users = [{\"name\": \"Ali\", \"active\": True}, {\"name\": \"Bilal\", \"active\": False}, {\"name\": \"Sara\", \"active\": True}]\n","Loop with if user[\"active\"].",`users = [{"name": "Ali", "active": True}, {"name": "Bilal", "active": False}, {"name": "Sara", "active": True}]
for user in users:
    if user["active"]:
        print(user["name"])`,"Ali\nSara"]],
q:["An HTTP GET request is used to?",["Delete data","Fetch data","Send email","Compile code"],1]},
50:{s:"OOP assessment: design a small class system with constructor, methods, validation and a list of objects.",u:"جانچ: constructor، methods اور جانچ کے ساتھ چھوٹا class نظام بنائیں۔",v:930,
ex:`class Course:
    def __init__(self, title):
        self.title = title
        self.students = []
    def enroll(self, name):
        self.students.append(name)
    def count(self):
        return len(self.students)

python = Course("Python")
python.enroll("Ali")
python.enroll("Sara")
print(python.title, python.count())`,
p:["Objects can hold lists","Methods manage the object's data","Design before coding"],
e:[["Easy","Course count","Class Course(title) with students list and enroll(name). Enroll Ali and Sara, print len(course.students): 2","# class Course\n","append in enroll.",`class Course:
    def __init__(self, title):
        self.title = title
        self.students = []
    def enroll(self, name):
        self.students.append(name)

course = Course("Python")
course.enroll("Ali")
course.enroll("Sara")
print(len(course.students))`,"2"],
["Medium","Product stock","Class Product(name, stock) with sell(qty) reducing stock if enough, else print Out of stock. Create Product(\"Pen\", 10), sell 3, print stock: 7","# class Product\n","if qty <= self.stock.",`class Product:
    def __init__(self, name, stock):
        self.name = name
        self.stock = stock
    def sell(self, qty):
        if qty <= self.stock:
            self.stock -= qty
        else:
            print("Out of stock")

pen = Product("Pen", 10)
pen.sell(3)
print(pen.stock)`,"7"],
["Hard","Library","Class Library with books list, add_book(title), and show() printing each title on its own line. Add Python Basics and SEO Guide, then show().","# class Library\n","Loop self.books in show().",`class Library:
    def __init__(self):
        self.books = []
    def add_book(self, title):
        self.books.append(title)
    def show(self):
        for book in self.books:
            print(book)

library = Library()
library.add_book("Python Basics")
library.add_book("SEO Guide")
library.show()`,"Python Basics\nSEO Guide"]],
q:["Where should a list of enrolled students live in a Course class?",["Global variable","Inside the object (self.students)","In a comment","In the class name"],1]}
});

Object.assign(LESSONS, {
51:{s:"Good projects start with a plan: What problem? What inputs? What output? Break it into small functions and build step by step.",u:"اچھا پروجیکٹ منصوبے سے شروع ہوتا ہے: مسئلہ، ان پٹ، آؤٹ پٹ اور چھوٹے حصے۔",v:1310,
ex:`# Project plan: Expense Tracker
# Problem: students forget where money goes
# Input: item, amount
# Output: list + total
# Steps: add_expense(), show_expenses(), total()`,
p:["Write the problem in one sentence","List inputs and outputs","Split into small functions"],
e:[["Easy","Plan in code","Print a 3-line plan:\nProject: Quiz App\nInput: answers\nOutput: score","# print the plan\n","Three print() calls.",`print("Project: Quiz App")
print("Input: answers")
print("Output: score")`,"Project: Quiz App\nInput: answers\nOutput: score"],
["Medium","Steps list","steps = [\"Plan\", \"Code\", \"Test\", \"Share\"]. Print each with its number: 1. Plan ... using enumerate.","steps = [\"Plan\", \"Code\", \"Test\", \"Share\"]\n","for i, step in enumerate(steps, 1):",`steps = ["Plan", "Code", "Test", "Share"]
for i, step in enumerate(steps, 1):
    print(f"{i}. {step}")`,"1. Plan\n2. Code\n3. Test\n4. Share"],
["Hard","Feature check","features = {\"login\": True, \"quiz\": True, \"certificate\": False}. Print only completed features, one per line.","features = {\"login\": True, \"quiz\": True, \"certificate\": False}\n","Loop items, if value is True.",`features = {"login": True, "quiz": True, "certificate": False}
for name, done in features.items():
    if done:
        print(name)`,"login\nquiz"]],
q:["First step of a project should be?",["Write all code","Define the problem, inputs and output","Choose colours","Publish it"],1]},
52:{s:"Build a calculator function that handles +, -, *, / safely — including division by zero.",u:"کیلکولیٹر بنائیں جو جمع، تفریق، ضرب اور تقسیم محفوظ طریقے سے کرے۔",v:1310,
ex:`def calculate(a, op, b):
    if op == "+":
        return a + b
    elif op == "-":
        return a - b
    elif op == "*":
        return a * b
    elif op == "/":
        if b == 0:
            return "Error: division by zero"
        return a / b
    return "Unknown operator"

print(calculate(10, "+", 5))
print(calculate(10, "/", 0))`,
p:["One function, operator as input","Guard division by zero","Return results, print outside"],
e:[["Easy","Add and subtract","Define calculate(a, op, b) for + and -. Print calculate(10, \"+\", 5) and calculate(10, \"-\", 3).","# define calculate(a, op, b)\n","if op == \"+\" ... elif op == \"-\".",`def calculate(a, op, b):
    if op == "+":
        return a + b
    elif op == "-":
        return a - b

print(calculate(10, "+", 5))
print(calculate(10, "-", 3))`,"15\n7"],
["Medium","All four operations","Extend calculate to *, / as well. Print calculate(6, \"*\", 7) and calculate(20, \"/\", 4): 42 and 5.0","# define calculate with 4 ops\n","elif chain for each operator.",`def calculate(a, op, b):
    if op == "+":
        return a + b
    elif op == "-":
        return a - b
    elif op == "*":
        return a * b
    elif op == "/":
        return a / b

print(calculate(6, "*", 7))
print(calculate(20, "/", 4))`,"42\n5.0"],
["Hard","Safe calculator","Add division-by-zero protection returning \"Error: division by zero\", and \"Unknown operator\" otherwise. Print calculate(10, \"/\", 0) and calculate(2, \"^\", 3).","# define safe calculate\n","Check b == 0 inside the / branch.",`def calculate(a, op, b):
    if op == "+":
        return a + b
    elif op == "-":
        return a - b
    elif op == "*":
        return a * b
    elif op == "/":
        if b == 0:
            return "Error: division by zero"
        return a / b
    return "Unknown operator"

print(calculate(10, "/", 0))
print(calculate(2, "^", 3))`,"Error: division by zero\nUnknown operator"]],
q:["Why guard b == 0 before dividing?",["Speed","Division by zero crashes with ZeroDivisionError","Style","It changes the result"],1]},
53:{s:"A guessing game combines loops, conditions and input. Here the secret is fixed so the checker can verify; on your computer use random.randint for a new secret each time.",u:"اندازے والا کھیل loop، شرط اور input کو ملاتا ہے۔",v:1310,
ex:`secret = 7
guesses = [3, 9, 7]
for guess in guesses:
    if guess < secret:
        print(guess, "too low")
    elif guess > secret:
        print(guess, "too high")
    else:
        print(guess, "correct!")
        break`,
p:["Compare guess with secret","break when correct","random.randint(1, 10) for a real game"],
e:[["Easy","One guess","secret = 7, guess = 5. Print Too low / Too high / Correct! correctly.","secret = 7\nguess = 5\n","if/elif/else comparing guess.",`secret = 7
guess = 5
if guess < secret:
    print("Too low")
elif guess > secret:
    print("Too high")
else:
    print("Correct!")`,"Too low"],
["Medium","Guess from input","secret = 7. Read a guess with int(input()) and print Too low / Too high / Correct!.\n(Test input: 7)","secret = 7\nguess = int(input(\"Guess: \"))\n","Same comparison after input.",`secret = 7
guess = int(input("Guess: "))
if guess < secret:
    print("Too low")
elif guess > secret:
    print("Too high")
else:
    print("Correct!")`,"Correct!","7"],
["Hard","Count attempts","secret = 7, guesses = [2, 5, 7]. Loop, count attempts, stop at correct, print: Correct in 3 attempts","secret = 7\nguesses = [2, 5, 7]\n","attempts += 1 each round, break on match.",`secret = 7
guesses = [2, 5, 7]
attempts = 0
for guess in guesses:
    attempts += 1
    if guess == secret:
        break
print(f"Correct in {attempts} attempts")`,"Correct in 3 attempts"]],
q:["Which module picks a random secret number?",["math","random","json","os"],1]},
54:{s:"A quiz app stores questions as data, loops through them, checks answers and reports a score.",u:"کوئز ایپ سوالات کو ڈیٹا میں رکھتی ہے، جواب جانچتی ہے اور اسکور بتاتی ہے۔",v:1310,
ex:`questions = [
    {"q": "2 + 2?", "answer": "4"},
    {"q": "Capital of Pakistan?", "answer": "Islamabad"},
]
answers = ["4", "Lahore"]
score = 0
for item, given in zip(questions, answers):
    if given.lower() == item["answer"].lower():
        score += 1
print(f"Score: {score}/{len(questions)}")`,
p:["Questions as list of dicts","Compare lower-cased answers","zip pairs questions with answers"],
e:[["Easy","One question","question = {\"q\": \"2+2?\", \"answer\": \"4\"}, given = \"4\". Print Correct! or Wrong.","question = {\"q\": \"2+2?\", \"answer\": \"4\"}\ngiven = \"4\"\n","Compare given with question[\"answer\"].",`question = {"q": "2+2?", "answer": "4"}
given = "4"
if given == question["answer"]:
    print("Correct!")
else:
    print("Wrong")`,"Correct!"],
["Medium","Score two","Two questions with answers 4 and Islamabad; given answers 4 and Lahore. Print Score: 1/2","questions = [{\"answer\": \"4\"}, {\"answer\": \"Islamabad\"}]\nanswers = [\"4\", \"Lahore\"]\n","Loop with zip, count matches.",`questions = [{"answer": "4"}, {"answer": "Islamabad"}]
answers = ["4", "Lahore"]
score = 0
for item, given in zip(questions, answers):
    if given == item["answer"]:
        score += 1
print(f"Score: {score}/{len(questions)}")`,"Score: 1/2"],
["Hard","Quiz from input","Ask with input(): What is 5 + 5? If the answer is 10 print Correct! Score: 1/1 else Wrong. Score: 0/1 (two lines when correct).\n(Test input: 10)","answer = input(\"What is 5 + 5? \")\n","Compare answer == \"10\".",`answer = input("What is 5 + 5? ")
if answer == "10":
    print("Correct!")
    print("Score: 1/1")
else:
    print("Wrong")
    print("Score: 0/1")`,"Correct!\nScore: 1/1","10"]],
q:["Best structure for quiz questions?",["One long string","List of dictionaries","Set of numbers","Tuple of tuples only"],1]},
55:{s:"A contact book is a dictionary of names to phone numbers with add, search and list operations.",u:"رابطوں کی کتاب نام اور نمبر کی dictionary ہے: شامل کریں، تلاش کریں، دکھائیں۔",v:1310,
ex:`contacts = {"Ali": "0300-111", "Sara": "0300-222"}
contacts["Bilal"] = "0300-333"
print(contacts.get("Sara", "Not found"))
for name in sorted(contacts):
    print(name, contacts[name])`,
p:["Dict maps name → number",".get() for safe search","sorted() for alphabetical listing"],
e:[["Easy","Find a contact","contacts = {\"Ali\": \"0300-111\"}. Print contacts.get(\"Ali\", \"Not found\").","contacts = {\"Ali\": \"0300-111\"}\n","Use .get with default.",`contacts = {"Ali": "0300-111"}
print(contacts.get("Ali", "Not found"))`,"0300-111"],
["Medium","Add and search","Start empty dict. Add Sara: 0300-222. Search for Bilal with .get and print Not found.","contacts = {}\n","Add, then .get(\"Bilal\", \"Not found\").",`contacts = {}
contacts["Sara"] = "0300-222"
print(contacts.get("Bilal", "Not found"))`,"Not found"],
["Hard","List sorted","contacts = {\"Sara\": \"2\", \"Ali\": \"1\", \"Bilal\": \"3\"}. Print name: number lines in alphabetical order.","contacts = {\"Sara\": \"2\", \"Ali\": \"1\", \"Bilal\": \"3\"}\n","for name in sorted(contacts):",`contacts = {"Sara": "2", "Ali": "1", "Bilal": "3"}
for name in sorted(contacts):
    print(f"{name}: {contacts[name]}")`,"Ali: 1\nBilal: 3\nSara: 2"]],
q:["Searching a dict safely uses?",["dict.find()",".get(key, default)","dict.search()","index()"],1]},
56:{s:"An expense tracker records items and amounts, then reports the total and the biggest expense — the final project of the Urdu video course.",u:"اخراجات کا ریکارڈ: چیزیں اور رقوم لکھیں، کل اور سب سے بڑا خرچ معلوم کریں۔",v:1310,
ex:`expenses = [
    {"item": "Books", "amount": 800},
    {"item": "Transport", "amount": 500},
    {"item": "Food", "amount": 1200},
]
total = sum(e["amount"] for e in expenses)
biggest = max(expenses, key=lambda e: e["amount"])
print("Total:", total)
print("Biggest:", biggest["item"], biggest["amount"])`,
p:["Expenses as list of dicts","sum with a generator","max with key finds the biggest"],
e:[["Easy","Total expenses","expenses amounts are 300, 200, 500 in dicts. Print the total: 1000","expenses = [{\"amount\": 300}, {\"amount\": 200}, {\"amount\": 500}]\n","sum(e[\"amount\"] for e in expenses)",`expenses = [{"amount": 300}, {"amount": 200}, {"amount": 500}]
print(sum(e["amount"] for e in expenses))`,"1000"],
["Medium","Add expense","expenses = []. Define add(item, amount) appending a dict. Add Books 800 and Food 1200, print total: 2000","expenses = []\n# define add(item, amount)\n","append({\"item\": item, \"amount\": amount})",`expenses = []

def add(item, amount):
    expenses.append({"item": item, "amount": amount})

add("Books", 800)
add("Food", 1200)
print(sum(e["amount"] for e in expenses))`,"2000"],
["Hard","Biggest expense","expenses = Books 800, Transport 500, Food 1200 (dicts). Print: Biggest: Food 1200","expenses = [{\"item\": \"Books\", \"amount\": 800}, {\"item\": \"Transport\", \"amount\": 500}, {\"item\": \"Food\", \"amount\": 1200}]\n","max with key=lambda e: e[\"amount\"]",`expenses = [{"item": "Books", "amount": 800}, {"item": "Transport", "amount": 500}, {"item": "Food", "amount": 1200}]
biggest = max(expenses, key=lambda e: e["amount"])
print("Biggest:", biggest["item"], biggest["amount"])`,"Biggest: Food 1200"]],
q:["max(expenses, key=lambda e: e[\"amount\"]) returns?",["The largest amount number","The expense dict with largest amount","The first expense","Error"],1]},
57:{s:"Student management with persistence: keep records in a list, save them as JSON to a file, load them back — data survives between runs.",u:"طلبہ کا ریکارڈ JSON فائل میں محفوظ کریں تاکہ ڈیٹا اگلی بار بھی ملے۔",v:1100,
ex:`import json

students = [{"name": "Ali", "marks": 85}]
with open("students.json", "w") as f:
    json.dump(students, f)

with open("students.json") as f:
    loaded = json.load(f)
print(loaded[0]["name"], loaded[0]["marks"])`,
p:["json.dump saves, json.load reads","Records as list of dicts","Files make data permanent"],
e:[["Easy","Save one student","import json. Save [{\"name\": \"Ali\", \"marks\": 85}] to students.json, load it, print the name.","# import json, save, load, print\n","json.dump then json.load.",`import json
students = [{"name": "Ali", "marks": 85}]
with open("students.json", "w") as f:
    json.dump(students, f)

with open("students.json") as f:
    loaded = json.load(f)
print(loaded[0]["name"])`,"Ali"],
["Medium","Add then save","students = [{\"name\": \"Ali\", \"marks\": 85}]. Append Sara 92, save to JSON, load, print count: 2","students = [{\"name\": \"Ali\", \"marks\": 85}]\n","Append before saving.",`import json
students = [{"name": "Ali", "marks": 85}]
students.append({"name": "Sara", "marks": 92})
with open("students.json", "w") as f:
    json.dump(students, f)

with open("students.json") as f:
    loaded = json.load(f)
print(len(loaded))`,"2"],
["Hard","Report from file","Save Ali 85 and Sara 92 to students.json, load, and print each as Name: marks lines.","# save two students, load, report\n","Loop loaded records.",`import json
students = [{"name": "Ali", "marks": 85}, {"name": "Sara", "marks": 92}]
with open("students.json", "w") as f:
    json.dump(students, f)

with open("students.json") as f:
    loaded = json.load(f)
for s in loaded:
    print(f"{s['name']}: {s['marks']}")`,"Ali: 85\nSara: 92"]],
q:["Why save records to a JSON file?",["It runs faster","Data survives after the program closes","It looks pretty","Python requires it"],1]},
58:{s:"API mini project: process a list of records like an API response — filter, sort and summarise. The same code works on live data fetched with requests on your computer.",u:"API سے آئے ڈیٹا کو چھانٹنا، ترتیب دینا اور خلاصہ بنانا سیکھیں۔",v:1100,
ex:`posts = [
    {"title": "SEO Basics", "likes": 120},
    {"title": "Python Tips", "likes": 340},
    {"title": "Web Design", "likes": 90},
]
popular = [p for p in posts if p["likes"] >= 100]
for p in sorted(popular, key=lambda p: p["likes"], reverse=True):
    print(p["title"], p["likes"])`,
p:["Filter with comprehension","Sort with key + reverse","Summarise with sum/max"],
e:[["Easy","Popular posts","posts likes: A=50, B=150 (dicts with title/likes). Print titles with likes >= 100.","posts = [{\"title\": \"A\", \"likes\": 50}, {\"title\": \"B\", \"likes\": 150}]\n","Loop with if.",`posts = [{"title": "A", "likes": 50}, {"title": "B", "likes": 150}]
for p in posts:
    if p["likes"] >= 100:
        print(p["title"])`,"B"],
["Medium","Total likes","posts likes are 120, 340, 90. Print total likes: 550","posts = [{\"likes\": 120}, {\"likes\": 340}, {\"likes\": 90}]\n","sum(p[\"likes\"] for p in posts)",`posts = [{"likes": 120}, {"likes": 340}, {"likes": 90}]
print(sum(p["likes"] for p in posts))`,"550"],
["Hard","Top post","posts = SEO Basics 120, Python Tips 340, Web Design 90. Print: Top: Python Tips (340 likes)","posts = [{\"title\": \"SEO Basics\", \"likes\": 120}, {\"title\": \"Python Tips\", \"likes\": 340}, {\"title\": \"Web Design\", \"likes\": 90}]\n","max with key, then f-string.",`posts = [{"title": "SEO Basics", "likes": 120}, {"title": "Python Tips", "likes": 340}, {"title": "Web Design", "likes": 90}]
top = max(posts, key=lambda p: p["likes"])
print(f"Top: {top['title']} ({top['likes']} likes)")`,"Top: Python Tips (340 likes)"]],
q:["On your own computer, which library commonly fetches API data?",["requests","pygame","tkinter","sqlite3"],0]},
59:{s:"Capstone: combine everything into one small complete program — data, functions, conditions, loops and a clear report. This is your portfolio piece.",u:"آخری بڑا پروجیکٹ: سیکھا ہوا سب کچھ ایک مکمل پروگرام میں جوڑیں۔",v:1310,
ex:`def report(students):
    for s in students:
        status = "Pass" if s["marks"] >= 50 else "Fail"
        print(f"{s['name']}: {s['marks']} ({status})")
    average = sum(s["marks"] for s in students) / len(students)
    print(f"Class average: {average}")

report([
    {"name": "Ali", "marks": 85},
    {"name": "Bilal", "marks": 40},
    {"name": "Sara", "marks": 92},
])`,
p:["Plan, then build in pieces","Functions keep it organised","Test with sample data"],
e:[["Easy","Mini report","students = Ali 85, Sara 92. Print Name: marks lines using a loop.","students = [{\"name\": \"Ali\", \"marks\": 85}, {\"name\": \"Sara\", \"marks\": 92}]\n","for s in students: f-string.",`students = [{"name": "Ali", "marks": 85}, {"name": "Sara", "marks": 92}]
for s in students:
    print(f"{s['name']}: {s['marks']}")`,"Ali: 85\nSara: 92"],
["Medium","Report with status","Ali 85, Bilal 40. Print Ali: 85 (Pass) and Bilal: 40 (Fail).","students = [{\"name\": \"Ali\", \"marks\": 85}, {\"name\": \"Bilal\", \"marks\": 40}]\n","status = \"Pass\" if marks >= 50 else \"Fail\"",`students = [{"name": "Ali", "marks": 85}, {"name": "Bilal", "marks": 40}]
for s in students:
    status = "Pass" if s["marks"] >= 50 else "Fail"
    print(f"{s['name']}: {s['marks']} ({status})")`,"Ali: 85 (Pass)\nBilal: 40 (Fail)"],
["Hard","Full capstone report","Define report(students) printing each Name: marks (Status), then Class average: X. Use Ali 85, Bilal 40, Sara 92. Average is 72.33333333333333 — print round(average, 1) so it shows 72.3.","# define report(students), call it\n","round(average, 1) for a clean average.",`def report(students):
    for s in students:
        status = "Pass" if s["marks"] >= 50 else "Fail"
        print(f"{s['name']}: {s['marks']} ({status})")
    average = sum(s["marks"] for s in students) / len(students)
    print(f"Class average: {round(average, 1)}")

report([
    {"name": "Ali", "marks": 85},
    {"name": "Bilal", "marks": 40},
    {"name": "Sara", "marks": 92},
])`,"Ali: 85 (Pass)\nBilal: 40 (Fail)\nSara: 92 (Pass)\nClass average: 72.3"]],
q:["A capstone project should mainly show?",["Copied code","Combined skills in a complete working program","Only theory","The longest code"],1]},
60:{s:"Final exam: mixed problems from the whole course. Solve all three, pass the quiz, complete every day — then your Py-Aura completion certificate unlocks.",u:"آخری امتحان: پورے کورس کے ملے جلے مسائل۔ سب حل کریں تو سرٹیفکیٹ کھلے گا۔",v:1310,
ex:`# Final check — you can now read, write and debug Python.
skills = ["variables", "loops", "functions", "OOP", "files", "JSON"]
for skill in skills:
    print("Learned:", skill)`,
p:["Read each problem fully before coding","Test with the given values","Keep building: one small project every week"],
e:[["Easy","Final warmup","Print the squares of 1 to 5 as a list using a comprehension: [1, 4, 9, 16, 25]","# comprehension\n","[x*x for x in range(1, 6)]",`print([x * x for x in range(1, 6)])`,"[1, 4, 9, 16, 25]"],
["Medium","Final function","Define is_prime(n) returning True if n is prime (check divisors 2..n-1). Print is_prime(7) and is_prime(8).","# define is_prime(n)\n","Loop divisors; return False on a divisor, else True.",`def is_prime(n):
    if n < 2:
        return False
    for i in range(2, n):
        if n % i == 0:
            return False
    return True

print(is_prime(7))
print(is_prime(8))`,"True\nFalse"],
["Hard","Final program","students = Ali 85, Bilal 40, Sara 92. Print passed names joined by comma+space using a comprehension and join: Ali, Sara. Then print the class average rounded to 1 decimal: 72.3","students = [{\"name\": \"Ali\", \"marks\": 85}, {\"name\": \"Bilal\", \"marks\": 40}, {\"name\": \"Sara\", \"marks\": 92}]\n","\", \".join([...]) and round(average, 1).",`students = [{"name": "Ali", "marks": 85}, {"name": "Bilal", "marks": 40}, {"name": "Sara", "marks": 92}]
passed = [s["name"] for s in students if s["marks"] >= 50]
print(", ".join(passed))
average = sum(s["marks"] for s in students) / len(students)
print(round(average, 1))`,"Ali, Sara\n72.3"]],
q:["Best next step after this course?",["Stop coding","Build small projects weekly and share them","Memorise syntax only","Wait for a perfect course"],1]}
});

function getLessonForDay(dayNumber) {
  const raw = LESSONS[dayNumber];
  const phase = PHASES[Math.floor((dayNumber - 1) / 10)];
  return {
    day: dayNumber,
    title: SYLLABUS_TITLES[dayNumber - 1],
    phase: phase,
    summary: raw.s,
    urduSummary: raw.u,
    videoStart: raw.v,
    exampleCode: raw.ex,
    keyPoints: raw.p,
    goals: [
      "Watch the video segment (ویڈیو دیکھیں)",
      "Read the example and key points (مثال سمجھیں)",
      "Solve Easy, Medium and Hard problems (تینوں مسائل حل کریں)",
      "Pass the knowledge quiz (کوئز پاس کریں)"
    ],
    exercises: raw.e.map((ex, i) => ({
      id: "d" + dayNumber + "_e" + (i + 1),
      level: ex[0],
      title: ex[1],
      prompt: ex[2],
      starter: ex[3],
      hint: ex[4],
      solution: ex[5],
      expectedOutput: ex[6],
      inputValues: ex[7] || ""
    })),
    quiz: { question: raw.q[0], options: raw.q[1], answerIndex: raw.q[2] }
  };
}
