// Py-Aura curriculum — 90 real lessons in 3 levels of 30 days.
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
print(contacts.get("Guest", "Not found"))`,"Not found"],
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
      "Solve 12 problems in 3 parts — at least 9 to complete the day (12 مسائل، 3 حصے)",
      "Pass the quiz and vote in the lesson poll (کوئز اور پول)"
    ],
    exercises: buildDayExercises(dayNumber, raw),
    quiz: { question: raw.q[0], options: raw.q[1], answerIndex: raw.q[2] },
    poll: buildLessonPoll(dayNumber),
    project: MINI_PROJECTS[dayNumber] || null
  };
}

// ===== 12 exercises per day in 3 parts (Easy x4, Medium x4, Hard x4) =====
// The first exercise in each part is the hand-written core problem above;
// the other three are topic-matched practice variants with different values,
// names and contexts per day. Every solution is test-verified.
function px(level, title, prompt, starter, hint, solution, expected, input) {
  return [level, title, prompt, starter, hint, solution, expected, input || ""];
}
function practiceCtx(day) {
  const names = ["Ali", "Sara", "Bilal", "Fatima", "Usman", "Ayesha", "Hamza", "Maryam"];
  const cities = ["Multan", "Lahore", "Karachi", "Faisalabad", "Rawalpindi", "Peshawar"];
  const items = ["Notebook", "Pen", "Book", "Bag", "Bottle", "Course"];
  return {
    day: day,
    name: names[day % names.length],
    name2: names[(day + 3) % names.length],
    city: cities[day % cities.length],
    item: items[day % items.length],
    a: day + 3,
    b: (day % 7) + 2,
    price: 100 + day * 10,
    marks: 45 + (day % 6) * 10
  };
}
function familyForDay(day) {
  if (day <= 2) return "print";
  if (day <= 4) return "variables";
  if (day <= 6) return "input";
  if (day === 7) return "operators";
  if (day <= 9) return "strings";
  if (day === 10) return "foundation";
  if (day <= 15) return "conditions";
  if (day <= 20) return "loops";
  if (day <= 24) return "lists";
  if (day <= 26) return "dicts";
  if (day <= 30) return "data";
  if (day <= 35) return "functions";
  if (day <= 40) return "intermediate";
  if (day <= 46) return "oop";
  if (day <= 50) return "jsonapi";
  if (day <= 60) return "projects";
  return "advanced";
}
function buildDayExercises(day, raw) {
  const c = practiceCtx(day);
  const extra = PRACTICE_BUILDERS[familyForDay(day)](day, c);
  const byLevel = level => [raw.e.find(e => e[0] === level)].concat(extra.filter(e => e[0] === level));
  const all = [].concat(byLevel("Easy"), byLevel("Medium"), byLevel("Hard"));
  return all.map((ex, i) => ({
    id: "d" + day + "_e" + (i + 1),
    level: ex[0],
    part: Math.floor(i / 4) + 1,
    title: ex[1],
    prompt: ex[2],
    starter: ex[3],
    hint: ex[4],
    solution: ex[5],
    expectedOutput: ex[6],
    inputValues: ex[7] || ""
  }));
}

const PRACTICE_BUILDERS = {
  print: (d, c) => [
    px("Easy", "Print a greeting", `Print exactly: Assalamu alaikum, ${c.name}!`, "# print the greeting\n", "Use print() with the exact text.", `print("Assalamu alaikum, ${c.name}!")`, `Assalamu alaikum, ${c.name}!`),
    px("Easy", "Print a number", `Print the number ${c.a * 10} (no quotes).`, "# print the number\n", "Numbers need no quotation marks.", `print(${c.a * 10})`, `${c.a * 10}`),
    px("Easy", "Two facts", `Print two lines:\nCity: ${c.city}\nDay: ${d}`, "# two print() calls\n", "One print() per line.", `print("City: ${c.city}")\nprint("Day: ${d}")`, `City: ${c.city}\nDay: ${d}`),
    px("Medium", "Comma print", `In ONE print() with commas, print: ${c.name} scored ${c.marks} marks`, `print("${c.name}", "scored", ...)\n`, "Pass each part separated by commas.", `print("${c.name}", "scored", ${c.marks}, "marks")`, `${c.name} scored ${c.marks} marks`),
    px("Medium", "Custom separator", `Print ${c.a}-${c.b}-${d} using print() with sep="-".`, "# use sep\n", `print(${c.a}, ${c.b}, ${d}, sep="-")`, `print(${c.a}, ${c.b}, ${d}, sep="-")`, `${c.a}-${c.b}-${d}`),
    px("Medium", "Comment your code", `Write a comment explaining the next line, then print: Py-Aura Day ${d}`, "# comment first\n", "Comment with #, then print().", `# Day ${d} practice\nprint("Py-Aura Day ${d}")`, `Py-Aura Day ${d}`),
    px("Hard", "Name badge", `Print a 3-line badge:\n===\n${c.name}\n===`, "# three print() calls\n", "One print() per line.", `print("===")\nprint("${c.name}")\nprint("===")`, `===\n${c.name}\n===`),
    px("Hard", "Receipt lines", `Print three lines:\nItem: ${c.item}\nPrice: Rs ${c.price}\nThank you!`, "# three print() calls\n", "Match the text exactly.", `print("Item: ${c.item}")\nprint("Price: Rs ${c.price}")\nprint("Thank you!")`, `Item: ${c.item}\nPrice: Rs ${c.price}\nThank you!`),
    px("Hard", "End parameter", `Print "Py" and "-Aura" on ONE line using end="" in the first print(). Output: Py-Aura`, "# use end=\"\"\n", "print(\"Py\", end=\"\") then print(\"-Aura\").", `print("Py", end="")\nprint("-Aura")`, "Py-Aura")
  ],
  variables: (d, c) => [
    px("Easy", "Store a city", `Create city = "${c.city}" and print it.`, "city = \"\"\n", "Assign, then print(city).", `city = "${c.city}"\nprint(city)`, c.city),
    px("Easy", "Store marks", `Create marks = ${c.marks} and print marks.`, "marks = 0\n", "Assign the number, then print.", `marks = ${c.marks}\nprint(marks)`, `${c.marks}`),
    px("Easy", "Type check", `Print the type of ${c.price}. Expected: <class 'int'>`, "# print the type\n", "print(type(...))", `print(type(${c.price}))`, "<class 'int'>"),
    px("Medium", "Update a value", `Set balance = ${c.price}, add ${c.b * 10} to it with +=, print balance.`, `balance = ${c.price}\n# add here\n`, "balance += amount", `balance = ${c.price}\nbalance += ${c.b * 10}\nprint(balance)`, `${c.price + c.b * 10}`),
    px("Medium", "Two variables", `name = "${c.name}", course = "Python". Print: ${c.name} is learning Python using the variables.`, `name = "${c.name}"\ncourse = "Python"\n`, "print(name, \"is learning\", course)", `name = "${c.name}"\ncourse = "Python"\nprint(name, "is learning", course)`, `${c.name} is learning Python`),
    px("Medium", "Types together", `Print type of True and type of 2.5 on separate lines.`, "# two print() calls\n", "bool and float.", `print(type(True))\nprint(type(2.5))`, "<class 'bool'>\n<class 'float'>"),
    px("Hard", "Swap names", `first = "${c.name}", second = "${c.name2}". Swap them and print first and second on one line.`, `first = "${c.name}"\nsecond = "${c.name2}"\n# swap here\nprint(first, second)\n`, "first, second = second, first", `first = "${c.name}"\nsecond = "${c.name2}"\nfirst, second = second, first\nprint(first, second)`, `${c.name2} ${c.name}`),
    px("Hard", "Total from variables", `price = ${c.price}, qty = ${c.b}. Print the total cost: ${c.price * c.b}`, `price = ${c.price}\nqty = ${c.b}\n`, "print(price * qty)", `price = ${c.price}\nqty = ${c.b}\nprint(price * qty)`, `${c.price * c.b}`),
    px("Hard", "Counter", `count = 0. Increase it by 1 three times using +=, print count: 3`, "count = 0\n# increase three times\n", "count += 1 repeated.", `count = 0\ncount += 1\ncount += 1\ncount += 1\nprint(count)`, "3")
  ],
  input: (d, c) => [
    px("Easy", "Read a city", `Read a city with input() and print: Welcome to ${c.city}\n(Test input: ${c.city})`, "city = input(\"City: \")\n", "print(\"Welcome to\", city)", `city = input("City: ")\nprint("Welcome to", city)`, `Welcome to ${c.city}`, c.city),
    px("Easy", "Echo a word", `Read a word and print it twice on one line separated by a space.\n(Test input: Python)`, "word = input(\"Word: \")\n", "print(word, word)", `word = input("Word: ")\nprint(word, word)`, "Python Python", "Python"),
    px("Easy", "Convert text", `Convert "${c.a}" to int, add ${c.b}, print the result.`, "# convert and print\n", `int("${c.a}") + ${c.b}`, `print(int("${c.a}") + ${c.b})`, `${c.a + c.b}`),
    px("Medium", "Age in 5 years", `Read age, convert to int, print age + 5.\n(Test input: ${c.a + 10})`, "age = int(input(\"Age: \"))\n", "Print age + 5.", `age = int(input("Age: "))\nprint(age + 5)`, `${c.a + 15}`, `${c.a + 10}`),
    px("Medium", "Bill from input", `Read price and qty (both numbers), print price * qty.\n(Test inputs: ${c.price}, ${c.b})`, "price = int(input(\"Price: \"))\nqty = int(input(\"Qty: \"))\n", "Convert both, then multiply.", `price = int(input("Price: "))\nqty = int(input("Qty: "))\nprint(price * qty)`, `${c.price * c.b}`, `${c.price}\n${c.b}`),
    px("Medium", "Float conversion", `Convert "2.5" to float, multiply by ${c.b}, print the result.`, "# convert and print\n", "float(\"2.5\") * number", `print(float("2.5") * ${c.b})`, `${(2.5 * c.b).toFixed(1)}`),
    px("Hard", "Profile line", `Read name and city, print with an f-string: ${c.name} from ${c.city}\n(Test inputs: ${c.name}, ${c.city})`, "name = input(\"Name: \")\ncity = input(\"City: \")\n", "f\"{name} from {city}\"", `name = input("Name: ")\ncity = input("City: ")\nprint(f"{name} from {city}")`, `${c.name} from ${c.city}`, `${c.name}\n${c.city}`),
    px("Hard", "Marks total", `Read two marks, convert both, print their total.\n(Test inputs: ${c.marks}, ${c.b * 5})`, "a = int(input(\"Mark 1: \"))\nb = int(input(\"Mark 2: \"))\n", "Print a + b.", `a = int(input("Mark 1: "))\nb = int(input("Mark 2: "))\nprint(a + b)`, `${c.marks + c.b * 5}`, `${c.marks}\n${c.b * 5}`),
    px("Hard", "Number to text", `n = ${c.a}. Convert to str and print: Day ${c.a} complete using + joining.`, `n = ${c.a}\n`, "\"Day \" + str(n) + \" complete\"", `n = ${c.a}\nprint("Day " + str(n) + " complete")`, `Day ${c.a} complete`)
  ],
  operators: (d, c) => [
    px("Easy", "Add and multiply", `Print ${c.a} + ${c.b} and ${c.a} * ${c.b} on separate lines.`, "# two print() calls\n", "One operation per print.", `print(${c.a} + ${c.b})\nprint(${c.a} * ${c.b})`, `${c.a + c.b}\n${c.a * c.b}`),
    px("Easy", "Subtract", `Print ${c.price} - ${c.b * 10}.`, "# print the answer\n", "Direct subtraction.", `print(${c.price} - ${c.b * 10})`, `${c.price - c.b * 10}`),
    px("Easy", "Power", `Print ${c.b} ** 2.`, "# print the square\n", "** means power.", `print(${c.b} ** 2)`, `${c.b * c.b}`),
    px("Medium", "Whole division", `Print ${c.price} // ${c.b} and ${c.price} % ${c.b} on separate lines.`, "# // then %\n", "// whole part, % remainder.", `print(${c.price} // ${c.b})\nprint(${c.price} % ${c.b})`, `${Math.floor(c.price / c.b)}\n${c.price % c.b}`),
    px("Medium", "Discount amount", `price = ${c.price}. Print 20% discount amount as price * 20 // 100.`, `price = ${c.price}\n`, "price * 20 // 100", `price = ${c.price}\nprint(price * 20 // 100)`, `${Math.floor(c.price * 20 / 100)}`),
    px("Medium", "Order of operations", `Print 2 + 3 * ${c.b} (multiplication first).`, "# print the result\n", "Python multiplies before adding.", `print(2 + 3 * ${c.b})`, `${2 + 3 * c.b}`),
    px("Hard", "Change calculation", `You pay Rs 1000 for items costing Rs ${c.price}. Print the change.`, "# print the change\n", "1000 - price.", `print(1000 - ${c.price})`, `${1000 - c.price}`),
    px("Hard", "Groups and leftovers", `${c.a * 3} students in groups of ${c.b}: print full groups, then leftovers, each on its own line.`, "# // and %\n", "Groups with //, leftovers with %.", `print(${c.a * 3} // ${c.b})\nprint(${c.a * 3} % ${c.b})`, `${Math.floor(c.a * 3 / c.b)}\n${(c.a * 3) % c.b}`),
    px("Hard", "Average of three", `Print the average of ${c.marks}, ${c.marks + 10} and ${c.marks + 20} as a float.`, "# add then divide by 3\n", "(a + b + c) / 3", `print((${c.marks} + ${c.marks + 10} + ${c.marks + 20}) / 3)`, `${((c.marks * 3 + 30) / 3).toFixed(1)}`)
  ],
  strings: (d, c) => [
    px("Easy", "Join words", `Print "Py" + "-Aura" joined with +.`, "# join and print\n", "\"Py\" + \"-Aura\"", `print("Py" + "-Aura")`, "Py-Aura"),
    px("Easy", "Length", `Print len("${c.city}").`, "# print the length\n", "len() counts letters.", `print(len("${c.city}"))`, `${c.city.length}`),
    px("Easy", "Upper case", `Print "${c.name.toLowerCase()}" in upper case using a method.`, "# use .upper()\n", "\"text\".upper()", `print("${c.name.toLowerCase()}".upper())`, c.name.toUpperCase()),
    px("Medium", "f-string bill", `item = "${c.item}", price = ${c.price}. Print with f-string: ${c.item}: Rs ${c.price}`, `item = "${c.item}"\nprice = ${c.price}\n`, "f\"{item}: Rs {price}\"", `item = "${c.item}"\nprice = ${c.price}\nprint(f"{item}: Rs {price}")`, `${c.item}: Rs ${c.price}`),
    px("Medium", "Slice a word", `word = "Python". Print word[0:3]: Pyt`, "word = \"Python\"\n", "Slice [0:3] takes first three.", `word = "Python"\nprint(word[0:3])`, "Pyt"),
    px("Medium", "Replace a word", `Print "I love Java" with Java replaced by Python.`, "# use .replace()\n", ".replace(\"Java\", \"Python\")", `print("I love Java".replace("Java", "Python"))`, "I love Python"),
    px("Hard", "Initials", `name = "${c.name} ${c.name2}". Split it and print initials like ${c.name[0]}.${c.name2[0]}.`, `name = "${c.name} ${c.name2}"\n`, "parts = name.split(); parts[0][0] etc.", `name = "${c.name} ${c.name2}"\nparts = name.split()\nprint(f"{parts[0][0]}.{parts[1][0]}.")`, `${c.name[0]}.${c.name2[0]}.`),
    px("Hard", "Clean and title", `text = "  ${c.name.toLowerCase()} from ${c.city.toLowerCase()}  ". Print it stripped and title-cased.`, `text = "  ${c.name.toLowerCase()} from ${c.city.toLowerCase()}  "\n`, "text.strip().title()", `text = "  ${c.name.toLowerCase()} from ${c.city.toLowerCase()}  "\nprint(text.strip().title())`, `${c.name} From ${c.city}`),
    px("Hard", "Count a letter", `Print how many times "a" appears in "banana" using .count().`, "# use .count()\n", "\"banana\".count(\"a\")", `print("banana".count("a"))`, "3")
  ],
  foundation: (d, c) => [
    px("Easy", "Profile print", `name = "${c.name}", city = "${c.city}". Print: ${c.name} (${c.city}) with an f-string.`, `name = "${c.name}"\ncity = "${c.city}"\n`, "f\"{name} ({city})\"", `name = "${c.name}"\ncity = "${c.city}"\nprint(f"{name} ({city})")`, `${c.name} (${c.city})`),
    px("Easy", "Marks type", `marks = "${c.marks}". Convert to int, add 5, print.`, `marks = "${c.marks}"\n`, "int(marks) + 5", `marks = "${c.marks}"\nprint(int(marks) + 5)`, `${c.marks + 5}`),
    px("Easy", "Shout the course", `Print "python course" title-cased.`, "# use .title()\n", "\"python course\".title()", `print("python course".title())`, "Python Course"),
    px("Medium", "Shopping total", `Read price and qty, print total with f-string: Total: Rs ${c.price * c.b}\n(Test inputs: ${c.price}, ${c.b})`, "price = int(input(\"Price: \"))\nqty = int(input(\"Qty: \"))\n", "f\"Total: Rs {price * qty}\"", `price = int(input("Price: "))\nqty = int(input("Qty: "))\nprint(f"Total: Rs {price * qty}")`, `Total: Rs ${c.price * c.b}`, `${c.price}\n${c.b}`),
    px("Medium", "Word length", `Read a word and print its length.\n(Test input: ${c.city})`, "word = input(\"Word: \")\n", "print(len(word))", `word = input("Word: ")\nprint(len(word))`, `${c.city.length}`, c.city),
    px("Medium", "Temperature label", `temp = ${c.b + 25}. Print with f-string: Temperature: ${c.b + 25}C`, `temp = ${c.b + 25}\n`, "f\"Temperature: {temp}C\"", `temp = ${c.b + 25}\nprint(f"Temperature: {temp}C")`, `Temperature: ${c.b + 25}C`),
    px("Hard", "Student card", `Read name and marks, print two lines: Name: ${c.name} / Marks: ${c.marks}/100\n(Test inputs: ${c.name}, ${c.marks})`, "name = input(\"Name: \")\nmarks = int(input(\"Marks: \"))\n", "Two f-string prints.", `name = input("Name: ")\nmarks = int(input("Marks: "))\nprint(f"Name: {name}")\nprint(f"Marks: {marks}/100")`, `Name: ${c.name}\nMarks: ${c.marks}/100`, `${c.name}\n${c.marks}`),
    px("Hard", "Discount bill", `price = ${c.price}. After 10% discount print final price as float: ${c.price * 0.9}`, `price = ${c.price}\n`, "price * 0.9", `price = ${c.price}\nprint(price * 0.9)`, `${(c.price * 0.9).toFixed(1)}`),
    px("Hard", "Username maker", `name = "${c.name} ${c.name2}". Print a username: lower case, space replaced by underscore.`, `name = "${c.name} ${c.name2}"\n`, "name.lower().replace(\" \", \"_\")", `name = "${c.name} ${c.name2}"\nprint(name.lower().replace(" ", "_"))`, `${c.name.toLowerCase()}_${c.name2.toLowerCase()}`)
  ],
  conditions: (d, c) => [
    px("Easy", "Compare marks", `marks = ${c.marks}. Print marks >= 50.`, `marks = ${c.marks}\n`, "Print the comparison.", `marks = ${c.marks}\nprint(marks >= 50)`, `${c.marks >= 50 ? "True" : "False"}`),
    px("Easy", "Adult or minor", `age = ${c.a + 8}. Print Adult if age >= 18 else Minor.`, `age = ${c.a + 8}\n`, "if/else.", `age = ${c.a + 8}\nif age >= 18:\n    print("Adult")\nelse:\n    print("Minor")`, `${c.a + 8 >= 18 ? "Adult" : "Minor"}`),
    px("Easy", "Equal check", `city = "${c.city}". Print city == "${c.city}".`, `city = "${c.city}"\n`, "== compares.", `city = "${c.city}"\nprint(city == "${c.city}")`, "True"),
    px("Medium", "Grade band", `marks = ${c.marks + 20}. Print A (90+), B (75+), C (50+) or Fail.`, `marks = ${c.marks + 20}\n`, "if/elif chain, highest first.", `marks = ${c.marks + 20}\nif marks >= 90:\n    print("A")\nelif marks >= 75:\n    print("B")\nelif marks >= 50:\n    print("C")\nelse:\n    print("Fail")`, `${c.marks + 20 >= 90 ? "A" : c.marks + 20 >= 75 ? "B" : c.marks + 20 >= 50 ? "C" : "Fail"}`),
    px("Medium", "Even or odd", `number = ${c.a}. Print Even or Odd.`, `number = ${c.a}\n`, "number % 2 == 0", `number = ${c.a}\nif number % 2 == 0:\n    print("Even")\nelse:\n    print("Odd")`, `${c.a % 2 === 0 ? "Even" : "Odd"}`),
    px("Medium", "Free delivery", `total = ${c.price * 2}. If total >= 1000 print Free delivery else Delivery: Rs 200.`, `total = ${c.price * 2}\n`, "Compare total with 1000.", `total = ${c.price * 2}\nif total >= 1000:\n    print("Free delivery")\nelse:\n    print("Delivery: Rs 200")`, `${c.price * 2 >= 1000 ? "Free delivery" : "Delivery: Rs 200"}`),
    px("Hard", "Eligibility", `age = ${c.a + 5}, marks = ${c.marks}. If age >= 18 and marks >= 60 print Eligible else Not eligible.`, `age = ${c.a + 5}\nmarks = ${c.marks}\n`, "Combine with and.", `age = ${c.a + 5}\nmarks = ${c.marks}\nif age >= 18 and marks >= 60:\n    print("Eligible")\nelse:\n    print("Not eligible")`, `${c.a + 5 >= 18 && c.marks >= 60 ? "Eligible" : "Not eligible"}`),
    px("Hard", "Weekend check", `day = "${d % 2 ? "Saturday" : "Monday"}". Print Weekend for Saturday/Sunday else Weekday.`, `day = "${d % 2 ? "Saturday" : "Monday"}"\n`, "Use or.", `day = "${d % 2 ? "Saturday" : "Monday"}"\nif day == "Saturday" or day == "Sunday":\n    print("Weekend")\nelse:\n    print("Weekday")`, `${d % 2 ? "Weekend" : "Weekday"}`),
    px("Hard", "Biggest of two", `a = ${c.a * 3}, b = ${c.b * 7}. Print the bigger number using if/else.`, `a = ${c.a * 3}\nb = ${c.b * 7}\n`, "if a > b print a else b.", `a = ${c.a * 3}\nb = ${c.b * 7}\nif a > b:\n    print(a)\nelse:\n    print(b)`, `${Math.max(c.a * 3, c.b * 7)}`)
  ],
  loops: (d, c) => [
    px("Easy", "Count up", `Use a for loop to print 1 to ${c.b} on separate lines.`, "# for loop\n", `range(1, ${c.b + 1})`, `for i in range(1, ${c.b + 1}):\n    print(i)`, Array.from({length: c.b}, (_, i) => i + 1).join("\n")),
    px("Easy", "Repeat greeting", `Print "Assalamu alaikum" ${c.b} times using a loop.`, "# loop here\n", "for i in range(n): print(...)", `for i in range(${c.b}):\n    print("Assalamu alaikum")`, Array(c.b).fill("Assalamu alaikum").join("\n")),
    px("Easy", "Countdown", `Use while to print ${c.b} down to 1.`, `count = ${c.b}\n# while here\n`, "while count > 0, count -= 1.", `count = ${c.b}\nwhile count > 0:\n    print(count)\n    count -= 1`, Array.from({length: c.b}, (_, i) => c.b - i).join("\n")),
    px("Medium", "Table", `Print table of ${c.b} from 1 to 3: ${c.b} x 1 = ${c.b} ...`, "# loop 1 to 3\n", "f-string in loop.", `for i in range(1, 4):\n    print(f"${c.b} x {i} = {${c.b} * i}")`, [1,2,3].map(i => `${c.b} x ${i} = ${c.b * i}`).join("\n")),
    px("Medium", "Sum range", `Add numbers 1 to ${c.a} with a loop and print the total.`, "total = 0\n# loop here\nprint(total)\n", "total += i", `total = 0\nfor i in range(1, ${c.a + 1}):\n    total += i\nprint(total)`, `${c.a * (c.a + 1) / 2}`),
    px("Medium", "Skip one", `Loop 1 to 5, skip 3 with continue, print the rest.`, "# loop with continue\n", "if i == 3: continue", `for i in range(1, 6):\n    if i == 3:\n        continue\n    print(i)`, "1\n2\n4\n5"),
    px("Hard", "Even sum", `Add even numbers from 1 to 20 with a loop, print total: 110`, "total = 0\n# loop here\nprint(total)\n", "if i % 2 == 0: total += i", `total = 0\nfor i in range(1, 21):\n    if i % 2 == 0:\n        total += i\nprint(total)`, "110"),
    px("Hard", "Star rows", `Print star rows of length 1, 2, 3, 4 using a loop.`, "# loop here\n", "print(\"*\" * i)", `for i in range(1, 5):\n    print("*" * i)`, "*\n**\n***\n****"),
    px("Hard", "Find multiple", `Loop 1 to 100, print first number divisible by ${c.b} and 5, then break.`, "# loop with break\n", "Check both % conditions.", `for i in range(1, 101):\n    if i % ${c.b} == 0 and i % 5 == 0:\n        print(i)\n        break`, `${(() => { for (let i = 1; i <= 100; i++) if (i % c.b === 0 && i % 5 === 0) return i; })()}`)
  ],
  lists: (d, c) => [
    px("Easy", "First item", `items = ["${c.item}", "Pen", "Book"]. Print the first item.`, `items = ["${c.item}", "Pen", "Book"]\n`, "Index 0.", `items = ["${c.item}", "Pen", "Book"]\nprint(items[0])`, c.item),
    px("Easy", "List length", `nums = [${c.a}, ${c.b}, ${c.marks}, 10]. Print len(nums).`, `nums = [${c.a}, ${c.b}, ${c.marks}, 10]\n`, "len() counts items.", `nums = [${c.a}, ${c.b}, ${c.marks}, 10]\nprint(len(nums))`, "4"),
    px("Easy", "Append", `names = ["${c.name}"]. Append "${c.name2}" and print the list.`, `names = ["${c.name}"]\n`, "names.append(...)", `names = ["${c.name}"]\nnames.append("${c.name2}")\nprint(names)`, `['${c.name}', '${c.name2}']`),
    px("Medium", "Sum and average", `marks = [${c.marks}, ${c.marks + 10}, ${c.marks + 20}]. Print sum, then average as float.`, `marks = [${c.marks}, ${c.marks + 10}, ${c.marks + 20}]\n`, "sum(marks), sum/len.", `marks = [${c.marks}, ${c.marks + 10}, ${c.marks + 20}]\nprint(sum(marks))\nprint(sum(marks) / len(marks))`, `${c.marks * 3 + 30}\n${(c.marks + 10).toFixed(1)}`),
    px("Medium", "Sort descending", `nums = [${c.b}, ${c.a}, 5, ${c.marks}]. Print sorted descending.`, `nums = [${c.b}, ${c.a}, 5, ${c.marks}]\n`, "sorted(nums, reverse=True)", `nums = [${c.b}, ${c.a}, 5, ${c.marks}]\nprint(sorted(nums, reverse=True))`, `[${[c.b, c.a, 5, c.marks].sort((x, y) => y - x).join(", ")}]`),
    px("Medium", "Unique values", `cities = ["${c.city}", "Lahore", "${c.city}", "Karachi"]. Print sorted unique cities.`, `cities = ["${c.city}", "Lahore", "${c.city}", "Karachi"]\n`, "sorted(set(cities))", `cities = ["${c.city}", "Lahore", "${c.city}", "Karachi"]\nprint(sorted(set(cities)))`, `['${[...new Set([c.city, "Lahore", c.city, "Karachi"])].sort().join("', '")}']`),
    px("Hard", "Passed marks", `marks = [${c.marks}, 35, ${c.marks + 15}, 48]. Print only marks >= 50 as a list.`, `marks = [${c.marks}, 35, ${c.marks + 15}, 48]\n`, "Comprehension with if.", `marks = [${c.marks}, 35, ${c.marks + 15}, 48]\nprint([m for m in marks if m >= 50])`, `[${[c.marks, 35, c.marks + 15, 48].filter(m => m >= 50).join(", ")}]`),
    px("Hard", "Remove and insert", `items = ["Pen", "Book", "Bag"]. Remove "Book", insert "Notebook" at index 1, print the list.`, "items = [\"Pen\", \"Book\", \"Bag\"]\n", "remove() then insert(1, ...).", `items = ["Pen", "Book", "Bag"]\nitems.remove("Book")\nitems.insert(1, "Notebook")\nprint(items)`, "['Pen', 'Notebook', 'Bag']"),
    px("Hard", "Tuple unpack", `student = ("${c.name}", ${c.marks}). Unpack and print: ${c.name} scored ${c.marks}`, `student = ("${c.name}", ${c.marks})\n`, "name, marks = student", `student = ("${c.name}", ${c.marks})\nname, marks = student\nprint(name, "scored", marks)`, `${c.name} scored ${c.marks}`)
  ],
  dicts: (d, c) => [
    px("Easy", "Read a value", `student = {"name": "${c.name}", "marks": ${c.marks}}. Print the marks.`, `student = {"name": "${c.name}", "marks": ${c.marks}}\n`, "student[\"marks\"]", `student = {"name": "${c.name}", "marks": ${c.marks}}\nprint(student["marks"])`, `${c.marks}`),
    px("Easy", "Add a key", `book = {"title": "Python"}. Add "pages": ${c.price} and print the dict.`, "book = {\"title\": \"Python\"}\n", "book[\"pages\"] = ...", `book = {"title": "Python"}\nbook["pages"] = ${c.price}\nprint(book)`, `{'title': 'Python', 'pages': ${c.price}}`),
    px("Easy", "Safe get", `user = {"name": "${c.name}"}. Print user.get("email", "No email").`, `user = {"name": "${c.name}"}\n`, ".get with default.", `user = {"name": "${c.name}"}\nprint(user.get("email", "No email"))`, "No email"),
    px("Medium", "Loop items", `marks = {"Math": ${c.marks}, "English": ${c.marks + 10}}. Print each as Subject: marks.`, `marks = {"Math": ${c.marks}, "English": ${c.marks + 10}}\n`, "for k, v in marks.items():", `marks = {"Math": ${c.marks}, "English": ${c.marks + 10}}\nfor subject, score in marks.items():\n    print(f"{subject}: {score}")`, `Math: ${c.marks}\nEnglish: ${c.marks + 10}`),
    px("Medium", "Total prices", `prices = {"pen": 50, "book": ${c.price}, "bag": 900}. Print total of values.`, `prices = {"pen": 50, "book": ${c.price}, "bag": 900}\n`, "sum(prices.values())", `prices = {"pen": 50, "book": ${c.price}, "bag": 900}\nprint(sum(prices.values()))`, `${950 + c.price}`),
    px("Medium", "Update marks", `student = {"name": "${c.name}", "marks": ${c.marks}}. Increase marks by 5 and print student["marks"].`, `student = {"name": "${c.name}", "marks": ${c.marks}}\n`, "student[\"marks\"] += 5", `student = {"name": "${c.name}", "marks": ${c.marks}}\nstudent["marks"] += 5\nprint(student["marks"])`, `${c.marks + 5}`),
    px("Hard", "Word counter", `words = ["py", "code", "py", "learn", "code", "py"]. Count into a dict and print it.`, "words = [\"py\", \"code\", \"py\", \"learn\", \"code\", \"py\"]\ncounts = {}\n# count here\nprint(counts)\n", "counts[w] = counts.get(w, 0) + 1", `words = ["py", "code", "py", "learn", "code", "py"]\ncounts = {}\nfor w in words:\n    counts[w] = counts.get(w, 0) + 1\nprint(counts)`, "{'py': 3, 'code': 2, 'learn': 1}"),
    px("Hard", "Cart total", `cart = {"pen": ${c.b}, "book": 2}, prices = {"pen": 50, "book": ${c.price}}. Print total cost.`, `cart = {"pen": ${c.b}, "book": 2}\nprices = {"pen": 50, "book": ${c.price}}\n`, "sum(cart[i] * prices[i] for i in cart)", `cart = {"pen": ${c.b}, "book": 2}\nprices = {"pen": 50, "book": ${c.price}}\nprint(sum(cart[item] * prices[item] for item in cart))`, `${c.b * 50 + 2 * c.price}`),
    px("Hard", "Best subject", `marks = {"Math": ${c.marks}, "English": ${c.marks + 15}, "Urdu": ${c.marks + 5}}. Print subject with highest marks using max with key.`, `marks = {"Math": ${c.marks}, "English": ${c.marks + 15}, "Urdu": ${c.marks + 5}}\n`, "max(marks, key=marks.get)", `marks = {"Math": ${c.marks}, "English": ${c.marks + 15}, "Urdu": ${c.marks + 5}}\nprint(max(marks, key=marks.get))`, "English")
  ],
  data: (d, c) => [
    px("Easy", "Squares list", `Print squares of 1 to ${c.b} using a comprehension.`, "# comprehension\n", "[x*x for x in range(...)]", `print([x * x for x in range(1, ${c.b + 1})])`, `[${Array.from({length: c.b}, (_, i) => (i + 1) * (i + 1)).join(", ")}]`),
    px("Easy", "Upper names", `names = ["${c.name.toLowerCase()}", "${c.name2.toLowerCase()}"]. Print upper-case list.`, `names = ["${c.name.toLowerCase()}", "${c.name2.toLowerCase()}"]\n`, "[n.upper() for n in names]", `names = ["${c.name.toLowerCase()}", "${c.name2.toLowerCase()}"]\nprint([n.upper() for n in names])`, `['${c.name.toUpperCase()}', '${c.name2.toUpperCase()}']`),
    px("Easy", "First record", `students = [{"name": "${c.name}"}, {"name": "${c.name2}"}]. Print first student's name.`, `students = [{"name": "${c.name}"}, {"name": "${c.name2}"}]\n`, "students[0][\"name\"]", `students = [{"name": "${c.name}"}, {"name": "${c.name2}"}]\nprint(students[0]["name"])`, c.name),
    px("Medium", "Filter prices", `prices = [100, ${c.price}, 200, 900]. Print prices under 500 sorted.`, `prices = [100, ${c.price}, 200, 900]\n`, "sorted([p for p in prices if p < 500])", `prices = [100, ${c.price}, 200, 900]\nprint(sorted([p for p in prices if p < 500]))`, `[${[100, c.price, 200, 900].filter(p => p < 500).sort((x, y) => x - y).join(", ")}]`),
    px("Medium", "Names list", `students = [{"name": "${c.name}", "marks": ${c.marks}}, {"name": "${c.name2}", "marks": ${c.marks + 10}}]. Print list of names.`, `students = [{"name": "${c.name}", "marks": ${c.marks}}, {"name": "${c.name2}", "marks": ${c.marks + 10}}]\n`, "[s[\"name\"] for s in students]", `students = [{"name": "${c.name}", "marks": ${c.marks}}, {"name": "${c.name2}", "marks": ${c.marks + 10}}]\nprint([s["name"] for s in students])`, `['${c.name}', '${c.name2}']`),
    px("Medium", "Sort by length", `words = ["python", "py", "code", "learn"]. Print sorted by length.`, "words = [\"python\", \"py\", \"code\", \"learn\"]\n", "sorted(words, key=len)", `words = ["python", "py", "code", "learn"]\nprint(sorted(words, key=len))`, "['py', 'code', 'learn', 'python']"),
    px("Hard", "Top student", `students = ${c.name} ${c.marks}, ${c.name2} ${c.marks + 12}, Bilal 40 (dicts). Print top student's name.`, `students = [{"name": "${c.name}", "marks": ${c.marks}}, {"name": "${c.name2}", "marks": ${c.marks + 12}}, {"name": "Bilal", "marks": 40}]\n`, "max with key=lambda s: s[\"marks\"]", `students = [{"name": "${c.name}", "marks": ${c.marks}}, {"name": "${c.name2}", "marks": ${c.marks + 12}}, {"name": "Bilal", "marks": 40}]\ntop = max(students, key=lambda s: s["marks"])\nprint(top["name"])`, c.name2),
    px("Hard", "Passed names joined", `students = ${c.name} ${c.marks}, Bilal 40, ${c.name2} ${c.marks + 10}. Print passed names joined by ", ".`, `students = [{"name": "${c.name}", "marks": ${c.marks}}, {"name": "Bilal", "marks": 40}, {"name": "${c.name2}", "marks": ${c.marks + 10}}]\n`, "\", \".join([...]) with filter.", `students = [{"name": "${c.name}", "marks": ${c.marks}}, {"name": "Bilal", "marks": 40}, {"name": "${c.name2}", "marks": ${c.marks + 10}}]\npassed = [s["name"] for s in students if s["marks"] >= 50]\nprint(", ".join(passed))`, `${[c.name, c.name2].filter((n, i) => [c.marks, c.marks + 10][i] >= 50).join(", ")}`),
    px("Hard", "Average report", `marks = [${c.marks}, ${c.marks + 10}, ${c.marks + 20}]. Print average rounded to 1 decimal.`, `marks = [${c.marks}, ${c.marks + 10}, ${c.marks + 20}]\n`, "round(sum/len, 1)", `marks = [${c.marks}, ${c.marks + 10}, ${c.marks + 20}]\nprint(round(sum(marks) / len(marks), 1))`, `${(c.marks + 10).toFixed(1)}`)
  ],
  functions: (d, c) => [
    px("Easy", "Greet function", `Define greet(name) printing Hello, ${c.name} when called with "${c.name}".`, "# define greet(name)\n", "def + f-string print.", `def greet(name):\n    print(f"Hello, {name}")\n\ngreet("${c.name}")`, `Hello, ${c.name}`),
    px("Easy", "Add function", `Define add(a, b) returning a + b. Print add(${c.a}, ${c.b}).`, "# define add(a, b)\n", "return a + b", `def add(a, b):\n    return a + b\n\nprint(add(${c.a}, ${c.b}))`, `${c.a + c.b}`),
    px("Easy", "Square function", `Define square(n) returning n*n. Print square(${c.b}).`, "# define square(n)\n", "return n * n", `def square(n):\n    return n * n\n\nprint(square(${c.b}))`, `${c.b * c.b}`),
    px("Medium", "Discount function", `Define discounted(price) returning price * 0.9. Print discounted(${c.price * 10}).`, "# define discounted(price)\n", "return price * 0.9", `def discounted(price):\n    return price * 0.9\n\nprint(discounted(${c.price * 10}))`, `${(c.price * 9).toFixed(1)}`),
    px("Medium", "Grade function", `Define grade(marks) returning Pass/Fail at 50. Print grade(${c.marks}) and grade(35).`, "# define grade(marks)\n", "if/else with return.", `def grade(marks):\n    if marks >= 50:\n        return "Pass"\n    else:\n        return "Fail"\n\nprint(grade(${c.marks}))\nprint(grade(35))`, `${c.marks >= 50 ? "Pass" : "Fail"}\nFail`),
    px("Medium", "Default argument", `Define enroll(name, course="Python") printing "Name enrolled in Course". Call enroll("${c.name}") and enroll("${c.name2}", "SEO").`, "# define enroll\n", "Default course=\"Python\".", `def enroll(name, course="Python"):\n    print(f"{name} enrolled in {course}")\n\nenroll("${c.name}")\nenroll("${c.name2}", "SEO")`, `${c.name} enrolled in Python\n${c.name2} enrolled in SEO`),
    px("Hard", "Area function", `Define rectangle_area(width, height) returning width*height. Print area of ${c.a} by ${c.b}.`, "# define rectangle_area\n", "return width * height", `def rectangle_area(width, height):\n    return width * height\n\nprint(rectangle_area(${c.a}, ${c.b}))`, `${c.a * c.b}`),
    px("Hard", "Lambda sort", `items = pen 50, bag 1500, book ${c.price} (dicts name/price). Print names cheapest first using lambda key.`, `items = [{"name": "pen", "price": 50}, {"name": "bag", "price": 1500}, {"name": "book", "price": ${c.price}}]\n`, "sorted(..., key=lambda i: i[\"price\"])", `items = [{"name": "pen", "price": 50}, {"name": "bag", "price": 1500}, {"name": "book", "price": ${c.price}}]\nfor item in sorted(items, key=lambda i: i["price"]):\n    print(item["name"])`, `${[["pen",50],["bag",1500],["book",c.price]].sort((x,y)=>x[1]-y[1]).map(x=>x[0]).join("\n")}`),
    px("Hard", "Is even function", `Define is_even(n) returning True/False. Print is_even(${c.a}) and is_even(${c.a + 1}).`, "# define is_even(n)\n", "return n % 2 == 0", `def is_even(n):\n    return n % 2 == 0\n\nprint(is_even(${c.a}))\nprint(is_even(${c.a + 1}))`, `${c.a % 2 === 0 ? "True" : "False"}\n${(c.a + 1) % 2 === 0 ? "True" : "False"}`)
  ],
  intermediate: (d, c) => [
    px("Easy", "Square root", `Import math and print math.sqrt(${c.b * c.b}).`, "# import math\n", "math.sqrt(n)", `import math\nprint(math.sqrt(${c.b * c.b}))`, `${c.b.toFixed(1)}`),
    px("Easy", "Write a note", `Write "Day ${d} done" to note.txt, read it back and print it.`, "# write then read\n", "Two with blocks.", `with open("note.txt", "w") as f:\n    f.write("Day ${d} done")\n\nwith open("note.txt") as f:\n    print(f.read())`, `Day ${d} done`),
    px("Easy", "Catch error", `Try int("abc"); on ValueError print: Invalid number`, "# try/except\n", "except ValueError:", `try:\n    number = int("abc")\nexcept ValueError:\n    print("Invalid number")`, "Invalid number"),
    px("Medium", "Ceil and floor", `Import math. Print math.ceil(${c.b}.2) and math.floor(${c.b}.8) on separate lines.`, "# import math\n", "ceil up, floor down.", `import math\nprint(math.ceil(${c.b}.2))\nprint(math.floor(${c.b}.8))`, `${c.b + 1}\n${c.b}`),
    px("Medium", "Safe divide", `Define safe_divide(a, b) returning a/b or "Error" on zero. Print safe_divide(${c.a * 2}, 2) and safe_divide(10, 0).`, "# define safe_divide\n", "try/except ZeroDivisionError.", `def safe_divide(a, b):\n    try:\n        return a / b\n    except ZeroDivisionError:\n        return "Error"\n\nprint(safe_divide(${c.a * 2}, 2))\nprint(safe_divide(10, 0))`, `${c.a.toFixed(1)}\nError`),
    px("Medium", "Count file lines", `Write 3 lines (one, two, three) to lines.txt, print number of lines.`, "# write, readlines, count\n", "len(f.readlines())", `with open("lines.txt", "w") as f:\n    f.write("one\\ntwo\\nthree\\n")\n\nwith open("lines.txt") as f:\n    print(len(f.readlines()))`, "3"),
    px("Hard", "Seeded random", `import random, seed(${d}), print random.randint(1, 100).`, "# import, seed, print\n", "Seed makes result repeatable.", `import random\nrandom.seed(${d})\nprint(random.randint(1, 100))`, `${({36:43,37:88,38:82,39:27,40:59})[d]}`),
    px("Hard", "Age validator", `Read age; try int conversion and print Age accepted: ${c.a + 10}. On ValueError print Please enter a number.\n(Test input: ${c.a + 10})`, "# try/except with input\n", "int(input(...)) in try.", `try:\n    age = int(input("Age: "))\n    print("Age accepted:", age)\nexcept ValueError:\n    print("Please enter a number")`, `Age accepted: ${c.a + 10}`, `${c.a + 10}`),
    px("Hard", "Guard empty average", `marks = []. Print No marks yet if empty, else average.`, "marks = []\n", "Check len(marks) == 0.", `marks = []\nif len(marks) == 0:\n    print("No marks yet")\nelse:\n    print(sum(marks) / len(marks))`, "No marks yet")
  ],
  oop: (d, c) => [
    px("Easy", "First object", `Class Student with __init__(name). Create Student("${c.name}") and print s.name.`, "# class Student\n", "self.name = name", `class Student:\n    def __init__(self, name):\n        self.name = name\n\ns = Student("${c.name}")\nprint(s.name)`, c.name),
    px("Easy", "Introduce method", `Class Student(name) with introduce() printing I am ${c.name}. Create and call.`, "# class with method\n", "print(f\"I am {self.name}\")", `class Student:\n    def __init__(self, name):\n        self.name = name\n    def introduce(self):\n        print(f"I am {self.name}")\n\ns = Student("${c.name}")\ns.introduce()`, `I am ${c.name}`),
    px("Easy", "Book object", `Class Book(title, pages). Create Book("Python", ${c.price}) and print title and pages on one line.`, "# class Book\n", "Store both attributes.", `class Book:\n    def __init__(self, title, pages):\n        self.title = title\n        self.pages = pages\n\nb = Book("Python", ${c.price})\nprint(b.title, b.pages)`, `Python ${c.price}`),
    px("Medium", "Result method", `Class Student(name, marks) with result() returning Pass/Fail at 50. Print result for ${c.name} with ${c.marks} marks.`, "# class Student with result\n", "return based on self.marks.", `class Student:\n    def __init__(self, name, marks):\n        self.name = name\n        self.marks = marks\n    def result(self):\n        return "Pass" if self.marks >= 50 else "Fail"\n\ns = Student("${c.name}", ${c.marks})\nprint(s.result())`, `${c.marks >= 50 ? "Pass" : "Fail"}`),
    px("Medium", "Rectangle", `Class Rectangle(width, height) with area(). Print area of ${c.a} by ${c.b}.`, "# class Rectangle\n", "return self.width * self.height", `class Rectangle:\n    def __init__(self, width, height):\n        self.width = width\n        self.height = height\n    def area(self):\n        return self.width * self.height\n\nprint(Rectangle(${c.a}, ${c.b}).area())`, `${c.a * c.b}`),
    px("Medium", "Inheritance", `Person(name) with greet() printing Hello, I am ${c.name}. Student(Person) pass. Create and greet.`, "# Person and Student\n", "Student inherits greet.", `class Person:\n    def __init__(self, name):\n        self.name = name\n    def greet(self):\n        print(f"Hello, I am {self.name}")\n\nclass Student(Person):\n    pass\n\nStudent("${c.name}").greet()`, `Hello, I am ${c.name}`),
    px("Hard", "Bank account", `Class Account(balance) with deposit(amount) only if amount > 0, get_balance(). Start ${c.price * 10}, deposit ${c.b * 100}, deposit -50, print balance.`, "# class Account\n", "Validate amount > 0.", `class Account:\n    def __init__(self, balance):\n        self._balance = balance\n    def deposit(self, amount):\n        if amount > 0:\n            self._balance += amount\n    def get_balance(self):\n        return self._balance\n\nacc = Account(${c.price * 10})\nacc.deposit(${c.b * 100})\nacc.deposit(-50)\nprint(acc.get_balance())`, `${c.price * 10 + c.b * 100}`),
    px("Hard", "Polymorphism", `Cat.speak() returns Meow, Dog.speak() returns Woof. Loop over both and print speak().`, "# Cat and Dog\n", "Same method name.", `class Cat:\n    def speak(self):\n        return "Meow"\n\nclass Dog:\n    def speak(self):\n        return "Woof"\n\nfor animal in [Cat(), Dog()]:\n    print(animal.speak())`, "Meow\nWoof"),
    px("Hard", "Course class", `Class Course(title) with students list, enroll(name), count(). Enroll ${c.name} and ${c.name2}, print count.`, "# class Course\n", "append in enroll.", `class Course:\n    def __init__(self, title):\n        self.title = title\n        self.students = []\n    def enroll(self, name):\n        self.students.append(name)\n    def count(self):\n        return len(self.students)\n\ncourse = Course("Python")\ncourse.enroll("${c.name}")\ncourse.enroll("${c.name2}")\nprint(course.count())`, "2")
  ],
  jsonapi: (d, c) => [
    px("Easy", "Dict to JSON", `import json. Print json.dumps({"city": "${c.city}"}).`, "# import json\n", "json.dumps({...})", `import json\nprint(json.dumps({"city": "${c.city}"}))`, `{"city": "${c.city}"}`),
    px("Easy", "JSON to dict", `import json. Parse '{"marks": ${c.marks}}' and print marks.`, "# import json, parse\n", "json.loads(...)[\"marks\"]", `import json\ndata = json.loads('{"marks": ${c.marks}}')\nprint(data["marks"])`, `${c.marks}`),
    px("Easy", "API record", `data = {"city": "${c.city}", "temp": ${c.b + 25}}. Print: ${c.city}: ${c.b + 25}C`, `data = {"city": "${c.city}", "temp": ${c.b + 25}}\n`, "f-string with data fields.", `data = {"city": "${c.city}", "temp": ${c.b + 25}}\nprint(f"{data['city']}: {data['temp']}C")`, `${c.city}: ${c.b + 25}C`),
    px("Medium", "Save JSON file", `Save [{"name": "${c.name}"}, {"name": "${c.name2}"}] to students.json, load back, print second name.`, "# import json, save, load\n", "json.dump / json.load.", `import json\nstudents = [{"name": "${c.name}"}, {"name": "${c.name2}"}]\nwith open("students.json", "w") as f:\n    json.dump(students, f)\n\nwith open("students.json") as f:\n    data = json.load(f)\nprint(data[1]["name"])`, c.name2),
    px("Medium", "Active users", `users = ${c.name} active, Bilal inactive, ${c.name2} active (dicts name/active). Print active names.`, `users = [{"name": "${c.name}", "active": True}, {"name": "Bilal", "active": False}, {"name": "${c.name2}", "active": True}]\n`, "Loop with if user[\"active\"].", `users = [{"name": "${c.name}", "active": True}, {"name": "Bilal", "active": False}, {"name": "${c.name2}", "active": True}]\nfor user in users:\n    if user["active"]:\n        print(user["name"])`, `${c.name}\n${c.name2}`),
    px("Medium", "Counter tool", `from collections import Counter. Print dict(Counter(["a", "b", "a", "a"])).`, "# import Counter\n", "dict(Counter([...]))", `from collections import Counter\nprint(dict(Counter(["a", "b", "a", "a"])))`, "{'a': 3, 'b': 1}"),
    px("Hard", "Top post", `posts = SEO ${c.marks}, Python ${c.marks + 40}, Design 40 (title/likes). Print top title using max key.`, `posts = [{"title": "SEO", "likes": ${c.marks}}, {"title": "Python", "likes": ${c.marks + 40}}, {"title": "Design", "likes": 40}]\n`, "max(..., key=lambda p: p[\"likes\"])", `posts = [{"title": "SEO", "likes": ${c.marks}}, {"title": "Python", "likes": ${c.marks + 40}}, {"title": "Design", "likes": 40}]\ntop = max(posts, key=lambda p: p["likes"])\nprint(top["title"])`, "Python"),
    px("Hard", "Date plus days", `from datetime import date, timedelta. Print date(2026, 12, 21) + timedelta(days=${c.b}).`, "# import date, timedelta\n", "Add timedelta.", `from datetime import date, timedelta\nprint(date(2026, 12, 21) + timedelta(days=${c.b}))`, `${new Date(Date.UTC(2026, 11, 21 + c.b)).toISOString().slice(0, 10)}`),
    px("Hard", "Mean marks", `import statistics. Print statistics.mean([${c.marks}, ${c.marks + 10}, ${c.marks + 20}]).`, "# import statistics\n", "statistics.mean([...])", `import statistics\nprint(statistics.mean([${c.marks}, ${c.marks + 10}, ${c.marks + 20}]))`, `${c.marks + 10}`)
  ],
  projects: (d, c) => [
    px("Easy", "Project plan", `Print three lines: Project: Day ${d} App / Input: user data / Output: report`, "# print the plan\n", "Three print() calls.", `print("Project: Day ${d} App")\nprint("Input: user data")\nprint("Output: report")`, `Project: Day ${d} App\nInput: user data\nOutput: report`),
    px("Easy", "Steps with numbers", `steps = ["Plan", "Code", "Test"]. Print numbered steps using enumerate.`, "steps = [\"Plan\", \"Code\", \"Test\"]\n", "enumerate(steps, 1)", `steps = ["Plan", "Code", "Test"]\nfor i, step in enumerate(steps, 1):\n    print(f"{i}. {step}")`, "1. Plan\n2. Code\n3. Test"),
    px("Easy", "Feature list", `features = ["login", "quiz", "report"]. Print each feature on its own line.`, "features = [\"login\", \"quiz\", \"report\"]\n", "Loop and print.", `features = ["login", "quiz", "report"]\nfor feature in features:\n    print(feature)`, "login\nquiz\nreport"),
    px("Medium", "Mini calculator", `Define calculate(a, op, b) for + and *. Print calculate(${c.a}, "+", ${c.b}) and calculate(${c.a}, "*", ${c.b}).`, "# define calculate\n", "if/elif on op.", `def calculate(a, op, b):\n    if op == "+":\n        return a + b\n    elif op == "*":\n        return a * b\n\nprint(calculate(${c.a}, "+", ${c.b}))\nprint(calculate(${c.a}, "*", ${c.b}))`, `${c.a + c.b}\n${c.a * c.b}`),
    px("Medium", "Score report", `students = ${c.name} ${c.marks}, ${c.name2} ${c.marks + 10}. Print Name: marks lines.`, `students = [{"name": "${c.name}", "marks": ${c.marks}}, {"name": "${c.name2}", "marks": ${c.marks + 10}}]\n`, "Loop with f-string.", `students = [{"name": "${c.name}", "marks": ${c.marks}}, {"name": "${c.name2}", "marks": ${c.marks + 10}}]\nfor s in students:\n    print(f"{s['name']}: {s['marks']}")`, `${c.name}: ${c.marks}\n${c.name2}: ${c.marks + 10}`),
    px("Medium", "Expense total", `expenses amounts ${c.price}, ${c.b * 100}, 500 in dicts. Print total.`, `expenses = [{"amount": ${c.price}}, {"amount": ${c.b * 100}}, {"amount": 500}]\n`, "sum(e[\"amount\"] ...)", `expenses = [{"amount": ${c.price}}, {"amount": ${c.b * 100}}, {"amount": 500}]\nprint(sum(e["amount"] for e in expenses))`, `${c.price + c.b * 100 + 500}`),
    px("Hard", "Full report", `Define report(students) printing Name: marks (Pass/Fail) then average rounded to 1 decimal. Use ${c.name} ${c.marks}, Bilal 40, ${c.name2} ${c.marks + 10}.`, "# define report(students)\n", "Loop, status, round average.", `def report(students):\n    for s in students:\n        status = "Pass" if s["marks"] >= 50 else "Fail"\n        print(f"{s['name']}: {s['marks']} ({status})")\n    average = sum(s["marks"] for s in students) / len(students)\n    print(f"Average: {round(average, 1)}")\n\nreport([{"name": "${c.name}", "marks": ${c.marks}}, {"name": "Bilal", "marks": 40}, {"name": "${c.name2}", "marks": ${c.marks + 10}}])`, `${c.name}: ${c.marks} (${c.marks >= 50 ? "Pass" : "Fail"})\nBilal: 40 (Fail)\n${c.name2}: ${c.marks + 10} (${c.marks + 10 >= 50 ? "Pass" : "Fail"})\nAverage: ${(((c.marks * 2 + 50) / 3)).toFixed(1)}`),
    px("Hard", "Quiz scorer", `questions answers are 4 and Islamabad; given answers 4 and Lahore. Print Score: 1/2 using zip loop.`, "questions = [{\"answer\": \"4\"}, {\"answer\": \"Islamabad\"}]\nanswers = [\"4\", \"Lahore\"]\n", "zip + count matches.", `questions = [{"answer": "4"}, {"answer": "Islamabad"}]\nanswers = ["4", "Lahore"]\nscore = 0\nfor item, given in zip(questions, answers):\n    if given == item["answer"]:\n        score += 1\nprint(f"Score: {score}/{len(questions)}")`, "Score: 1/2"),
    px("Hard", "Contact search", `contacts = {"${c.name}": "0300-111", "${c.name2}": "0300-222"}. Print ${c.name2}'s number via .get, and Guest via .get default Not found.`, `contacts = {"${c.name}": "0300-111", "${c.name2}": "0300-222"}\n`, ".get(key, \"Not found\")", `contacts = {"${c.name}": "0300-111", "${c.name2}": "0300-222"}\nprint(contacts.get("${c.name2}", "Not found"))\nprint(contacts.get("Guest", "Not found"))`, "0300-222\nNot found")
  ]
};

// ===== Lesson poll at the end of every day =====
// A LinkedIn-style poll: vote first, then see the best answer with explanation.
const LESSON_POLLS = {
  print: { q: "Poll: Which is the clearest way to show a student's name and marks?", options: ["print(name, marks)", "print(name + marks)", "echo(name, marks)", "show(name, marks)"], best: 0, why: "print() with commas adds spaces and handles different types safely." },
  variables: { q: "Poll: Which variable name is best for a student's total marks?", options: ["x", "total_marks", "TotalMarks123", "marks total"], best: 1, why: "snake_case names that describe the data make code readable." },
  input: { q: "Poll: A student reads age with input() and adds 1, but it crashes. Why?", options: ["input() is broken", "input() returns text — convert with int() first", "Age must be a float", "print() is missing"], best: 1, why: "input() always returns a string; maths needs int() conversion." },
  operators: { q: "Poll: 29 students, rows of 5. Which operator finds students left over?", options: ["//", "/", "%", "**"], best: 2, why: "% gives the remainder — exactly the leftover count." },
  strings: { q: "Poll: Cleanest way to build 'Ali scored 85' from variables?", options: ["f-string", "Many + joins", "print with commas only", "len()"], best: 0, why: "f-strings are readable and handle types automatically." },
  foundation: { q: "Poll: What should a beginner do first when code shows an error?", options: ["Rewrite everything", "Read the error message and line number", "Delete the file", "Skip the lesson"], best: 1, why: "The error name and line usually point straight at the fix." },
  conditions: { q: "Poll: For grades A/B/C/Fail, which order of checks is correct?", options: ["Lowest first", "Highest first with elif", "Any order", "Only else"], best: 1, why: "Checking highest first stops a B student matching the C branch." },
  loops: { q: "Poll: You must repeat an action for each name in a list. Best tool?", options: ["if statement", "for loop", "print() ten times", "A variable"], best: 1, why: "A for loop visits every item, however long the list is." },
  lists: { q: "Poll: Which structure keeps marks in order and allows changes?", options: ["List", "Set", "String", "Boolean"], best: 0, why: "Lists are ordered and changeable — perfect for marks." },
  dicts: { q: "Poll: Safest way to read a dictionary value that may be missing?", options: ["dict[key] always", ".get(key, default)", "len(dict)", "sorted(dict)"], best: 1, why: ".get() returns your default instead of crashing." },
  data: { q: "Poll: Best way to get only passed marks from a list?", options: ["List comprehension with if", "Delete items one by one", "Print everything", "Use a tuple"], best: 0, why: "[m for m in marks if m >= 50] is short and clear." },
  functions: { q: "Poll: Why return a value instead of only printing inside a function?", options: ["Printing is faster", "Returned values can be reused and tested", "Return looks professional", "No difference"], best: 1, why: "return gives data back for storing, checking and reuse." },
  intermediate: { q: "Poll: User typed letters where a number was expected. Best response?", options: ["Crash with traceback", "try/except with a friendly message", "Ignore the user", "Restart Python"], best: 1, why: "Handling ValueError keeps the program helpful and alive." },
  oop: { q: "Poll: A class is best described as…", options: ["A single object", "A blueprint for objects", "A loop", "A file"], best: 1, why: "Objects are built from the class blueprint." },
  jsonapi: { q: "Poll: An API response arrives as JSON text. First step in Python?", options: ["json.loads() to get Python data", "Print it raw", "Save as .py", "Use len()"], best: 0, why: "loads() turns JSON text into dicts and lists you can use." },
  projects: { q: "Poll: What makes a student project portfolio-worthy?", options: ["Longest code", "A complete working program solving a real problem", "Copied tutorial code", "Many colours"], best: 1, why: "Complete, working and useful beats long or copied." }
};
function buildLessonPoll(day) {
  const poll = LESSON_POLLS[familyForDay(day)];
  return { question: poll.q, options: poll.options, bestIndex: poll.best, explanation: poll.why };
}

// ===== Small project every 5 days, combining the previous lessons =====
const MINI_PROJECTS = {
  5: { title: "Student Introduction Card", urdu: "طالب علم کا تعارفی کارڈ", brief: "Combine print, variables, types and input: read a name and city, then print a neat introduction card.", tasks: ["Read name and city with input()", "Store course = \"Python\" in a variable", "Print a 4-line card with borders"], starter: "name = input(\"Name: \")\ncity = input(\"City: \")\ncourse = \"Python\"\n# print the card\n", hint: "Use f-strings for each line.", solution: "name = input(\"Name: \")\ncity = input(\"City: \")\ncourse = \"Python\"\nprint(\"----------\")\nprint(f\"Name: {name}\")\nprint(f\"City: {city}\")\nprint(f\"Course: {course}\")\nprint(\"----------\")", expectedOutput: "----------\nName: Ali\nCity: Multan\nCourse: Python\n----------", inputValues: "Ali\nMultan" },
  10: { title: "Shop Bill Maker", urdu: "دکان کا بل", brief: "Combine input, conversion, operators and f-strings: read item, price and quantity; print a bill with 10% discount.", tasks: ["Read item, price, qty", "Convert price/qty to numbers", "Print total and discounted total"], starter: "item = input(\"Item: \")\nprice = int(input(\"Price: \"))\nqty = int(input(\"Qty: \"))\n# calculate and print\n", hint: "total = price * qty; final = total * 0.9", solution: "item = input(\"Item: \")\nprice = int(input(\"Price: \"))\nqty = int(input(\"Qty: \"))\ntotal = price * qty\nprint(f\"{qty} x {item} = Rs {total}\")\nprint(f\"After 10% discount: Rs {total * 0.9}\")", expectedOutput: "3 x Notebook = Rs 750\nAfter 10% discount: Rs 675.0", inputValues: "Notebook\n250\n3" },
  15: { title: "Grade & Eligibility Checker", urdu: "گریڈ اور اہلیت", brief: "Combine comparisons, if/elif and logical operators: read marks and age, print grade and scholarship eligibility.", tasks: ["Read marks and age", "Grade A/B/C/Fail with elif", "Eligible if marks >= 75 and age <= 20"], starter: "marks = int(input(\"Marks: \"))\nage = int(input(\"Age: \"))\n# grade + eligibility\n", hint: "Check highest grade first; combine with and.", solution: "marks = int(input(\"Marks: \"))\nage = int(input(\"Age: \"))\nif marks >= 90:\n    grade = \"A\"\nelif marks >= 75:\n    grade = \"B\"\nelif marks >= 50:\n    grade = \"C\"\nelse:\n    grade = \"Fail\"\nprint(f\"Grade: {grade}\")\nif marks >= 75 and age <= 20:\n    print(\"Scholarship: Eligible\")\nelse:\n    print(\"Scholarship: Not eligible\")", expectedOutput: "Grade: B\nScholarship: Eligible", inputValues: "82\n19" },
  20: { title: "Multiplication Table & Sum", urdu: "پہاڑہ اور مجموعہ", brief: "Combine for/while loops: print the table of a number up to 5, then the sum 1..10.", tasks: ["Read a number", "Loop 1..5 printing the table", "Loop to add 1..10 and print sum"], starter: "n = int(input(\"Number: \"))\n# table loop, then sum loop\n", hint: "Two loops: table, then total += i.", solution: "n = int(input(\"Number: \"))\nfor i in range(1, 6):\n    print(f\"{n} x {i} = {n * i}\")\ntotal = 0\nfor i in range(1, 11):\n    total += i\nprint(f\"Sum 1 to 10: {total}\")", expectedOutput: "7 x 1 = 7\n7 x 2 = 14\n7 x 3 = 21\n7 x 4 = 28\n7 x 5 = 35\nSum 1 to 10: 55", inputValues: "7" },
  25: { title: "Class Marks Analyser", urdu: "کلاس کے نمبروں کا جائزہ", brief: "Combine lists, tuples, sets and dictionaries: analyse marks and report highest, average and unique grades count.", tasks: ["Use the given marks list", "Print highest and average", "Print how many unique marks"], starter: "marks = [85, 92, 85, 67, 92, 74]\n# analyse here\n", hint: "max(), sum()/len(), len(set(marks)).", solution: "marks = [85, 92, 85, 67, 92, 74]\nprint(f\"Highest: {max(marks)}\")\nprint(f\"Average: {round(sum(marks) / len(marks), 1)}\")\nprint(f\"Unique marks: {len(set(marks))}\")", expectedOutput: "Highest: 92\nAverage: 82.5\nUnique marks: 4", inputValues: "" },
  30: { title: "Student Report Generator", urdu: "طلبہ کی رپورٹ", brief: "Combine dicts, comprehensions and sorting: print students by marks, highest first, with Pass/Fail.", tasks: ["Use list of student dicts", "Sort by marks descending", "Print name, marks, status"], starter: "students = [{\"name\": \"Ali\", \"marks\": 85}, {\"name\": \"Bilal\", \"marks\": 40}, {\"name\": \"Sara\", \"marks\": 92}]\n# sort and report\n", hint: "sorted(..., key=lambda s: s[\"marks\"], reverse=True)", solution: "students = [{\"name\": \"Ali\", \"marks\": 85}, {\"name\": \"Bilal\", \"marks\": 40}, {\"name\": \"Sara\", \"marks\": 92}]\nfor s in sorted(students, key=lambda s: s[\"marks\"], reverse=True):\n    status = \"Pass\" if s[\"marks\"] >= 50 else \"Fail\"\n    print(f\"{s['name']}: {s['marks']} ({status})\")", expectedOutput: "Sara: 92 (Pass)\nAli: 85 (Pass)\nBilal: 40 (Fail)", inputValues: "" },
  35: { title: "Reusable Marks Toolkit", urdu: "نمبروں کے اوزار", brief: "Combine functions, parameters, return and lambda: build grade(), average() and top_student() helpers.", tasks: ["grade(marks) returns A/B/C/Fail", "average(marks list) returns rounded average", "Print grade and average for sample data"], starter: "# define grade() and average()\nmarks = [85, 92, 67]\n", hint: "Return values, then print outside.", solution: "def grade(marks):\n    if marks >= 90:\n        return \"A\"\n    elif marks >= 75:\n        return \"B\"\n    elif marks >= 50:\n        return \"C\"\n    return \"Fail\"\n\ndef average(values):\n    return round(sum(values) / len(values), 1)\n\nmarks = [85, 92, 67]\nprint(f\"Top grade: {grade(max(marks))}\")\nprint(f\"Average: {average(marks)}\")", expectedOutput: "Top grade: A\nAverage: 81.3", inputValues: "" },
  40: { title: "Safe Data Saver", urdu: "محفوظ ڈیٹا", brief: "Combine modules, files and exceptions: save a score to a file, read it back, handle a bad number safely.", tasks: ["Write score to score.txt", "Read and convert with try/except", "Print the saved score"], starter: "import math\n# save, read, convert safely\n", hint: "with open for write/read; int() inside try.", solution: "with open(\"score.txt\", \"w\") as f:\n    f.write(\"95\")\n\nwith open(\"score.txt\") as f:\n    text = f.read()\n\ntry:\n    score = int(text)\n    print(f\"Saved score: {score}\")\nexcept ValueError:\n    print(\"Saved data is not a number\")", expectedOutput: "Saved score: 95", inputValues: "" },
  45: { title: "Student Class System", urdu: "طالب علم کلاس نظام", brief: "Combine OOP, constructors, inheritance and encapsulation: Person → Student with a result method.", tasks: ["Person with name and greet()", "Student inherits, adds marks", "result() returns Pass/Fail"], starter: "# Person and Student classes\n", hint: "super().__init__(name) in Student.", solution: "class Person:\n    def __init__(self, name):\n        self.name = name\n    def greet(self):\n        print(f\"Assalamu alaikum, I am {self.name}\")\n\nclass Student(Person):\n    def __init__(self, name, marks):\n        super().__init__(name)\n        self._marks = marks\n    def result(self):\n        return \"Pass\" if self._marks >= 50 else \"Fail\"\n\ns = Student(\"Sara\", 92)\ns.greet()\nprint(f\"Result: {s.result()}\")", expectedOutput: "Assalamu alaikum, I am Sara\nResult: Pass", inputValues: "" },
  50: { title: "JSON Student Database", urdu: "JSON ڈیٹا بیس", brief: "Combine OOP-era data skills with JSON: save students to JSON, load them, print the top student.", tasks: ["Save students list as JSON", "Load it back", "Print top student by marks"], starter: "import json\nstudents = [{\"name\": \"Ali\", \"marks\": 85}, {\"name\": \"Sara\", \"marks\": 92}]\n# save, load, report\n", hint: "json.dump/load + max with key.", solution: "import json\nstudents = [{\"name\": \"Ali\", \"marks\": 85}, {\"name\": \"Sara\", \"marks\": 92}]\nwith open(\"students.json\", \"w\") as f:\n    json.dump(students, f)\n\nwith open(\"students.json\") as f:\n    data = json.load(f)\n\ntop = max(data, key=lambda s: s[\"marks\"])\nprint(f\"Top student: {top['name']} ({top['marks']})\")", expectedOutput: "Top student: Sara (92)", inputValues: "" },
  55: { title: "Contact & Quiz Combo", urdu: "رابطے اور کوئز", brief: "Combine project skills: a contact lookup plus a one-question quiz score.", tasks: ["Contacts dict with .get lookup", "Quiz question checked from input", "Print contact and score"], starter: "contacts = {\"Ali\": \"0300-111\", \"Sara\": \"0300-222\"}\n# lookup + quiz\n", hint: ".get with default; compare lower-cased answer.", solution: "contacts = {\"Ali\": \"0300-111\", \"Sara\": \"0300-222\"}\nprint(\"Sara:\", contacts.get(\"Sara\", \"Not found\"))\nanswer = input(\"Capital of Pakistan? \")\nscore = 1 if answer.lower() == \"islamabad\" else 0\nprint(f\"Quiz score: {score}/1\")", expectedOutput: "Sara: 0300-222\nQuiz score: 1/1", inputValues: "Islamabad" },
  60: { title: "Final Capstone: Class Report App", urdu: "آخری بڑا پروجیکٹ", brief: "Everything together: functions, data, sorting, status and average in one complete report app.", tasks: ["report(students) function", "Sorted by marks, Pass/Fail status", "Class average and passed count"], starter: "# define report(students) and call it\n", hint: "Reuse your Day 59 report and add passed count.", solution: "def report(students):\n    for s in sorted(students, key=lambda s: s[\"marks\"], reverse=True):\n        status = \"Pass\" if s[\"marks\"] >= 50 else \"Fail\"\n        print(f\"{s['name']}: {s['marks']} ({status})\")\n    average = sum(s[\"marks\"] for s in students) / len(students)\n    passed = len([s for s in students if s[\"marks\"] >= 50])\n    print(f\"Average: {round(average, 1)}\")\n    print(f\"Passed: {passed}/{len(students)}\")\n\nreport([{\"name\": \"Ali\", \"marks\": 85}, {\"name\": \"Bilal\", \"marks\": 40}, {\"name\": \"Sara\", \"marks\": 92}])", expectedOutput: "Sara: 92 (Pass)\nAli: 85 (Pass)\nBilal: 40 (Fail)\nAverage: 72.3\nPassed: 2/3", inputValues: "" }
};

// ===== Advanced level (Days 61–90): phases, titles, practice, poll, projects =====
PHASES.push(
  { id: 7, title: "Phase 7 — Advanced Python", urdu: "اعلیٰ Python", range: "Days 61–70", desc: "Decorators, generators, dataclasses, typing, regex and testing." },
  { id: 8, title: "Phase 8 — Data, Web & APIs", urdu: "ڈیٹا اور ویب", range: "Days 71–80", desc: "CSV, SQLite, JSON validation, HTTP/REST, parsing, security and performance." },
  { id: 9, title: "Phase 9 — Automation, AI & Portfolio", urdu: "خودکاری اور پورٹ فولیو", range: "Days 81–90", desc: "Automation, CLI tools, logging, AI-assisted apps, Git, deployment and capstone." }
);
SYLLABUS_TITLES[59] = "Intermediate Capstone & Assessment";
SYLLABUS_TITLES.push(
  "Decorators", "Generators & yield", "Iterators", "Context Managers", "Dataclasses",
  "Type Hints", "Regular Expressions", "Advanced Collections & datetime", "Testing with unittest", "Advanced Python Assessment",
  "CSV Files", "SQLite Databases", "JSON Advanced & Validation", "HTTP & REST Concepts", "Working with API Data",
  "HTML & Text Parsing", "Web Scraping Ethics & Basics", "Authentication & Security Basics", "Caching & Performance", "Data & Web Assessment",
  "File Automation", "Command-Line Tools", "Logging", "Configuration & Environment", "AI APIs & Prompt Engineering",
  "Building an AI-Assisted App", "Git & GitHub Workflow", "Deployment & Sharing", "Portfolio Project Polish", "Final Advanced Capstone & Exam"
);
PRACTICE_BUILDERS.advanced = (d, c) => [
  px("Easy", "Decorator basics", `Write a decorator announce that prints "Start" before calling greet(), which prints Hello, ${c.name}.`, "# decorator + greet\n", "Wrapper calls func().", `def announce(func):\n    def wrapper():\n        print("Start")\n        func()\n    return wrapper\n\n@announce\ndef greet():\n    print("Hello, ${c.name}")\n\ngreet()`, `Start\nHello, ${c.name}`),
  px("Easy", "Generator squares", `Generator squares(n) yields squares 1..${c.b}. Print list(squares(${c.b})).`, "# generator with yield\n", "yield i*i in loop.", `def squares(n):\n    for i in range(1, n + 1):\n        yield i * i\n\nprint(list(squares(${c.b})))`, `[${Array.from({length: c.b}, (_, i) => (i + 1) * (i + 1)).join(", ")}]`),
  px("Easy", "Regex digits", `Use re.findall to print all numbers in "Day ${d} has ${c.b} tasks" as a list.`, "import re\n", "re.findall(r\"\\d+\", text)", `import re\nprint(re.findall(r"\\d+", "Day ${d} has ${c.b} tasks"))`, `['${d}', '${c.b}']`),
  px("Medium", "Dataclass student", `Dataclass Student(name, marks) with result() Pass/Fail. Print ${c.name} and result for ${c.marks} marks.`, "from dataclasses import dataclass\n", "@dataclass + method.", `from dataclasses import dataclass\n\n@dataclass\nclass Student:\n    name: str\n    marks: int\n    def result(self):\n        return "Pass" if self.marks >= 50 else "Fail"\n\ns = Student("${c.name}", ${c.marks})\nprint(s.name, s.result())`, `${c.name} ${c.marks >= 50 ? "Pass" : "Fail"}`),
  px("Medium", "Typed average", `Define average(values: list[int]) -> float returning rounded average. Print average([${c.marks}, ${c.marks + 10}, ${c.marks + 20}]).`, "# typed function\n", "round(sum/len, 1)", `def average(values: list[int]) -> float:\n    return round(sum(values) / len(values), 1)\n\nprint(average([${c.marks}, ${c.marks + 10}, ${c.marks + 20}]))`, `${(c.marks + 10).toFixed(1)}`),
  px("Medium", "Counter most common", `Counter("py-aura-${d}") — print most common character count only.`, "from collections import Counter\n", "Counter(text).most_common(1)[0][1]", `from collections import Counter\nprint(Counter("py-aura-${d}").most_common(1)[0][1])`, `${(() => { const t = "py-aura-" + d; const counts = {}; for (const ch of t) counts[ch] = (counts[ch]||0)+1; return Math.max(...Object.values(counts)); })()}`),
  px("Hard", "SQLite top student", `In-memory SQLite: create students(name, marks), insert ${c.name} ${c.marks} and ${c.name2} ${c.marks + 12}, print top name via ORDER BY marks DESC LIMIT 1.`, "import sqlite3\n", "connect(':memory:'), execute, fetchone.", `import sqlite3\nconn = sqlite3.connect(":memory:")\nconn.execute("CREATE TABLE students (name TEXT, marks INTEGER)")\nconn.executemany("INSERT INTO students VALUES (?, ?)", [("${c.name}", ${c.marks}), ("${c.name2}", ${c.marks + 12})])\nrow = conn.execute("SELECT name FROM students ORDER BY marks DESC LIMIT 1").fetchone()\nprint(row[0])`, c.name2),
  px("Hard", "Hash a password", `hashlib.sha256("pyaura${d}".encode()).hexdigest() — print first 12 characters.`, "import hashlib\n", "hexdigest()[:12]", `import hashlib\nprint(hashlib.sha256("pyaura${d}".encode()).hexdigest()[:12])`, `${({"61": "1b63cddeff56", "62": "171d4a6e56d9", "63": "89b8868f2322", "64": "ab03dc448ee3", "65": "2c00a38903ce", "66": "618b0d18ec4d", "67": "cf191871375e", "68": "99c07b2534dd", "69": "6689d1692192", "70": "d972f5ac790f", "71": "d79bbdf15e9d", "72": "d09473d3c6e7", "73": "4d2d3704fe57", "74": "a71d12151d89", "75": "12fbc9b3719f", "76": "c0019af090bd", "77": "c38ea3f9e1c0", "78": "8b358f0eacfc", "79": "949e97bacb9b", "80": "67a31583ac69", "81": "949850c35f30", "82": "1987065823d6", "83": "efc03baf2710", "84": "1f31cc982acd", "85": "e6904c03da14", "86": "da0146805cea", "87": "bb614bb3c77b", "88": "fa7dd051323f", "89": "a7c6f88a7503", "90": "8341036affe4"})[d]}`),
  px("Hard", "Cached fibonacci", `functools.lru_cache fib(n). Print fib(${c.b + 8}).`, "from functools import lru_cache\n", "Recursive fib with cache.", `from functools import lru_cache\n\n@lru_cache(maxsize=None)\ndef fib(n):\n    return n if n < 2 else fib(n - 1) + fib(n - 2)\n\nprint(fib(${c.b + 8}))`, `${(() => { let a = 0, b = 1; for (let i = 0; i < c.b + 8; i++) { const t = a + b; a = b; b = t; } return a; })()}`)
];
LESSON_POLLS.advanced = { q: "Poll: What separates an advanced Python developer?", options: ["Memorising syntax", "Designing, testing and shipping complete, reliable programs", "Using the newest library", "Writing the longest functions"], best: 1, why: "Advanced work is design, testing, security and delivery — not syntax tricks." };
Object.assign(MINI_PROJECTS, {
  65: { title: "Smart Student Dataclass App", urdu: "ڈیٹا کلاس ایپ", brief: "Combine decorators, generators and dataclasses: model students, generate passed names, announce the report.", tasks: ["Dataclass Student with result()", "Generator yielding passed students", "Decorator printing a heading"], starter: "from dataclasses import dataclass\n# build the app\n", hint: "yield inside a loop over students.", solution: "from dataclasses import dataclass\n\n@dataclass\nclass Student:\n    name: str\n    marks: int\n    def result(self):\n        return \"Pass\" if self.marks >= 50 else \"Fail\"\n\ndef passed(students):\n    for s in students:\n        if s.result() == \"Pass\":\n            yield s.name\n\nstudents = [Student(\"Ali\", 85), Student(\"Bilal\", 40), Student(\"Sara\", 92)]\nprint(\"Passed students:\")\nfor name in passed(students):\n    print(name)", expectedOutput: "Passed students:\nAli\nSara", inputValues: "" },
  70: { title: "Tested Marks Library", urdu: "ٹیسٹ شدہ لائبریری", brief: "Combine typing, regex and unittest thinking: validate marks text and compute a typed average.", tasks: ["Extract numbers with regex", "Typed average function", "Print count and average"], starter: "import re\ntext = \"Ali 85, Bilal 40, Sara 92\"\n# extract and average\n", hint: "map(int, re.findall(...))", solution: "import re\n\ndef average(values: list[int]) -> float:\n    return round(sum(values) / len(values), 1)\n\ntext = \"Ali 85, Bilal 40, Sara 92\"\nmarks = list(map(int, re.findall(r\"\\d+\", text)))\nprint(f\"Students: {len(marks)}\")\nprint(f\"Average: {average(marks)}\")", expectedOutput: "Students: 3\nAverage: 72.3", inputValues: "" },
  75: { title: "API Data Report (Simulated)", urdu: "API رپورٹ", brief: "Combine JSON, REST concepts and API data handling with a simulated response — no network needed.", tasks: ["Simulated response dict with status/data", "Check status == 200", "Print top post by likes"], starter: "response = {\"status\": 200, \"data\": [{\"title\": \"SEO\", \"likes\": 80}, {\"title\": \"Python\", \"likes\": 140}]}\n# handle response\n", hint: "max(data, key=lambda p: p[\"likes\"])", solution: "response = {\"status\": 200, \"data\": [{\"title\": \"SEO\", \"likes\": 80}, {\"title\": \"Python\", \"likes\": 140}]}\nif response[\"status\"] == 200:\n    top = max(response[\"data\"], key=lambda p: p[\"likes\"])\n    print(f\"Top post: {top['title']} ({top['likes']} likes)\")\nelse:\n    print(\"Request failed\")", expectedOutput: "Top post: Python (140 likes)", inputValues: "" },
  80: { title: "Secure Student Database", urdu: "محفوظ ڈیٹا بیس", brief: "Combine SQLite, hashing and validation: store a user with a hashed password and verify login.", tasks: ["SQLite in-memory users table", "Store sha256 hash, never plain text", "Verify correct password"], starter: "import sqlite3, hashlib\n# build secure store\n", hint: "Compare hashes, not passwords.", solution: "import sqlite3, hashlib\n\ndef hash_pw(pw):\n    return hashlib.sha256(pw.encode()).hexdigest()\n\nconn = sqlite3.connect(\":memory:\")\nconn.execute(\"CREATE TABLE users (name TEXT, pw_hash TEXT)\")\nconn.execute(\"INSERT INTO users VALUES (?, ?)\", (\"Ali\", hash_pw(\"secret123\")))\nrow = conn.execute(\"SELECT pw_hash FROM users WHERE name = ?\", (\"Ali\",)).fetchone()\nprint(\"Login OK\" if row[0] == hash_pw(\"secret123\") else \"Login failed\")", expectedOutput: "Login OK", inputValues: "" },
  85: { title: "AI Study Assistant (Simulated)", urdu: "AI مطالعہ معاون", brief: "Combine config, logging-style messages and AI prompt design with a simulated AI response.", tasks: ["Build a clear prompt from topic/level", "Simulated response function", "Print prompt and answer"], starter: "# prompt builder + simulated AI\n", hint: "Good prompts state role, task, level and format.", solution: "def build_prompt(topic, level):\n    return f\"Explain {topic} for a {level} student in Urdu + English with one example.\"\n\ndef fake_ai(prompt):\n    return \"Loops repeat actions: for i in range(3): print(i)\"\n\nprompt = build_prompt(\"for loops\", \"beginner\")\nprint(\"Prompt:\", prompt)\nprint(\"AI:\", fake_ai(prompt))", expectedOutput: "Prompt: Explain for loops for a beginner student in Urdu + English with one example.\nAI: Loops repeat actions: for i in range(3): print(i)", inputValues: "" },
  90: { title: "Final Capstone: Py-Aura Graduate App", urdu: "آخری کیپسٹون", brief: "Everything together: dataclass, JSON save/load, sorting, report and portfolio summary.", tasks: ["Dataclass students", "Save/load JSON", "Sorted report + average + passed count"], starter: "import json\nfrom dataclasses import dataclass\n# final capstone\n", hint: "Reuse your Day 60 report with dataclasses.", solution: "import json\nfrom dataclasses import dataclass, asdict\n\n@dataclass\nclass Student:\n    name: str\n    marks: int\n\nstudents = [Student(\"Ali\", 85), Student(\"Bilal\", 40), Student(\"Sara\", 92)]\nwith open(\"graduates.json\", \"w\") as f:\n    json.dump([asdict(s) for s in students], f)\n\nwith open(\"graduates.json\") as f:\n    data = json.load(f)\n\nfor s in sorted(data, key=lambda s: s[\"marks\"], reverse=True):\n    print(f\"{s['name']}: {s['marks']} ({'Pass' if s['marks'] >= 50 else 'Fail'})\")\nprint(f\"Average: {round(sum(s['marks'] for s in data) / len(data), 1)}\")\nprint(\"Py-Aura Graduate 🎓\")", expectedOutput: "Sara: 92 (Pass)\nAli: 85 (Pass)\nBilal: 40 (Fail)\nAverage: 72.3\nPy-Aura Graduate 🎓", inputValues: "" }
});

// Advanced lessons 61-90 (authored and solution-tested)
Object.assign(LESSONS, {
61:{s:"A decorator wraps a function to add behaviour before or after it runs, without changing the function's own code. Use functools.wraps so the wrapped function keeps its name.",u:"Decorator کسی function کے گرد اضافی عمل لپیٹ دیتا ہے، اصل code بدلے بغیر۔",v:0,
ex:`from functools import wraps

def log(func):
    @wraps(func)
    def wrapper(*args, **kwargs):
        print("Calling", func.__name__)
        return func(*args, **kwargs)
    return wrapper

@log
def greet(name):
    return "Assalamu alaikum, " + name

print(greet("Ali"))`,
p:["A decorator takes a function and returns a new function","@decorator above def is shorthand for func = decorator(func)","Use *args, **kwargs so the wrapper fits any function"],
e:[["Easy","Shout decorator","Define decorator shout that upper-cases the returned text. greet() returns \"hello\"; print greet() with @shout applied: HELLO","# define shout(func)\\n","wrapper returns func().upper().",`def shout(func):
    def wrapper():
        return func().upper()
    return wrapper

@shout
def greet():
    return "hello"

print(greet())`,"HELLO"],
["Medium","Repeat twice","Define decorator twice that prints the function's returned text two times. say() returns \"Python\"; call say() once with @twice.","# define twice(func)\\n","In wrapper, call func() and print the result twice.",`def twice(func):
    def wrapper():
        result = func()
        print(result)
        print(result)
    return wrapper

@twice
def say():
    return "Python"

say()`,"Python\nPython"],
["Hard","Count the calls","Define decorator counter that counts how many times the function is called in wrapper.count. Decorate add(a, b), call add(2, 3) and add(4, 5), then print add.count: 2","# define counter(func)\\n","Store count on the wrapper function itself.",`from functools import wraps

def counter(func):
    @wraps(func)
    def wrapper(*args, **kwargs):
        wrapper.count += 1
        return func(*args, **kwargs)
    wrapper.count = 0
    return wrapper

@counter
def add(a, b):
    return a + b

print(add(2, 3))
print(add(4, 5))
print(add.count)`,"5\n9\n2"]],
q:["What does a decorator do?",["Deletes a function","Wraps a function to add behaviour","Renames a variable","Imports a module"],1]},
62:{s:"A generator produces values one at a time with yield instead of building a whole list in memory. It pauses at each yield and resumes where it left off.",u:"Generator yield سے ایک ایک قدر دیتا ہے، پوری list یادداشت میں بنائے بغیر۔",v:0,
ex:`def squares(n):
    for i in range(1, n + 1):
        yield i * i

print(list(squares(4)))
print(sum(squares(4)))`,
p:["yield pauses the function and sends one value out","Generators are lazy: values are made only when asked","list(gen) collects all values; sum(gen) consumes them"],
e:[["Easy","Countdown generator","Define countdown(n) yielding n down to 1. Print list(countdown(3)).","# define countdown(n)\\n","Loop from n down to 1, yield each.",`def countdown(n):
    for i in range(n, 0, -1):
        yield i

print(list(countdown(3)))`,"[3, 2, 1]"],
["Medium","Even numbers","Define evens(limit) yielding even numbers up to limit. Print list(evens(10)).","# define evens(limit)\\n","Yield i when i % 2 == 0.",`def evens(limit):
    for i in range(1, limit + 1):
        if i % 2 == 0:
            yield i

print(list(evens(10)))`,"[2, 4, 6, 8, 10]"],
["Hard","Fibonacci generator","Define fibonacci(count) yielding the first count Fibonacci numbers starting 0, 1. Print list(fibonacci(7)).","# define fibonacci(count)\\n","Keep a, b and update a, b = b, a + b.",`def fibonacci(count):
    a, b = 0, 1
    for _ in range(count):
        yield a
        a, b = b, a + b

print(list(fibonacci(7)))`,"[0, 1, 1, 2, 3, 5, 8]"]],
q:["How is yield different from return?",["yield ends the function forever","yield pauses and can resume","yield only works in classes","There is no difference"],1]},
63:{s:"An iterator is an object you can step through with next() until it raises StopIteration. iter() creates one from a list, and custom classes become iterable with __iter__ and __next__.",u:"Iterator کو next() سے ایک ایک قدم چلایا جاتا ہے یہاں تک کہ اقدار ختم ہو جائیں۔",v:0,
ex:`names = ["Ali", "Sara", "Bilal"]
it = iter(names)
print(next(it))
print(next(it))
print(list(it))`,
p:["iter(obj) creates an iterator","next(it) gives the next value or raises StopIteration","A for loop uses the iterator protocol behind the scenes"],
e:[["Easy","Step with next","names = [\"Ali\", \"Sara\", \"Bilal\"]. Create an iterator and print the first two values with next(), each on its own line.","names = [\"Ali\", \"Sara\", \"Bilal\"]\\n# iterator here\\n","it = iter(names), then next(it).",`names = ["Ali", "Sara", "Bilal"]
it = iter(names)
print(next(it))
print(next(it))`,"Ali\nSara"],
["Medium","Countdown iterator class","Class Countdown(start) that is its own iterator: __iter__ returns self, __next__ counts down to 1 then raises StopIteration. Print list(Countdown(3)).","# class Countdown\\n","Track self.current; raise StopIteration at 0.",`class Countdown:
    def __init__(self, start):
        self.current = start
    def __iter__(self):
        return self
    def __next__(self):
        if self.current <= 0:
            raise StopIteration
        value = self.current
        self.current -= 1
        return value

print(list(Countdown(3)))`,"[3, 2, 1]"],
["Hard","Sum of evens iterator","Class Evens(limit) iterating over even numbers up to limit. Print sum(Evens(10)): 30","# class Evens\\n","Start at 2, step by 2, stop after limit.",`class Evens:
    def __init__(self, limit):
        self.limit = limit
        self.current = 2
    def __iter__(self):
        return self
    def __next__(self):
        if self.current > self.limit:
            raise StopIteration
        value = self.current
        self.current += 2
        return value

print(sum(Evens(10)))`,"30"]],
q:["What does next() raise when an iterator is finished?",["ValueError","StopIteration","IndexError","KeyError"],1]},
64:{s:"A context manager sets something up and always cleans it up, even if an error occurs. The with statement uses __enter__ and __exit__, or @contextmanager with yield.",u:"Context manager کام شروع بھی کرتا ہے اور غلطی ہو تب بھی صفائی یقینی بناتا ہے۔",v:0,
ex:`with open("note.txt", "w") as f:
    f.write("Day 64 done")

with open("note.txt") as f:
    print(f.read())`,
p:["with block runs __enter__ on entry and __exit__ on exit","Cleanup happens even when an exception is raised","@contextmanager turns a generator into a context manager"],
e:[["Easy","Write and read safely","Use with to write \"Py-Aura\" to aura.txt, then with to read and print it.","# two with blocks\\n","open(..., \"w\") then open(...) for reading.",`with open("aura.txt", "w") as f:
    f.write("Py-Aura")

with open("aura.txt") as f:
    print(f.read())`,"Py-Aura"],
["Medium","Tag context manager","Use @contextmanager to make tag(name) printing <name> before the block and </name> after. Inside with tag(\"b\"): print Hello.","from contextlib import contextmanager\\n# define tag(name)\\n","Print opening, yield, print closing.",`from contextlib import contextmanager

@contextmanager
def tag(name):
    print(f"<{name}>")
    yield
    print(f"</{name}>")

with tag("b"):
    print("Hello")`,"<b>\nHello\n</b>"],
["Hard","Connection manager class","Class Connection with __enter__ printing Connected and returning self, __exit__ printing Closed. Inside with Connection(): print Working.","# class Connection\\n","__enter__ returns self; __exit__ always runs.",`class Connection:
    def __enter__(self):
        print("Connected")
        return self
    def __exit__(self, exc_type, exc, tb):
        print("Closed")
        return False

with Connection():
    print("Working")`,"Connected\nWorking\nClosed"]],
q:["When is __exit__ called?",["Only when there is no error","Always, even after an exception","Before __enter__","Never automatically"],1]},
65:{s:"A dataclass auto-writes __init__, __repr__ and __eq__ from typed fields, so data classes need almost no boilerplate. Use field(default_factory=...) for mutable defaults and frozen=True for read-only objects.",u:"Dataclass typed fields سے خود __init__ اور __repr__ بنا دیتا ہے، کم code میں صاف ڈیٹا۔",v:0,
ex:`from dataclasses import dataclass

@dataclass
class Student:
    name: str
    marks: int

s = Student("Sara", 92)
print(s)
print(s.marks)`,
p:["@dataclass generates __init__, __repr__ and __eq__","Fields are declared with type hints","Mutable defaults need field(default_factory=list)"],
e:[["Easy","Point dataclass","Dataclass Point with x: int and y: int. Create Point(2, 3) and print it: Point(x=2, y=3)","from dataclasses import dataclass\\n# class Point\\n","Just declare the two fields.",`from dataclasses import dataclass

@dataclass
class Point:
    x: int
    y: int

print(Point(2, 3))`,"Point(x=2, y=3)"],
["Medium","Product with method","Dataclass Product(name: str, price: int, qty: int = 1) with total() returning price * qty. Print Product(\"Book\", 500, 3).total(): 1500","from dataclasses import dataclass\\n# class Product\\n","Default qty = 1; total multiplies.",`from dataclasses import dataclass

@dataclass
class Product:
    name: str
    price: int
    qty: int = 1
    def total(self):
        return self.price * self.qty

print(Product("Book", 500, 3).total())`,"1500"],
["Hard","Course with student list","Dataclass Course(title: str, students: list = field(default_factory=list)) with enroll(name). Enroll Ali and Sara into Course(\"Python\"), print course.students.","from dataclasses import dataclass, field\\n# class Course\\n","default_factory=list gives each course its own list.",`from dataclasses import dataclass, field

@dataclass
class Course:
    title: str
    students: list = field(default_factory=list)
    def enroll(self, name):
        self.students.append(name)

course = Course("Python")
course.enroll("Ali")
course.enroll("Sara")
print(course.students)`,"['Ali', 'Sara']"]],
q:["Why use field(default_factory=list) instead of students = []?",["It is shorter","Each object gets its own list, not a shared one","Lists cannot be fields otherwise","It sorts the list"],1]},
66:{s:"Type hints document what types a function expects and returns, making code clearer and letting tools catch mistakes early. Python does not enforce them at runtime — they are guidance for humans and checkers.",u:"Type hints بتاتے ہیں کہ function کس قسم کی قدر لے گا اور دے گا، code واضح ہو جاتا ہے۔",v:0,
ex:`def average(nums: list[float]) -> float:
    return sum(nums) / len(nums)

print(average([80.0, 90.0, 100.0]))`,
p:["Annotate parameters: name: str, marks: int","Annotate the return: -> int","Hints are not enforced at runtime; tools like mypy check them"],
e:[["Easy","Annotated add","Define add(a: int, b: int) -> int returning a + b. Print add(7, 8).","# define add with hints\\n","Hints after each parameter and before the colon.",`def add(a: int, b: int) -> int:
    return a + b

print(add(7, 8))`,"15"],
["Medium","Greet with default","Define greet(name: str, times: int = 1) -> str returning \"Assalamu alaikum, {name}!\" repeated times, joined by a space. Print greet(\"Ali\", 2).","# define greet with hints\\n","Build one greeting, join a list of copies.",`def greet(name: str, times: int = 1) -> str:
    message = f"Assalamu alaikum, {name}!"
    return " ".join([message] * times)

print(greet("Ali", 2))`,"Assalamu alaikum, Ali! Assalamu alaikum, Ali!"],
["Hard","Optional lookup","from typing import Optional. Define find_marks(students: dict[str, int], name: str) -> Optional[int] returning students.get(name). Print find_marks({\"Ali\": 85}, \"Ali\") and find_marks({\"Ali\": 85}, \"Sara\") on separate lines.","from typing import Optional\\n# define find_marks\\n",".get returns None when the key is missing.",`from typing import Optional

def find_marks(students: dict[str, int], name: str) -> Optional[int]:
    return students.get(name)

print(find_marks({"Ali": 85}, "Ali"))
print(find_marks({"Ali": 85}, "Sara"))`,"85\nNone"]],
q:["Does Python stop your program if a type hint is wrong at runtime?",["Yes, always","No, hints are not enforced at runtime","Only for int","Only in classes"],1]},
67:{s:"Regular expressions describe text patterns: \\d is a digit, + means one or more, and groups in brackets capture parts. re.findall extracts all matches, re.match checks the start, re.sub replaces.",u:"Regex متن کے pattern تلاش کرتا ہے، جیسے تمام اعداد یا ای میل کی جانچ۔",v:0,
ex:`import re

text = "Day 61 of 90, lesson 7"
print(re.findall(r"\\d+", text))
print(re.sub(r"\\d+", "#", text))`,
p:["Use raw strings r\"...\" for patterns","\\d digit, \\w word character, \\s whitespace","findall returns a list; groups capture with ( )"],
e:[["Easy","Find the numbers","Use re.findall to print all numbers in \"Room 12, floor 3\": ['12', '3']","import re\\n# find numbers\\n","Pattern r\"\\d+\" matches digit groups.",`import re

print(re.findall(r"\\d+", "Room 12, floor 3"))`,"['12', '3']"],
["Medium","Validate an email","Check \"ali@example.com\" against pattern r\"^[\\w.]+@[\\w.]+\\.\\w+$\" and print True if it matches, else False.","import re\\n# validate email\\n","bool(re.match(pattern, email))",`import re

email = "ali@example.com"
print(bool(re.match(r"^[\\w.]+@[\\w.]+\\.\\w+$", email)))`,"True"],
["Hard","Extract date parts","From \"21-12-2026\" capture day, month, year with groups and print them as a tuple: ('21', '12', '2026')","import re\\n# capture groups\\n","Pattern r\"(\\d+)-(\\d+)-(\\d+)\", then .groups().",`import re

match = re.match(r"(\\d+)-(\\d+)-(\\d+)", "21-12-2026")
print(match.groups())`,"('21', '12', '2026')"]],
q:["What does \\d+ match?",["One letter","One or more digits","A space","End of text"],1]},
68:{s:"collections adds power tools: Counter counts items, defaultdict creates missing values, deque adds/removes at both ends, namedtuple gives fields names. datetime handles dates and timedelta does date maths.",u:"collections کے اوزار گنتی، گروپنگ اور قطار آسان کرتے ہیں، datetime تاریخوں کا حساب کرتا ہے۔",v:0,
ex:`from collections import Counter
from datetime import date, timedelta

words = ["py", "code", "py", "learn", "py"]
print(Counter(words).most_common(1))
print(date(2026, 12, 21) + timedelta(days=10))`,
p:["Counter counts and ranks with most_common()","defaultdict(list) is perfect for grouping","timedelta(days=n) adds or subtracts days"],
e:[["Easy","Count with Counter","Print Counter([\"a\", \"b\", \"a\", \"a\", \"b\"])[\"a\"]: 3","from collections import Counter\\n# count here\\n","Counter(list) then look up the key.",`from collections import Counter

print(Counter(["a", "b", "a", "a", "b"])["a"])`,"3"],
["Medium","Group with defaultdict","Group students by grade: pairs [(\"A\", \"Ali\"), (\"B\", \"Bilal\"), (\"A\", \"Sara\")] into defaultdict(list), print dict(groups).","from collections import defaultdict\\n# group here\\n","groups[grade].append(name) — no key check needed.",`from collections import defaultdict

groups = defaultdict(list)
for grade, name in [("A", "Ali"), ("B", "Bilal"), ("A", "Sara")]:
    groups[grade].append(name)
print(dict(groups))`,"{'A': ['Ali', 'Sara'], 'B': ['Bilal']}"],
["Hard","Date maths","Start = date(2026, 12, 21). Print start + 30 days, then days between date(2027, 1, 20) and start, each on its own line.","from datetime import date, timedelta\\n# date maths\\n","timedelta(days=30); subtract dates for .days.",`from datetime import date, timedelta

start = date(2026, 12, 21)
print(start + timedelta(days=30))
print((date(2027, 1, 20) - start).days)`,"2027-01-20\n30"]],
q:["Which tool is best for counting how often each word appears?",["deque","Counter","namedtuple","timedelta"],1]},
69:{s:"unittest checks your code automatically: write TestCase classes with assertEqual and assertRaises, then run them. A passing suite prints its result — here we run it quietly and print the outcome.",u:"unittest آپ کے code کو خودکار طور پر جانچتا ہے، تاکہ تبدیلی سے پرانا کام نہ ٹوٹے۔",v:0,
ex:`import io
import unittest

def add(a, b):
    return a + b

class TestAdd(unittest.TestCase):
    def test_add(self):
        self.assertEqual(add(2, 3), 5)

result = unittest.TextTestRunner(stream=io.StringIO()).run(
    unittest.TestLoader().loadTestsFromTestCase(TestAdd))
print("Passed:", result.wasSuccessful())`,
p:["Test methods start with test_","assertEqual checks values; assertRaises checks errors","Run tests after every change to catch regressions"],
e:[["Easy","First unit test","Define square(n). TestCase with one test asserting square(4) == 16. Run quietly with TextTestRunner(stream=io.StringIO()) and print result.wasSuccessful(): True","import io, unittest\\n# define square and test\\n","loadTestsFromTestCase, then run.",`import io
import unittest

def square(n):
    return n * n

class TestSquare(unittest.TestCase):
    def test_square(self):
        self.assertEqual(square(4), 16)

result = unittest.TextTestRunner(stream=io.StringIO()).run(
    unittest.TestLoader().loadTestsFromTestCase(TestSquare))
print(result.wasSuccessful())`,"True"],
["Medium","Test an error case","Define divide(a, b) raising ValueError if b == 0. Two tests: divide(10, 2) == 5.0 and assertRaises ValueError for divide(10, 0). Print result.testsRun and result.wasSuccessful() on separate lines.","import io, unittest\\n# define divide and tests\\n","with self.assertRaises(ValueError): divide(10, 0)",`import io
import unittest

def divide(a, b):
    if b == 0:
        raise ValueError("Cannot divide by zero")
    return a / b

class TestDivide(unittest.TestCase):
    def test_divide(self):
        self.assertEqual(divide(10, 2), 5.0)
    def test_zero(self):
        with self.assertRaises(ValueError):
            divide(10, 0)

result = unittest.TextTestRunner(stream=io.StringIO()).run(
    unittest.TestLoader().loadTestsFromTestCase(TestDivide))
print(result.testsRun)
print(result.wasSuccessful())`,"2\nTrue"],
["Hard","setUp with a list","TestCase with setUp creating self.items = [1, 2, 3]. Test append makes len 4; test remove(2) leaves [1, 3]. Print result.testsRun and result.wasSuccessful() on separate lines.","import io, unittest\\n# TestCase with setUp\\n","setUp runs before each test, fresh list each time.",`import io
import unittest

class TestList(unittest.TestCase):
    def setUp(self):
        self.items = [1, 2, 3]
    def test_append(self):
        self.items.append(4)
        self.assertEqual(len(self.items), 4)
    def test_remove(self):
        self.items.remove(2)
        self.assertEqual(self.items, [1, 3])

result = unittest.TextTestRunner(stream=io.StringIO()).run(
    unittest.TestLoader().loadTestsFromTestCase(TestList))
print(result.testsRun)
print(result.wasSuccessful())`,"2\nTrue"]],
q:["What must a unittest test method name start with?",["check_","test_","run_","assert_"],1]},
70:{s:"Advanced Python assessment: combine decorators, generators, dataclasses, regex, collections and testing in mixed problems. Solve all three to prove Phase 7 mastery.",u:"جانچ: decorator، generator، dataclass اور regex ملا کر مسائل حل کریں۔",v:0,
ex:`from dataclasses import dataclass

@dataclass
class Student:
    name: str
    marks: int

students = [Student("Ali", 85), Student("Bilal", 40), Student("Sara", 92)]
passed = [s.name for s in students if s.marks >= 50]
print(passed)`,
p:["Combine tools: dataclass for data, generator for flow","Decorators add behaviour without touching core code","Test what you build"],
e:[["Easy","Generator sum","Define squares(n) yielding squares 1..n. Print sum(squares(5)): 55","# define squares(n)\\n","yield i * i, then sum the generator.",`def squares(n):
    for i in range(1, n + 1):
        yield i * i

print(sum(squares(5)))`,"55"],
["Medium","Top word with regex + Counter","Text: \"python code python learn code python\". Use re.findall(r\"\\w+\", text) and Counter to print the most common word: python","import re\\nfrom collections import Counter\\n# count words\\n","most_common(1)[0][0] gives the top word.",`import re
from collections import Counter

text = "python code python learn code python"
words = re.findall(r"\\w+", text)
print(Counter(words).most_common(1)[0][0])`,"python"],
["Hard","Dataclass + generator report","Dataclass Student(name: str, marks: int). Generator passed(students) yields names with marks >= 50. For Ali 85, Bilal 40, Sara 92 print list(passed(students)).","from dataclasses import dataclass\\n# Student + passed generator\\n","Yield s.name when s.marks >= 50.",`from dataclasses import dataclass

@dataclass
class Student:
    name: str
    marks: int

def passed(students):
    for s in students:
        if s.marks >= 50:
            yield s.name

students = [Student("Ali", 85), Student("Bilal", 40), Student("Sara", 92)]
print(list(passed(students)))`,"['Ali', 'Sara']"]],
q:["Which combination is most Pythonic for filtering passed student names?",["Manual index loop with flags","Generator/comprehension over dataclass objects","Copy-paste print statements","Global variables"],1]},
71:{s:"CSV files store table data as comma-separated text. Python's csv module reads rows as lists or dictionaries and writes them back safely, even when values contain commas.",u:"CSV فائل میں جدول کا ڈیٹا کاما سے الگ متن کی شکل میں ہوتا ہے، اور csv ماڈیول اسے محفوظ طریقے سے پڑھتا اور لکھتا ہے۔",v:0,
ex:`import csv

with open("students.csv", "w", newline="") as f:
    writer = csv.writer(f)
    writer.writerow(["name", "marks"])
    writer.writerow(["Ali", 85])
    writer.writerow(["Sara", 92])

with open("students.csv", newline="") as f:
    for row in csv.DictReader(f):
        print(row["name"], row["marks"])`,
p:["csv.writer writes rows; csv.DictReader reads rows as dicts","Open CSV files with newline=\"\" to avoid blank lines","Values read from CSV are strings — convert numbers with int()"],
e:[["Easy","Write and read names","Write students.csv with header name,marks and rows Ali,85 and Sara,92. Then read it with DictReader and print each name on its own line.","import csv\n# write, then read\n","writerow for header and rows; print row[\"name\"].",`import csv

with open("students.csv", "w", newline="") as f:
    writer = csv.writer(f)
    writer.writerow(["name", "marks"])
    writer.writerow(["Ali", 85])
    writer.writerow(["Sara", 92])

with open("students.csv", newline="") as f:
    for row in csv.DictReader(f):
        print(row["name"])`,"Ali\nSara"],
["Medium","Total marks from CSV","Create marks.csv with header name,marks and rows Ali,85 Sara,92 Bilal,67. Read it and print the total marks: 244","import csv\n# write rows, then sum int(row[\"marks\"])\n","Convert marks to int before adding.",`import csv

with open("marks.csv", "w", newline="") as f:
    writer = csv.writer(f)
    writer.writerow(["name", "marks"])
    writer.writerows([["Ali", 85], ["Sara", 92], ["Bilal", 67]])

total = 0
with open("marks.csv", newline="") as f:
    for row in csv.DictReader(f):
        total += int(row["marks"])
print(total)`,"244"],
["Hard","Rank students from CSV","Create class.csv with header name,marks and rows Ali,85 Sara,92 Bilal,67 Maryam,92. Print names sorted by marks, highest first, one per line (keep Sara before Maryam).","import csv\n# read into a list, sort, print names\n","sorted(rows, key=lambda r: int(r[\"marks\"]), reverse=True)",`import csv

with open("class.csv", "w", newline="") as f:
    writer = csv.writer(f)
    writer.writerow(["name", "marks"])
    writer.writerows([["Ali", 85], ["Sara", 92], ["Bilal", 67], ["Maryam", 92]])

with open("class.csv", newline="") as f:
    rows = list(csv.DictReader(f))

for row in sorted(rows, key=lambda r: int(r["marks"]), reverse=True):
    print(row["name"])`,"Sara\nMaryam\nAli\nBilal"]],
q:["When reading a CSV with DictReader, row[\"marks\"] is which type?",["int","str","float","list"],1]},
72:{s:"SQLite is a real database built into Python — no server needed. You create tables, insert rows with placeholders, and query with SELECT, WHERE and ORDER BY.",u:"SQLite Python کے اندر موجود اصل ڈیٹا بیس ہے؛ جدول بنا کر قطاریں ڈالیں اور SELECT سے سوال پوچھیں۔",v:0,
ex:`import sqlite3

conn = sqlite3.connect(":memory:")
conn.execute("CREATE TABLE students (name TEXT, marks INTEGER)")
conn.executemany("INSERT INTO students VALUES (?, ?)",
                 [("Ali", 85), ("Sara", 92)])
for name, marks in conn.execute(
        "SELECT name, marks FROM students ORDER BY marks DESC"):
    print(name, marks)
conn.close()`,
p:["sqlite3.connect(\":memory:\") makes a temporary database","Always use ? placeholders — never build SQL with f-strings","commit() saves changes to a file database"],
e:[["Easy","Insert and count","In an in-memory database, create table students (name TEXT, marks INTEGER), insert Ali 85 and Sara 92, then print the row count: 2","import sqlite3\nconn = sqlite3.connect(\":memory:\")\n# create, insert, count\n","SELECT COUNT(*) FROM students, then fetchone()[0].",`import sqlite3

conn = sqlite3.connect(":memory:")
conn.execute("CREATE TABLE students (name TEXT, marks INTEGER)")
conn.executemany("INSERT INTO students VALUES (?, ?)",
                 [("Ali", 85), ("Sara", 92)])
count = conn.execute("SELECT COUNT(*) FROM students").fetchone()[0]
print(count)
conn.close()`,"2"],
["Medium","Filter with WHERE","Insert Ali 85, Sara 92, Bilal 67 into students. Print names with marks >= 80, highest first, one per line.","import sqlite3\nconn = sqlite3.connect(\":memory:\")\n# create, insert, query\n","WHERE marks >= ? ORDER BY marks DESC",`import sqlite3

conn = sqlite3.connect(":memory:")
conn.execute("CREATE TABLE students (name TEXT, marks INTEGER)")
conn.executemany("INSERT INTO students VALUES (?, ?)",
                 [("Ali", 85), ("Sara", 92), ("Bilal", 67)])
for (name,) in conn.execute(
        "SELECT name FROM students WHERE marks >= ? ORDER BY marks DESC", (80,)):
    print(name)
conn.close()`,"Sara\nAli"],
["Hard","Update and average","Insert Ali 85, Sara 92, Bilal 67. Update Bilal's marks to 77, then print the average marks rounded to 1 decimal: 84.7","import sqlite3\nconn = sqlite3.connect(\":memory:\")\n# create, insert, update, average\n","UPDATE students SET marks = ? WHERE name = ?; AVG(marks).",`import sqlite3

conn = sqlite3.connect(":memory:")
conn.execute("CREATE TABLE students (name TEXT, marks INTEGER)")
conn.executemany("INSERT INTO students VALUES (?, ?)",
                 [("Ali", 85), ("Sara", 92), ("Bilal", 67)])
conn.execute("UPDATE students SET marks = ? WHERE name = ?", (77, "Bilal"))
average = conn.execute("SELECT AVG(marks) FROM students").fetchone()[0]
print(round(average, 1))
conn.close()`,"84.7"]],
q:["Why use ? placeholders in SQL instead of f-strings?",["They are faster to type","They prevent SQL injection","They sort results","They create the table"],1]},
73:{s:"Real JSON from users and APIs cannot be trusted blindly. Validation checks required keys, correct types and sensible ranges before your program uses the data.",u:"باہر سے آیا JSON ہمیشہ جانچیں: ضروری خانے، درست قسم اور مناسب حد یقینی بنائیں۔",v:0,
ex:`import json

data = json.loads('{"name": "Ali", "marks": 85}')
required = ["name", "marks"]
missing = [key for key in required if key not in data]
print("Missing:", missing)
print("Valid:", not missing and isinstance(data["marks"], int))`,
p:["Check required keys before accessing them","isinstance() verifies types; bool is a subclass of int — check carefully","Collect all errors and report them together"],
e:[["Easy","Missing keys","data = {\"name\": \"Ali\"}. Required keys are name and marks. Print the list of missing keys: ['marks']","data = {\"name\": \"Ali\"}\nrequired = [\"name\", \"marks\"]\n# find missing\n","[key for key in required if key not in data]",`data = {"name": "Ali"}
required = ["name", "marks"]
missing = [key for key in required if key not in data]
print(missing)`,"['marks']"],
["Medium","Validate a record","Define validate(student) returning a list of errors: \"name required\" if name is missing/empty, \"marks must be 0-100\" if marks is not an int in range. Print validate({\"name\": \"\", \"marks\": 120}) and validate({\"name\": \"Sara\", \"marks\": 92}).","# define validate(student)\n","Check name first, then marks type and range.",`def validate(student):
    errors = []
    if not student.get("name"):
        errors.append("name required")
    marks = student.get("marks")
    if not isinstance(marks, int) or isinstance(marks, bool) or not 0 <= marks <= 100:
        errors.append("marks must be 0-100")
    return errors

print(validate({"name": "", "marks": 120}))
print(validate({"name": "Sara", "marks": 92}))`,"['name required', 'marks must be 0-100']\n[]"],
["Hard","Clean valid records","records = Ali 85, Bilal \"eighty\", Sara 92, Maryam 150 (name/marks dicts). Keep only records whose marks is an int between 0 and 100, print their names joined by \", \": Ali, Sara","records = [{\"name\": \"Ali\", \"marks\": 85}, {\"name\": \"Bilal\", \"marks\": \"eighty\"}, {\"name\": \"Sara\", \"marks\": 92}, {\"name\": \"Maryam\", \"marks\": 150}]\n# filter and join\n","isinstance check plus range check in a comprehension.",`records = [{"name": "Ali", "marks": 85}, {"name": "Bilal", "marks": "eighty"},
           {"name": "Sara", "marks": 92}, {"name": "Maryam", "marks": 150}]
valid = [r["name"] for r in records
         if isinstance(r["marks"], int) and 0 <= r["marks"] <= 100]
print(", ".join(valid))`,"Ali, Sara"]],
q:["A JSON record has marks: \"85\" (text). Best first step?",["Use it in maths directly","Validate/convert it before use","Delete the record silently","Print it as a number"],1]},
74:{s:"HTTP is how apps talk to servers: GET reads, POST creates, and status codes report the result — 200 OK, 201 Created, 400 Bad Request, 404 Not Found. Here we simulate responses with dictionaries, no network needed.",u:"HTTP میں GET پڑھتا ہے، POST بناتا ہے، اور status code نتیجہ بتاتا ہے؛ یہاں ہم جواب کی نقل dict سے کریں گے۔",v:0,
ex:`students = {1: "Ali", 2: "Sara"}

def get_student(student_id):
    if student_id in students:
        return 200, {"id": student_id, "name": students[student_id]}
    return 404, {"error": "Student not found"}

print(get_student(1))
print(get_student(9))`,
p:["GET reads data; POST creates new data","2xx = success, 4xx = client error, 5xx = server error","A REST response usually carries JSON data"],
e:[["Easy","Status meanings","status = {200: \"OK\", 404: \"Not Found\"}. Print status[200] and status.get(500, \"Unknown\") on separate lines.","status = {200: \"OK\", 404: \"Not Found\"}\n# print both\n","Direct access, then .get with default.",`status = {200: "OK", 404: "Not Found"}
print(status[200])
print(status.get(500, "Unknown"))`,"OK\nUnknown"],
["Medium","Simulate GET","students = {1: \"Ali\", 2: \"Sara\"}. Define get_student(id) returning (200, name) if found else (404, \"Not Found\"). Print get_student(2) and get_student(7).","students = {1: \"Ali\", 2: \"Sara\"}\n# define get_student\n","if student_id in students: return 200, ...",`students = {1: "Ali", 2: "Sara"}

def get_student(student_id):
    if student_id in students:
        return 200, students[student_id]
    return 404, "Not Found"

print(get_student(2))
print(get_student(7))`,"(200, 'Sara')\n(404, 'Not Found')"],
["Hard","Simulate POST","Define create_student(data, existing) returning (400, \"Name required\") if data has no name, else add it with the next id and return (201, new_id). Start existing = {1: \"Ali\"}. Print create_student({\"name\": \"Sara\"}, existing), create_student({}, existing), then len(existing).","existing = {1: \"Ali\"}\n# define create_student(data, existing)\n","next id = max(existing) + 1; validate name first.",`def create_student(data, existing):
    if not data.get("name"):
        return 400, "Name required"
    new_id = max(existing) + 1 if existing else 1
    existing[new_id] = data["name"]
    return 201, new_id

existing = {1: "Ali"}
print(create_student({"name": "Sara"}, existing))
print(create_student({}, existing))
print(len(existing))`,"(201, 2)\n(400, 'Name required')\n2"]],
q:["Which status code means a resource was successfully created?",["200","201","404","500"],1]},
75:{s:"API responses wrap useful records inside keys like \"results\", with pagination info beside them. Your job: extract, filter, sort and page the data your app actually needs.",u:"API جواب میں اصل ریکارڈ اکثر results کے اندر ہوتے ہیں؛ انہیں نکالنا، چھانٹنا اور صفحات میں بانٹنا سیکھیں۔",v:0,
ex:`response = {
    "count": 3,
    "results": [
        {"title": "Python Basics", "rating": 4.8},
        {"title": "Web Design", "rating": 4.2},
        {"title": "Data Skills", "rating": 4.9},
    ],
}
for course in response["results"]:
    print(course["title"], course["rating"])`,
p:["Find where the records live before processing","Never assume every field exists — use .get()","Pagination: page size, total count and slicing"],
e:[["Easy","Extract titles","response = {\"results\": [{\"title\": \"Python\"}, {\"title\": \"SEO\"}, {\"title\": \"Design\"}]}. Print each title on its own line.","response = {\"results\": [{\"title\": \"Python\"}, {\"title\": \"SEO\"}, {\"title\": \"Design\"}]}\n# loop results\n","for item in response[\"results\"]: print(item[\"title\"])",`response = {"results": [{"title": "Python"}, {"title": "SEO"}, {"title": "Design"}]}
for item in response["results"]:
    print(item["title"])`,"Python\nSEO\nDesign"],
["Medium","Top rated courses","courses = Python Basics 4.8, Web Design 4.2, Data Skills 4.9, SEO Pro 4.5 (title/rating). Print titles with rating >= 4.5, highest first.","courses = [{\"title\": \"Python Basics\", \"rating\": 4.8}, {\"title\": \"Web Design\", \"rating\": 4.2}, {\"title\": \"Data Skills\", \"rating\": 4.9}, {\"title\": \"SEO Pro\", \"rating\": 4.5}]\n# filter, sort, print\n","Filter first, then sorted(..., key=rating, reverse=True).",`courses = [{"title": "Python Basics", "rating": 4.8},
           {"title": "Web Design", "rating": 4.2},
           {"title": "Data Skills", "rating": 4.9},
           {"title": "SEO Pro", "rating": 4.5}]
top = sorted([c for c in courses if c["rating"] >= 4.5],
             key=lambda c: c["rating"], reverse=True)
for course in top:
    print(course["title"])`,"Data Skills\nPython Basics\nSEO Pro"],
["Hard","Pagination","items = list(range(1, 26)) (25 items), page_size = 10. Print page 2 items as a list, then the total number of pages: 3","import math\nitems = list(range(1, 26))\npage_size = 10\n# slice page 2, compute pages\n","Page 2 slice is items[10:20]; pages = math.ceil(25/10).",`import math

items = list(range(1, 26))
page_size = 10
page = 2
start = (page - 1) * page_size
print(items[start:start + page_size])
print(math.ceil(len(items) / page_size))`,"[11, 12, 13, 14, 15, 16, 17, 18, 19, 20]\n3"]],
q:["An API returns 95 items with page_size 10. How many pages?",["9","10","11","95"],1]},
76:{s:"Text and HTML often hide the data you need inside tags and sentences. String methods handle simple cases; the re module finds patterns like numbers, emails and tag contents.",u:"متن اور HTML میں چھپا ڈیٹا string methods اور re کے pattern سے نکالا جاتا ہے۔",v:0,
ex:`import re

html = "<h1>Py-Aura Course</h1><p>Price: 1500 rupees</p>"
title = re.search(r"<h1>(.*?)</h1>", html).group(1)
numbers = re.findall(r"\\d+", html)
print(title)
print(numbers)`,
p:["re.search finds the first match; re.findall finds all","(.*?) captures text between tags, non-greedy","\\d means digit; use raw strings r\"...\" for patterns"],
e:[["Easy","Find numbers","import re. Print re.findall(r\"\\d+\", \"Day 71 of 90, batch 3\").","import re\n# find all numbers\n","Pattern r\"\\d+\" matches digit groups.",`import re

print(re.findall(r"\\d+", "Day 71 of 90, batch 3"))`,"['71', '90', '3']"],
["Medium","Extract heading","html = \"<h1>Learn Python</h1><p>Welcome</p>\". Use re.search to print the h1 text: Learn Python","import re\nhtml = \"<h1>Learn Python</h1><p>Welcome</p>\"\n# extract h1\n","r\"<h1>(.*?)</h1>\" then .group(1).",`import re

html = "<h1>Learn Python</h1><p>Welcome</p>"
print(re.search(r"<h1>(.*?)</h1>", html).group(1))`,"Learn Python"],
["Hard","Extract links","html contains links: <a href=\"/python\">Python</a> <a href=\"/seo\">SEO</a> <a href=\"https://example.com\">Site</a>. Print all href values as a list.","import re\nhtml = '<a href=\"/python\">Python</a> <a href=\"/seo\">SEO</a> <a href=\"https://example.com\">Site</a>'\n# find hrefs\n","Pattern r'href=\"(.*?)\"' with findall.",`import re

html = '<a href="/python">Python</a> <a href="/seo">SEO</a> <a href="https://example.com">Site</a>'
print(re.findall(r'href="(.*?)"', html))`,"['/python', '/seo', 'https://example.com']"]],
q:["Which re function returns ALL matches as a list?",["re.search","re.findall","re.match","re.group"],1]},
77:{s:"Web scraping means reading public web pages with code. Do it ethically: respect robots.txt and site terms, identify yourself, slow down, and prefer an official API when one exists. Here we parse a sample HTML string only.",u:"Scraping میں اخلاقیات ضروری ہیں: robots.txt اور شرائط کا احترام کریں، رفتار کم رکھیں، اور API ہو تو وہی استعمال کریں۔",v:0,
ex:`import re

html = """
<div class="product"><span class="name">Notebook</span>
<span class="price">250</span></div>
<div class="product"><span class="name">Pen</span>
<span class="price">50</span></div>
"""
names = re.findall(r'class="name">(.*?)</span>', html)
prices = re.findall(r'class="price">(.*?)</span>', html)
for name, price in zip(names, prices):
    print(name, price)`,
p:["Check robots.txt and terms before scraping any site","Add delays and cache pages — never hammer a server","Prefer official APIs; scrape only public data you may use"],
e:[["Easy","Count paragraphs","html = \"<p>One</p><p>Two</p><p>Three</p>\". Print how many <p> tags it contains: 3","html = \"<p>One</p><p>Two</p><p>Three</p>\"\n# count tags\n","html.count(\"<p>\")",`html = "<p>One</p><p>Two</p><p>Three</p>"
print(html.count("<p>"))`,"3"],
["Medium","Product list","Parse the sample HTML in the starter: print each product as Name: price, one per line.","import re\nhtml = '<span class=\"name\">Notebook</span><span class=\"price\">250</span><span class=\"name\">Pen</span><span class=\"price\">50</span>'\n# extract and pair\n","findall names and prices, then zip.",`import re

html = ('<span class="name">Notebook</span><span class="price">250</span>'
        '<span class="name">Pen</span><span class="price">50</span>')
names = re.findall(r'class="name">(.*?)</span>', html)
prices = re.findall(r'class="price">(.*?)</span>', html)
for name, price in zip(names, prices):
    print(f"{name}: {price}")`,"Notebook: 250\nPen: 50"],
["Hard","Ethical check + titles","robots = {\"/public\": True, \"/private\": False}. Define allowed(path) returning robots.get(path, False). Print allowed(\"/public\"), allowed(\"/private\"), allowed(\"/unknown\") on separate lines.","robots = {\"/public\": True, \"/private\": False}\n# define allowed(path)\n","Default to False when a path is not listed.",`robots = {"/public": True, "/private": False}

def allowed(path):
    return robots.get(path, False)

print(allowed("/public"))
print(allowed("/private"))
print(allowed("/unknown"))`,"True\nFalse\nFalse"]],
q:["Before scraping a website, what should you check first?",["Its colour scheme","robots.txt and the site's terms","How fast you can request","Other scrapers"],1]},
78:{s:"Never store plain passwords. Hash them with hashlib (in real apps use a slow, salted password hash like bcrypt or hashlib.pbkdf2_hmac), and verify by comparing hashes — the original password is never recovered.",u:"Password کبھی سادہ متن میں نہ رکھیں؛ hash محفوظ کریں اور تصدیق hash ملا کر کریں۔",v:0,
ex:`import hashlib

password = "python123"
digest = hashlib.sha256(password.encode()).hexdigest()
print(len(digest))
print(digest[:16])
# Verify a login attempt by hashing it the same way
attempt = hashlib.sha256("python123".encode()).hexdigest()
print(attempt == digest)`,
p:["Hashing is one-way; encryption is reversible — passwords need hashing","encode() turns text into bytes before hashing","Real apps: unique salt + slow hash (pbkdf2_hmac / bcrypt)"],
e:[["Easy","Hash length","import hashlib. Print the length of the sha256 hexdigest of \"py-aura\": 64","import hashlib\n# hash and print length\n","hashlib.sha256(text.encode()).hexdigest()",`import hashlib

digest = hashlib.sha256("py-aura".encode()).hexdigest()
print(len(digest))`,"64"],
["Medium","Verify password","stored = sha256 hexdigest of \"python123\". Define check(attempt) returning True only if its hash equals stored. Print check(\"python123\") and check(\"wrong\").","import hashlib\nstored = hashlib.sha256(\"python123\".encode()).hexdigest()\n# define check(attempt)\n","Hash the attempt and compare with stored.",`import hashlib

stored = hashlib.sha256("python123".encode()).hexdigest()

def check(attempt):
    return hashlib.sha256(attempt.encode()).hexdigest() == stored

print(check("python123"))
print(check("wrong"))`,"True\nFalse"],
["Hard","Salted hash","Use hashlib.pbkdf2_hmac(\"sha256\", password, salt, 1000) with password b\"python123\" and salt b\"pyaura-salt\". Print the hex length, then print True if recomputing with the same salt matches.","import hashlib\n# pbkdf2_hmac with fixed salt for this exercise\n","dk = hashlib.pbkdf2_hmac(\"sha256\", b\"python123\", b\"pyaura-salt\", 1000)",`import hashlib

def hash_password(password, salt):
    return hashlib.pbkdf2_hmac("sha256", password.encode(), salt, 1000)

stored = hash_password("python123", b"pyaura-salt")
print(len(stored.hex()))
print(hash_password("python123", b"pyaura-salt") == stored)`,"64\nTrue"]],
q:["How should an app store user passwords?",["Plain text","Reversed text","Salted slow hash","Base64 encoding"],2]},
79:{s:"Caching remembers results so repeated work is instant. functools.lru_cache does this for functions, and measuring with timeit or call counters shows whether an optimisation actually helped.",u:"Caching پچھلا نتیجہ یاد رکھتا ہے تاکہ دہرایا کام فوراً ہو؛ lru_cache یہ خودکار کرتا ہے۔",v:0,
ex:`from functools import lru_cache

@lru_cache(maxsize=None)
def fib(n):
    if n < 2:
        return n
    return fib(n - 1) + fib(n - 2)

print(fib(20))
print(fib.cache_info().hits > 0)`,
p:["@lru_cache stores results by argument values","cache_info() shows hits and misses","Cache only pure functions — same input, same output"],
e:[["Easy","Cached square","Use @lru_cache on square(n) returning n*n. Print square(9), square(9) again, then cache hits: 81, 81, 1 on separate lines.","from functools import lru_cache\n# define cached square\n","Second call is a cache hit.",`from functools import lru_cache

@lru_cache(maxsize=None)
def square(n):
    return n * n

print(square(9))
print(square(9))
print(square.cache_info().hits)`,"81\n81\n1"],
["Medium","Count real calls","calls = 0. Define cached double(n) that increments calls each time it really runs. Call double(5) three times and double(6) once. Print results list [10, 10, 10, 12] then calls: 2","from functools import lru_cache\ncalls = 0\n# define cached double with global calls\n","Only first call per argument runs the body.",`from functools import lru_cache

calls = 0

@lru_cache(maxsize=None)
def double(n):
    global calls
    calls += 1
    return n * 2

print([double(5), double(5), double(5), double(6)])
print(calls)`,"[10, 10, 10, 12]\n2"],
["Hard","Fast Fibonacci","Use @lru_cache on fib(n). Print fib(30), then print True if cache hits are greater than 0.","from functools import lru_cache\n# define cached fib\n","fib(30) is 832040 with caching.",`from functools import lru_cache

@lru_cache(maxsize=None)
def fib(n):
    if n < 2:
        return n
    return fib(n - 1) + fib(n - 2)

print(fib(30))
print(fib.cache_info().hits > 0)`,"832040\nTrue"]],
q:["When is caching a function a bad idea?",["It is pure and repeated","Its result changes with time or outside state","It is slow","Arguments repeat"],1]},
80:{s:"Assessment day for Data, Web & APIs: combine CSV, JSON validation, simulated API data and SQLite into one small, correct data pipeline.",u:"آج CSV، JSON جانچ، API ڈیٹا اور SQLite کو ملا کر ایک مکمل ڈیٹا نظام بنائیں۔",v:0,
ex:`import csv, io, json

text = "name,marks\\nAli,85\\nSara,92\\n"
rows = list(csv.DictReader(io.StringIO(text)))
report = {"students": len(rows),
          "top": max(rows, key=lambda r: int(r["marks"]))["name"]}
print(json.dumps(report))`,
p:["Validate data before storing or reporting it","Placeholders in SQL, DictReader for CSV, .get() for JSON","Small correct steps beat one giant script"],
e:[["Easy","CSV from text","Use io.StringIO with text \"name,marks\\nAli,85\\nSara,92\\n\". Read with DictReader and print total marks: 177","import csv, io\ntext = \"name,marks\\nAli,85\\nSara,92\\n\"\n# read and sum\n","csv.DictReader(io.StringIO(text))",`import csv, io

text = "name,marks\\nAli,85\\nSara,92\\n"
rows = list(csv.DictReader(io.StringIO(text)))
print(sum(int(row["marks"]) for row in rows))`,"177"],
["Medium","Valid API records","records = Ali 85, Bilal \"eighty\", Sara 92, Maryam 150 (name/marks). Print count of valid records (int marks 0-100), then valid names joined by \", \".","records = [{\"name\": \"Ali\", \"marks\": 85}, {\"name\": \"Bilal\", \"marks\": \"eighty\"}, {\"name\": \"Sara\", \"marks\": 92}, {\"name\": \"Maryam\", \"marks\": 150}]\n# validate and report\n","Filter first, then count and join names.",`records = [{"name": "Ali", "marks": 85}, {"name": "Bilal", "marks": "eighty"},
           {"name": "Sara", "marks": 92}, {"name": "Maryam", "marks": 150}]
valid = [r for r in records
         if isinstance(r["marks"], int) and 0 <= r["marks"] <= 100]
print(len(valid))
print(", ".join(r["name"] for r in valid))`,"2\nAli, Sara"],
["Hard","Database report as JSON","Insert Ali 85, Sara 92, Bilal 67 into an in-memory students table. Query the top student and count, then print json.dumps({\"top\": name, \"students\": count}) with keys in that order.","import sqlite3, json\nconn = sqlite3.connect(\":memory:\")\n# create, insert, query, dump json\n","ORDER BY marks DESC LIMIT 1 for top; COUNT(*) for total.",`import sqlite3, json

conn = sqlite3.connect(":memory:")
conn.execute("CREATE TABLE students (name TEXT, marks INTEGER)")
conn.executemany("INSERT INTO students VALUES (?, ?)",
                 [("Ali", 85), ("Sara", 92), ("Bilal", 67)])
top = conn.execute(
    "SELECT name FROM students ORDER BY marks DESC LIMIT 1").fetchone()[0]
count = conn.execute("SELECT COUNT(*) FROM students").fetchone()[0]
print(json.dumps({"top": top, "students": count}))
conn.close()`,"{\"top\": \"Sara\", \"students\": 3}"]],
q:["Which combination is safest for a data pipeline?",["Trust input, f-string SQL","Validate input, placeholder SQL, check status codes","Skip errors silently","Store passwords in CSV"],1]},
81:{s:"File automation uses pathlib, os and shutil to rename, sort, copy and report on many files at once, turning repetitive office work into one reliable script.",u:"فائل آٹومیشن میں pathlib اور shutil سے بہت سی فائلوں کو ایک ساتھ ترتیب، نام تبدیل اور رپورٹ کیا جاتا ہے، تاکہ دہرایا جانے والا کام ایک اسکرپٹ سے ہو جائے۔",v:0,
ex:`from pathlib import Path

files = ["notes.txt", "photo.png", "report.pdf", "todo.txt"]
for name in files:
    print(name, Path(name).suffix)`,
p:["Path(name).suffix gives the extension such as .txt","Always preview a rename plan before changing real files","Sort names so reports are predictable"],
e:[["Easy","Count text files","files = [\"a.txt\", \"b.png\", \"c.txt\", \"d.pdf\"]. Print how many end with .txt: 2","files = [\"a.txt\", \"b.png\", \"c.txt\", \"d.pdf\"]\n# count here\n","Use a comprehension with endswith(\".txt\").",`files = ["a.txt", "b.png", "c.txt", "d.pdf"]
print(len([f for f in files if f.endswith(".txt")]))`,"2"],
["Medium","Rename plan","files = [\"IMG_1.png\", \"IMG_2.png\"]. Print a rename plan replacing IMG_ with lesson_: lesson_1.png and lesson_2.png, each on its own line.","files = [\"IMG_1.png\", \"IMG_2.png\"]\n# print plan\n","Loop and use .replace(\"IMG_\", \"lesson_\").",`files = ["IMG_1.png", "IMG_2.png"]
for name in files:
    print(name.replace("IMG_", "lesson_"))`,"lesson_1.png\nlesson_2.png"],
["Hard","Folder report","Create folder py_aura_notes, write b.txt and a.txt inside it, then print the sorted file names joined by ', ': a.txt, b.txt","from pathlib import Path\n# create, write, list\n","mkdir(exist_ok=True), write_text(), glob(\"*.txt\"), sorted().",`from pathlib import Path

folder = Path("py_aura_notes")
folder.mkdir(exist_ok=True)
(folder / "b.txt").write_text("B")
(folder / "a.txt").write_text("A")
names = sorted(p.name for p in folder.glob("*.txt"))
print(", ".join(names))`,"a.txt, b.txt"]],
q:["Which Path attribute gives a file extension like .txt?",[".name",".suffix",".stem",".parent"],1]},
82:{s:"Command-line tools accept arguments such as --name Ali. argparse reads and validates them; here we simulate the argument list so the lesson runs in the browser.",u:"کمانڈ لائن ٹولز --name جیسی ہدایات لیتے ہیں۔ argparse انہیں پڑھتا اور جانچتا ہے؛ یہاں براؤزر کے لیے آرگیومنٹس کی فہرست فرض کی گئی ہے۔",v:0,
ex:`import argparse

parser = argparse.ArgumentParser(description="Greet a student")
parser.add_argument("--name", default="Student")
parser.add_argument("--days", type=int, default=30)
args = parser.parse_args(["--name", "Ali", "--days", "90"])
print(f"{args.name}: {args.days} days")`,
p:["add_argument defines each option","type=int converts text to a number automatically","default= is used when the user omits an option"],
e:[["Easy","Read one option","Use argparse with --course default \"Python\". Parse [\"--course\", \"SEO\"] and print: Course: SEO","import argparse\n# build parser\n","add_argument(\"--course\", default=\"Python\") then parse_args([...]).",`import argparse

parser = argparse.ArgumentParser()
parser.add_argument("--course", default="Python")
args = parser.parse_args(["--course", "SEO"])
print(f"Course: {args.course}")`,"Course: SEO"],
["Medium","Typed option","Use argparse with --marks type=int default 0. Parse [\"--marks\", \"85\"] and print marks + 5: 90","import argparse\n# build parser\n","type=int makes addition possible.",`import argparse

parser = argparse.ArgumentParser()
parser.add_argument("--marks", type=int, default=0)
args = parser.parse_args(["--marks", "85"])
print(args.marks + 5)`,"90"],
["Hard","Simulated command","args = [\"add\", \"Ali\", \"85\"]. If args[0] is \"add\", print: Added Ali with 85 marks. Otherwise print Unknown command.","args = [\"add\", \"Ali\", \"85\"]\n# check command\n","Compare args[0], then use args[1] and args[2].",`args = ["add", "Ali", "85"]
if args[0] == "add":
    print(f"Added {args[1]} with {args[2]} marks")
else:
    print("Unknown command")`,"Added Ali with 85 marks"]],
q:["In argparse, what does type=int do?",["Deletes the option","Converts the typed text to an integer","Makes it required","Prints help"],1]},
83:{s:"Logging records what a program did, with levels such as INFO, WARNING and ERROR. It is better than scattered print() calls because levels can be filtered.",u:"لاگنگ پروگرام کے کام کا ریکارڈ رکھتی ہے اور INFO، WARNING، ERROR جیسے درجے بتاتی ہے۔ یہ بکھرے ہوئے print() سے بہتر ہے۔",v:0,
ex:`import logging, sys

logger = logging.getLogger("pyaura")
logger.handlers.clear()
handler = logging.StreamHandler(sys.stdout)
handler.setFormatter(logging.Formatter("%(levelname)s: %(message)s"))
logger.addHandler(handler)
logger.setLevel(logging.INFO)
logger.propagate = False
logger.info("Course started")
logger.warning("Lesson not finished")`,
p:["Use INFO for normal progress and ERROR for failures","A fixed formatter keeps logs readable","Never log passwords or API keys"],
e:[["Easy","First log","Create a logger named app with format \"%(levelname)s: %(message)s\" to stdout and log INFO: Started","import logging, sys\n# set up logger\n","Copy the example setup, then logger.info(\"Started\").",`import logging, sys

logger = logging.getLogger("app")
logger.handlers.clear()
handler = logging.StreamHandler(sys.stdout)
handler.setFormatter(logging.Formatter("%(levelname)s: %(message)s"))
logger.addHandler(handler)
logger.setLevel(logging.INFO)
logger.propagate = False
logger.info("Started")`,"INFO: Started"],
["Medium","Warning log","Set up the same logger and log a WARNING: Low storage. Expected: WARNING: Low storage","import logging, sys\n# set up logger\n","logger.warning(...) prints the WARNING level.",`import logging, sys

logger = logging.getLogger("app")
logger.handlers.clear()
handler = logging.StreamHandler(sys.stdout)
handler.setFormatter(logging.Formatter("%(levelname)s: %(message)s"))
logger.addHandler(handler)
logger.setLevel(logging.INFO)
logger.propagate = False
logger.warning("Low storage")`,"WARNING: Low storage"],
["Hard","Log a result","marks = 85. Set up the logger, then if marks >= 50 log INFO: Result saved, else log ERROR: Result failed.","import logging, sys\nmarks = 85\n# set up logger and decide\n","Use if/else with logger.info and logger.error.",`import logging, sys

marks = 85
logger = logging.getLogger("app")
logger.handlers.clear()
handler = logging.StreamHandler(sys.stdout)
handler.setFormatter(logging.Formatter("%(levelname)s: %(message)s"))
logger.addHandler(handler)
logger.setLevel(logging.INFO)
logger.propagate = False
if marks >= 50:
    logger.info("Result saved")
else:
    logger.error("Result failed")`,"INFO: Result saved"]],
q:["Which log level fits a serious failure?",["INFO","DEBUG","ERROR","PRINT"],2]},
84:{s:"Configuration and environment variables keep settings and secrets outside code. os.environ.get() reads a value with a safe default; real keys must never be written in code.",u:"ترتیبات اور خفیہ معلومات کوڈ سے باہر رکھنی چاہئیں۔ os.environ.get() محفوظ متبادل قدر کے ساتھ ترتیب پڑھتا ہے؛ اصل چابی کبھی کوڈ میں نہ لکھیں۔",v:0,
ex:`import os

app_name = os.environ.get("APP_NAME", "Py-Aura")
debug = os.environ.get("DEBUG", "false").lower() == "true"
print(app_name)
print("Debug:", debug)`,
p:["os.environ.get(\"KEY\", default) avoids crashes","Convert text settings: int(...) for numbers, == \"true\" for booleans","Secrets belong in environment variables, never in GitHub code"],
e:[["Easy","Default setting","Print os.environ.get(\"COURSE\", \"Python\") without setting it first: Python","import os\n# print setting\n","The second argument is the default.",`import os

print(os.environ.get("COURSE", "Python"))`,"Python"],
["Medium","Number setting","Set os.environ[\"MAX_DAYS\"] = \"90\", read it with a default of \"30\", convert to int, print it + 10: 100","import os\n# set, read, convert\n","int(os.environ.get(\"MAX_DAYS\", \"30\"))",`import os

os.environ["MAX_DAYS"] = "90"
max_days = int(os.environ.get("MAX_DAYS", "30"))
print(max_days + 10)`,"100"],
["Hard","Safe config report","Set APP_ENV to production. Read APP_ENV (default development) and API_KEY (default empty). Print two lines: Environment: production / API key set: False. Never print the key itself.","import os\n# set and report safely\n","Report only whether a key exists: bool(api_key).",`import os

os.environ["APP_ENV"] = "production"
env = os.environ.get("APP_ENV", "development")
api_key = os.environ.get("API_KEY", "")
print(f"Environment: {env}")
print(f"API key set: {bool(api_key)}")`,"Environment: production\nAPI key set: False"]],
q:["Where should a real API key be stored?",["In the Python file","In a public GitHub README","In an environment variable","In a print() statement"],2]},
85:{s:"AI APIs receive a prompt and return a structured response. Good prompt engineering is clear about role, task and output format. Here the response is simulated — no network and no real key.",u:"AI API کو واضح ہدایت یعنی prompt بھیجا جاتا ہے اور منظم جواب ملتا ہے۔ یہاں جواب فرضی ہے، کوئی نیٹ ورک یا اصل چابی استعمال نہیں ہوتی۔",v:0,
ex:`def build_prompt(topic, level):
    return f"Explain {topic} for a {level} student in 3 lines."

response = {"choices": [{"message": {"content": "Loops repeat actions."}}]}
print(build_prompt("loops", "beginner"))
print(response["choices"][0]["message"]["content"])`,
p:["A good prompt states role, task, audience and format","API responses are usually dictionaries and lists","Validate the response before trusting it"],
e:[["Easy","Build a prompt","Define build_prompt(topic) returning: Explain {topic} with one example. Print build_prompt(\"lists\").","# define build_prompt(topic)\n","Return an f-string, then print the call.",`def build_prompt(topic):
    return f"Explain {topic} with one example."

print(build_prompt("lists"))`,"Explain lists with one example."],
["Medium","Read a response","response = {\"choices\": [{\"message\": {\"content\": \"Functions reuse code.\"}}]}. Print the content text.","response = {\"choices\": [{\"message\": {\"content\": \"Functions reuse code.\"}}]}\n# print content\n","response[\"choices\"][0][\"message\"][\"content\"]",`response = {"choices": [{"message": {"content": "Functions reuse code."}}]}
print(response["choices"][0]["message"]["content"])`,"Functions reuse code."],
["Hard","Safe AI answer","Define safe_answer(response) returning the content, or \"No answer\" if choices is empty. Print safe_answer({\"choices\": []}) and safe_answer with content \"Keep practising.\"","# define safe_answer(response)\n","Check response.get(\"choices\") before indexing.",`def safe_answer(response):
    choices = response.get("choices", [])
    if not choices:
        return "No answer"
    return choices[0]["message"]["content"]

print(safe_answer({"choices": []}))
print(safe_answer({"choices": [{"message": {"content": "Keep practising."}}]}))`,"No answer\nKeep practising."]],
q:["What makes a prompt stronger?",["Being vague","Stating task, audience and output format","Using capital letters only","Repeating the same word"],1]},
86:{s:"An AI-assisted app combines normal program logic with an AI feature: the app validates input, builds a prompt, checks the answer and saves history. We simulate the AI part safely.",u:"AI والی ایپ میں عام پروگرام منطق کے ساتھ AI سہولت شامل ہوتی ہے: ان پٹ کی جانچ، prompt، جواب کی تصدیق اور تاریخ محفوظ کرنا۔ یہاں AI حصہ فرضی ہے۔",v:0,
ex:`def fake_ai(question):
    if "loop" in question.lower():
        return "Use a for loop to repeat actions."
    return "Ask about a Python topic."

history = []
answer = fake_ai("How do I use a loop?")
history.append(answer)
print(answer)
print("Saved:", len(history))`,
p:["Keep AI behind a function so it can be replaced later","Save conversation history as structured data","Handle empty or unclear questions politely"],
e:[["Easy","Study helper","Define fake_ai(question): if \"list\" is in the lower-cased question return \"A list stores ordered items.\", else return \"Try another topic.\". Print fake_ai(\"What is a list?\").","# define fake_ai(question)\n","Check \"list\" in question.lower().",`def fake_ai(question):
    if "list" in question.lower():
        return "A list stores ordered items."
    return "Try another topic."

print(fake_ai("What is a list?"))`,"A list stores ordered items."],
["Medium","Save history","history = []. Append two answers \"Loops repeat.\" and \"Lists store items.\" as dicts with question/answer keys, then print len(history): 2","history = []\n# append two records\n","Append {\"question\": ..., \"answer\": ...} twice.",`history = []
history.append({"question": "Loops?", "answer": "Loops repeat."})
history.append({"question": "Lists?", "answer": "Lists store items."})
print(len(history))`,"2"],
["Hard","Quiz generator","Define make_quiz(topic) returning a dict with topic and question \"What is a {topic}?\" and answer \"A Python concept.\". Print make_quiz(\"function\")[\"question\"].","# define make_quiz(topic)\n","Return a dictionary, then read its question key.",`def make_quiz(topic):
    return {"topic": topic, "question": f"What is a {topic}?", "answer": "A Python concept."}

print(make_quiz("function")["question"])`,"What is a function?"]],
q:["Why put the AI call inside its own function?",["To hide errors","So it can be tested and replaced easily","To make code longer","To avoid functions"],1]},
87:{s:"Git tracks code history and GitHub shares it. The daily workflow is: check status, add files, commit with a clear message, then push. Small commits tell a clear story.",u:"Git کوڈ کی تاریخ محفوظ کرتا ہے اور GitHub اسے بانٹتا ہے۔ روزانہ کا طریقہ: status دیکھیں، فائلیں add کریں، واضح پیغام کے ساتھ commit کریں، پھر push کریں۔",v:0,
ex:`steps = ["git status", "git add .", "git commit -m \\"Add lesson\\"", "git push"]
for i, step in enumerate(steps, 1):
    print(f"{i}. {step}")`,
p:["Commit small, working changes with clear messages","Never commit passwords, keys or private data","A branch lets you build a feature safely"],
e:[["Easy","Workflow steps","steps = [\"status\", \"add\", \"commit\", \"push\"]. Print them numbered: 1. status ... 4. push","steps = [\"status\", \"add\", \"commit\", \"push\"]\n# numbered print\n","enumerate(steps, 1) with an f-string.",`steps = ["status", "add", "commit", "push"]
for i, step in enumerate(steps, 1):
    print(f"{i}. {step}")`,"1. status\n2. add\n3. commit\n4. push"],
["Medium","Commit list","commits = [\"Add Day 81\", \"Fix quiz\", \"Add graphs\"]. Print the count, then the latest commit: 3 / Latest: Add graphs","commits = [\"Add Day 81\", \"Fix quiz\", \"Add graphs\"]\n# count and latest\n","len(commits) and commits[-1].",`commits = ["Add Day 81", "Fix quiz", "Add graphs"]
print(len(commits))
print(f"Latest: {commits[-1]}")`,"3\nLatest: Add graphs"],
["Hard","Release notes","commits = [\"Add polls\", \"Fix login\", \"Add graphs\"]. Print \"Release notes:\" then each commit as \"- {commit}\".","commits = [\"Add polls\", \"Fix login\", \"Add graphs\"]\n# print release notes\n","Print the heading, then loop with f\"- {commit}\".",`commits = ["Add polls", "Fix login", "Add graphs"]
print("Release notes:")
for commit in commits:
    print(f"- {commit}")`,"Release notes:\n- Add polls\n- Fix login\n- Add graphs"]],
q:["What should a commit message do?",["Be empty","Clearly describe the change","Contain your password","Be one random word"],1]},
88:{s:"Deployment shares your app with the world: test it, check required files, set environment variables, publish, then verify the live link. A checklist prevents missed steps.",u:"Deployment ایپ کو دنیا کے لیے شائع کرنا ہے: جانچ، ضروری فائلیں، ترتیبات، اشاعت اور پھر live لنک کی تصدیق۔ چیک لسٹ غلطی سے بچاتی ہے۔",v:0,
ex:`checks = {"tests": True, "readme": True, "live_link": True}
for name, ok in checks.items():
    print(name, "OK" if ok else "MISSING")
print("READY" if all(checks.values()) else "NOT READY")`,
p:["Test before deploying, verify after deploying","Keep secrets in environment variables on the host","A README and live link make sharing professional"],
e:[["Easy","Deploy checklist","items = [\"Test\", \"README\", \"Publish\", \"Verify\"]. Print each as \"[ ] Test\" etc., one per line.","items = [\"Test\", \"README\", \"Publish\", \"Verify\"]\n# print checklist\n","Loop with f\"[ ] {item}\".",`items = ["Test", "README", "Publish", "Verify"]
for item in items:
    print(f"[ ] {item}")`,"[ ] Test\n[ ] README\n[ ] Publish\n[ ] Verify"],
["Medium","Ready check","checks = {\"tests\": True, \"readme\": True, \"secrets_safe\": True}. Print READY if all values are True, else NOT READY.","checks = {\"tests\": True, \"readme\": True, \"secrets_safe\": True}\n# decide\n","all(checks.values())",`checks = {"tests": True, "readme": True, "secrets_safe": True}
print("READY" if all(checks.values()) else "NOT READY")`,"READY"],
["Hard","Missing items","checks = {\"tests\": True, \"readme\": False, \"live_link\": False}. Print missing names joined by ', ': readme, live_link","checks = {\"tests\": True, \"readme\": False, \"live_link\": False}\n# find missing\n","Comprehension: [name for name, ok in checks.items() if not ok]",`checks = {"tests": True, "readme": False, "live_link": False}
missing = [name for name, ok in checks.items() if not ok]
print(", ".join(missing))`,"readme, live_link"]],
q:["After deploying, what must you always do?",["Delete the code","Verify the live app works","Share your password","Skip testing"],1]},
89:{s:"A polished portfolio project has a clear README, a live link, screenshots, honest features and a short report of what you built and learned. Presentation earns trust.",u:"اچھی پورٹ فولیو پروجیکٹ میں واضح README، live لنک، تصاویر، سچی خصوصیات اور سیکھنے کی رپورٹ ہوتی ہے۔ اچھی پیشکش اعتماد پیدا کرتی ہے۔",v:0,
ex:`project = {"name": "Py-Aura", "days": 90, "problems": 1080}
print(f"# {project['name']}")
print(f"{project['days']} days • {project['problems']} problems")`,
p:["Lead with what the project does and who it helps","Show real numbers you can prove","Link the live app and the code"],
e:[["Easy","README title","name = \"Py-Aura\". Print two lines: # Py-Aura / A Python course for students.","name = \"Py-Aura\"\n# print README head\n","Two print() calls with an f-string.",`name = "Py-Aura"
print(f"# {name}")
print("A Python course for students.")`,"# Py-Aura\nA Python course for students."],
["Medium","Feature list","features = [\"Videos\", \"Polls\", \"Projects\"]. Print each as \"- Videos\" etc.","features = [\"Videos\", \"Polls\", \"Projects\"]\n# print features\n","Loop with f\"- {feature}\".",`features = ["Videos", "Polls", "Projects"]
for feature in features:
    print(f"- {feature}")`,"- Videos\n- Polls\n- Projects"],
["Hard","Portfolio report","projects = [{\"name\": \"Py-Aura\", \"stars\": 12}, {\"name\": \"QuizForge\", \"stars\": 5}, {\"name\": \"Hisab\", \"stars\": 8}]. Print the top project name and total stars: Top: Py-Aura / Total stars: 25","projects = [{\"name\": \"Py-Aura\", \"stars\": 12}, {\"name\": \"QuizForge\", \"stars\": 5}, {\"name\": \"Hisab\", \"stars\": 8}]\n# report\n","max with key=lambda p: p[\"stars\"], sum of stars.",`projects = [{"name": "Py-Aura", "stars": 12}, {"name": "QuizForge", "stars": 5}, {"name": "Hisab", "stars": 8}]
top = max(projects, key=lambda p: p["stars"])
print(f"Top: {top['name']}")
print(f"Total stars: {sum(p['stars'] for p in projects)}")`,"Top: Py-Aura\nTotal stars: 25"]],
q:["What should a portfolio README show first?",["Your password","What the project does and the live link","Random code","Only emojis"],1]},
90:{s:"The final advanced capstone combines automation, configuration, logging, AI simulation, Git workflow, deployment checks and portfolio reporting into one complete, honest application.",u:"آخری بڑا پروجیکٹ آٹومیشن، ترتیبات، لاگنگ، AI فرضی جواب، Git، deployment جانچ اور پورٹ فولیو رپورٹ کو ایک مکمل ایپ میں جوڑتا ہے۔",v:0,
ex:`report = {"days": 90, "problems": 1080, "projects": 18}
print("Py-Aura Advanced complete")
for key, value in report.items():
    print(f"{key}: {value}")`,
p:["Combine small tested functions into one app","Log progress and handle errors honestly","Finish with a report you can show in your portfolio"],
e:[["Easy","Final summary","days = 90, problems = 1080. Print: Completed 90 days and 1080 problems.","days = 90\nproblems = 1080\n# print summary\n","One f-string print.",`days = 90
problems = 1080
print(f"Completed {days} days and {problems} problems.")`,"Completed 90 days and 1080 problems."],
["Medium","Capstone pipeline","tasks = [\"automate\", \"log\", \"deploy\", \"report\"]. Print each as \"Done: automate\" etc., then print Total: 4.","tasks = [\"automate\", \"log\", \"deploy\", \"report\"]\n# run pipeline\n","Loop, then print len(tasks).",`tasks = ["automate", "log", "deploy", "report"]
for task in tasks:
    print(f"Done: {task}")
print(f"Total: {len(tasks)}")`,"Done: automate\nDone: log\nDone: deploy\nDone: report\nTotal: 4"],
["Hard","Advanced capstone app","Define grade(score) returning Distinction (90+), Pass (50+) or Retry. scores = [95, 72, 40]. Print each grade on its own line, then the average rounded to 1 decimal: Average: 69.0","# define grade(score)\nscores = [95, 72, 40]\n","if/elif in grade, loop scores, round average.",`def grade(score):
    if score >= 90:
        return "Distinction"
    elif score >= 50:
        return "Pass"
    return "Retry"

scores = [95, 72, 40]
for score in scores:
    print(grade(score))
print(f"Average: {round(sum(scores) / len(scores), 1)}")`,"Distinction\nPass\nRetry\nAverage: 69.0"]],
q:["What is the strongest final capstone?",["Copied code with no explanation","A complete working app with a clear report","The longest file","An app that only prints Hello"],1]}
});
