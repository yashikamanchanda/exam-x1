// All quiz data lives in this file.
// To add a new quiz, copy one object below and change its values.
// correctAnswer is the position of the right option (counting starts at 0).
// category must match one of the ids in the categories list.
// difficulty is "Easy", "Medium" or "Hard".

export const PASS_PERCENTAGE = 40;

// Points given for every correct answer (used on the dashboard and leaderboard)
export const POINTS_PER_CORRECT = 10;

export const DIFFICULTIES = ["Easy", "Medium", "Hard"];

export const categories = [
  { id: "cs", name: "Computer Science", icon: "CS", description: "Web basics, React, DBMS, computer fundamentals and data structures." },
  { id: "math", name: "Mathematics", icon: "π", description: "Algebra, geometry, calculus and trigonometry." },
  { id: "gk", name: "General Knowledge", icon: "GK", description: "India and everyday science." },
  { id: "programming", name: "Programming", icon: "{ }", description: "C, C++, Java and Python." },
];

export const quizzes = [
  // ---------------- Computer Science ----------------
  {
    id: "html",
    category: "cs",
    difficulty: "Easy",
    popular: true,
    icon: "</>",
    title: "HTML basics",
    description: "Tags, elements and how a web page is structured.",
    timeLimit: 120, // in seconds
    questions: [
      {
        id: 1,
        question: "What does HTML stand for?",
        options: [
          "Hyper Text Markup Language",
          "High Tech Modern Language",
          "Hyper Transfer Markup Language",
          "Home Tool Markup Language",
        ],
        correctAnswer: 0,
      },
      { id: 2, question: "Which tag is used to create a hyperlink?", options: ["<link>", "<a>", "<href>", "<url>"], correctAnswer: 1 },
      { id: 3, question: "Which tag is used for the largest heading?", options: ["<h6>", "<head>", "<h1>", "<heading>"], correctAnswer: 2 },
      { id: 4, question: "Which attribute gives alternate text for an image?", options: ["title", "src", "alt", "name"], correctAnswer: 2 },
      { id: 5, question: "Which tag creates a numbered (ordered) list?", options: ["<ul>", "<ol>", "<li>", "<list>"], correctAnswer: 1 },
    ],
  },
  {
    id: "css",
    category: "cs",
    difficulty: "Easy",
    icon: "{ }",
    title: "CSS fundamentals",
    description: "Selectors, colours and page layout.",
    timeLimit: 120,
    questions: [
      {
        id: 1,
        question: "What does CSS stand for?",
        options: ["Creative Style Sheets", "Cascading Style Sheets", "Computer Style Sheets", "Colorful Style Sheets"],
        correctAnswer: 1,
      },
      { id: 2, question: "Which property changes the text colour?", options: ["font-color", "text-color", "color", "background"], correctAnswer: 2 },
      { id: 3, question: 'How do you select an element with id "main"?', options: [".main", "#main", "main", "*main"], correctAnswer: 1 },
      { id: 4, question: "Which line turns an element into a flex container?", options: ["display: flex", "position: flex", "flex: true", "layout: flex"], correctAnswer: 0 },
      { id: 5, question: "Which CSS feature helps make a page responsive?", options: ["Media queries", "Comments", "Inline styles", "!important"], correctAnswer: 0 },
    ],
  },
  {
    id: "js",
    category: "cs",
    difficulty: "Medium",
    popular: true,
    icon: "JS",
    title: "JavaScript essentials",
    description: "Variables, functions and working with the page.",
    timeLimit: 150,
    questions: [
      { id: 1, question: "Which keyword declares a variable that cannot be reassigned?", options: ["var", "let", "const", "fixed"], correctAnswer: 2 },
      { id: 2, question: "What does typeof 42 return?", options: ['"integer"', '"number"', '"float"', '"digit"'], correctAnswer: 1 },
      {
        id: 3,
        question: "Which method selects an element by its id?",
        options: ["document.getElementById()", "document.querySelectorAll()", "document.getElementsByName()", "document.findId()"],
        correctAnswer: 0,
      },
      { id: 4, question: "Which operator checks strict equality?", options: ["=", "==", "===", "!="], correctAnswer: 2 },
      { id: 5, question: "Which method adds an item to the end of an array?", options: ["push()", "pop()", "shift()", "add()"], correctAnswer: 0 },
      { id: 6, question: "Which event fires when a button is clicked?", options: ["change", "submit", "click", "press"], correctAnswer: 2 },
    ],
  },
  // explanation is optional. Practice mode shows it after the student answers.
  {
    id: "react",
    category: "cs",
    difficulty: "Medium",
    icon: "Re",
    title: "React basics",
    description: "Components, props, state and JSX.",
    timeLimit: 150,
    questions: [
      {
        id: 1,
        question: "What is React?",
        options: ["A database", "A JavaScript library for building user interfaces", "A CSS framework", "A programming language"],
        correctAnswer: 1,
        explanation: "React is a JavaScript library made by Meta for building user interfaces out of components.",
      },
      {
        id: 2,
        question: "Which hook adds state to a function component?",
        options: ["useEffect", "useState", "useRef", "useMemo"],
        correctAnswer: 1,
        explanation: "useState gives back the current value and a function to change it.",
      },
      {
        id: 3,
        question: "What does JSX let you write?",
        options: ["HTML-like code inside JavaScript", "SQL queries", "CSS inside HTML", "Python in the browser"],
        correctAnswer: 0,
        explanation: "JSX looks like HTML but lives inside JavaScript. It is turned into normal JavaScript before it runs.",
      },
      {
        id: 4,
        question: "How does a parent component pass data to a child component?",
        options: ["Using state", "Using props", "Using localStorage", "Using CSS"],
        correctAnswer: 1,
        explanation: "Props are like function arguments: the parent writes them as attributes on the child.",
      },
      {
        id: 5,
        question: "Which prop helps React keep track of items in a list?",
        options: ["id", "name", "key", "index"],
        correctAnswer: 2,
        explanation: "Each item made with map() needs a unique key so React knows which item changed.",
      },
    ],
  },
  {
    id: "dbms",
    category: "cs",
    difficulty: "Medium",
    icon: "DB",
    title: "DBMS basics",
    description: "SQL, keys, tables and normal forms.",
    timeLimit: 180,
    questions: [
      {
        id: 1,
        question: "What does SQL stand for?",
        options: ["Structured Query Language", "Simple Question Language", "Sequential Query Logic", "Standard Quick Language"],
        correctAnswer: 0,
        explanation: "SQL means Structured Query Language. It is used to read and change data in a database.",
      },
      {
        id: 2,
        question: "Which SQL command reads data from a table?",
        options: ["GET", "SELECT", "FETCH", "SHOW"],
        correctAnswer: 1,
        explanation: "SELECT reads rows, for example SELECT name FROM students;",
      },
      {
        id: 3,
        question: "A primary key must be:",
        options: ["Unique and not null", "Always a number", "The same in every row", "Optional"],
        correctAnswer: 0,
        explanation: "A primary key identifies each row, so it must be unique and can never be empty (null).",
      },
      {
        id: 4,
        question: "Which normal form removes repeating groups from a table?",
        options: ["1NF", "2NF", "3NF", "BCNF"],
        correctAnswer: 0,
        explanation: "First normal form (1NF) says every cell holds one value, so there are no repeating groups.",
      },
      {
        id: 5,
        question: "What is a foreign key used for?",
        options: ["Linking two tables", "Encrypting a table", "Deleting a table", "Sorting rows"],
        correctAnswer: 0,
        explanation: "A foreign key in one table points to the primary key of another table, which links them.",
      },
      {
        id: 6,
        question: "Which command removes all rows but keeps the table?",
        options: ["DROP", "DELETE TABLE", "TRUNCATE", "REMOVE"],
        correctAnswer: 2,
        explanation: "TRUNCATE empties the table. DROP deletes the whole table, structure included.",
      },
    ],
  },
  {
    id: "computer-basics",
    category: "cs",
    difficulty: "Easy",
    icon: "PC",
    title: "Computer fundamentals",
    description: "Hardware, memory and number systems.",
    timeLimit: 120,
    questions: [
      {
        id: 1,
        question: "What does CPU stand for?",
        options: ["Central Processing Unit", "Central Program Unit", "Computer Personal Unit", "Central Peripheral Unit"],
        correctAnswer: 0,
      },
      { id: 2, question: "Which of these is an input device?", options: ["Monitor", "Printer", "Keyboard", "Speaker"], correctAnswer: 2 },
      { id: 3, question: "1 byte is equal to how many bits?", options: ["4", "8", "16", "32"], correctAnswer: 1 },
      { id: 4, question: "Which memory loses its data when the power is switched off?", options: ["ROM", "Hard disk", "RAM", "Pen drive"], correctAnswer: 2 },
      { id: 5, question: "What is the binary form of the decimal number 5?", options: ["101", "110", "111", "100"], correctAnswer: 0 },
    ],
  },
  {
    id: "data-structures",
    category: "cs",
    difficulty: "Hard",
    icon: "DS",
    title: "Data structures",
    description: "Stacks, queues, trees and searching.",
    timeLimit: 180,
    questions: [
      { id: 1, question: "Which data structure works on Last In, First Out (LIFO)?", options: ["Queue", "Stack", "Array", "Tree"], correctAnswer: 1 },
      { id: 2, question: "Which data structure works on First In, First Out (FIFO)?", options: ["Stack", "Queue", "Graph", "Heap"], correctAnswer: 1 },
      { id: 3, question: "What is the time complexity of binary search on a sorted array?", options: ["O(n)", "O(n log n)", "O(log n)", "O(1)"], correctAnswer: 2 },
      { id: 4, question: "In a binary tree, each node can have at most how many children?", options: ["1", "2", "3", "Any number"], correctAnswer: 1 },
      { id: 5, question: "Which traversal of a binary search tree gives the values in sorted order?", options: ["Preorder", "Postorder", "Inorder", "Level order"], correctAnswer: 2 },
    ],
  },

  // ---------------- Mathematics ----------------
  {
    id: "algebra",
    category: "math",
    difficulty: "Easy",
    popular: true,
    icon: "x²",
    title: "Arithmetic and algebra",
    description: "Percentages, equations and squares.",
    timeLimit: 150,
    questions: [
      { id: 1, question: "What is 15% of 200?", options: ["15", "30", "20", "35"], correctAnswer: 1 },
      { id: 2, question: "Solve for x: 2x + 6 = 14", options: ["3", "4", "5", "10"], correctAnswer: 1 },
      { id: 3, question: "What is the value of 3² + 4²?", options: ["25", "49", "14", "7"], correctAnswer: 0 },
      { id: 4, question: "What is the LCM of 4 and 6?", options: ["12", "24", "2", "10"], correctAnswer: 0 },
      { id: 5, question: "If a = 5 and b = 3, what is a² − b²?", options: ["4", "16", "8", "34"], correctAnswer: 1 },
    ],
  },
  {
    id: "geometry",
    category: "math",
    difficulty: "Medium",
    icon: "△",
    title: "Geometry and mensuration",
    description: "Angles, areas and volumes.",
    timeLimit: 150,
    questions: [
      { id: 1, question: "What is the sum of the interior angles of a triangle?", options: ["90°", "180°", "270°", "360°"], correctAnswer: 1 },
      { id: 2, question: "What is the area of a circle with radius r?", options: ["2πr", "πr²", "πd", "2πr²"], correctAnswer: 1 },
      { id: 3, question: "How many sides does a hexagon have?", options: ["5", "6", "7", "8"], correctAnswer: 1 },
      {
        id: 4,
        question: "A right triangle has shorter sides 6 cm and 8 cm. How long is the hypotenuse?",
        options: ["10 cm", "12 cm", "14 cm", "9 cm"],
        correctAnswer: 0,
      },
      { id: 5, question: "What is the volume of a cube with side 3 cm?", options: ["9 cm³", "18 cm³", "27 cm³", "12 cm³"], correctAnswer: 2 },
    ],
  },
  {
    id: "calculus",
    category: "math",
    difficulty: "Hard",
    icon: "∫",
    title: "Calculus and trigonometry",
    description: "Derivatives, integrals and trig values.",
    timeLimit: 180,
    questions: [
      { id: 1, question: "What is the derivative of x²?", options: ["x", "2x", "x³/3", "2"], correctAnswer: 1 },
      { id: 2, question: "What is the value of sin 90°?", options: ["0", "1", "1/2", "√3/2"], correctAnswer: 1 },
      { id: 3, question: "What is the integral of 1/x dx?", options: ["x²/2 + C", "ln|x| + C", "−1/x² + C", "eˣ + C"], correctAnswer: 1 },
      { id: 4, question: "What is the derivative of sin x?", options: ["cos x", "−cos x", "−sin x", "tan x"], correctAnswer: 0 },
      { id: 5, question: "What is the value of tan 45°?", options: ["0", "1", "√3", "Not defined"], correctAnswer: 1 },
    ],
  },

  // ---------------- General Knowledge ----------------
  {
    id: "india-gk",
    category: "gk",
    difficulty: "Easy",
    icon: "IN",
    title: "India general knowledge",
    description: "Capital, national symbols and history.",
    timeLimit: 120,
    questions: [
      { id: 1, question: "What is the capital of India?", options: ["Mumbai", "New Delhi", "Kolkata", "Chennai"], correctAnswer: 1 },
      {
        id: 2,
        question: "Who is known as the Father of the Nation in India?",
        options: ["Jawaharlal Nehru", "Mahatma Gandhi", "Subhas Chandra Bose", "B. R. Ambedkar"],
        correctAnswer: 1,
      },
      { id: 3, question: "What is the national animal of India?", options: ["Lion", "Elephant", "Bengal tiger", "Peacock"], correctAnswer: 2 },
      { id: 4, question: "In which year did India become independent?", options: ["1945", "1947", "1950", "1952"], correctAnswer: 1 },
      {
        id: 5,
        question: "Who is called the chief architect of the Indian Constitution?",
        options: ["B. R. Ambedkar", "Sardar Patel", "Rajendra Prasad", "Mahatma Gandhi"],
        correctAnswer: 0,
      },
    ],
  },
  {
    id: "science-gk",
    category: "gk",
    difficulty: "Medium",
    icon: "Sci",
    title: "Science general knowledge",
    description: "Planets, chemistry, physics and the human body.",
    timeLimit: 150,
    questions: [
      { id: 1, question: "Which planet is known as the Red Planet?", options: ["Venus", "Mars", "Jupiter", "Saturn"], correctAnswer: 1 },
      { id: 2, question: "What is the chemical formula of water?", options: ["H₂O", "CO₂", "O₂", "NaCl"], correctAnswer: 0 },
      {
        id: 3,
        question: "Which gas do plants take in from the air for photosynthesis?",
        options: ["Oxygen", "Nitrogen", "Carbon dioxide", "Hydrogen"],
        correctAnswer: 2,
      },
      { id: 4, question: "What is the SI unit of force?", options: ["Joule", "Watt", "Newton", "Pascal"], correctAnswer: 2 },
      { id: 5, question: "Which organ pumps blood through the human body?", options: ["Lungs", "Heart", "Liver", "Kidney"], correctAnswer: 1 },
    ],
  },

  // ---------------- Programming ----------------
  {
    id: "c",
    category: "programming",
    difficulty: "Easy",
    icon: "C",
    title: "C programming",
    description: "printf, data types and the main function.",
    timeLimit: 120,
    questions: [
      { id: 1, question: "Which function is used to print output in C?", options: ["print()", "printf()", "cout", "echo"], correctAnswer: 1 },
      { id: 2, question: "Which header file is needed to use printf()?", options: ["<stdlib.h>", "<stdio.h>", "<string.h>", "<math.h>"], correctAnswer: 1 },
      { id: 3, question: "Which symbol ends a statement in C?", options: [".", ";", ":", ","], correctAnswer: 1 },
      { id: 4, question: "Which format specifier prints an integer?", options: ["%f", "%c", "%d", "%s"], correctAnswer: 2 },
      { id: 5, question: "Every C program starts running from which function?", options: ["start()", "main()", "begin()", "run()"], correctAnswer: 1 },
    ],
  },
  {
    id: "cpp",
    category: "programming",
    difficulty: "Medium",
    icon: "C++",
    title: "C++ programming",
    description: "Input and output, classes and OOP.",
    timeLimit: 150,
    questions: [
      { id: 1, question: "Which object is used to print output in C++?", options: ["cin", "cout", "printf", "print"], correctAnswer: 1 },
      { id: 2, question: "Which operator is used with cout?", options: [">>", "<<", "::", "->"], correctAnswer: 1 },
      {
        id: 3,
        question: "What is a class in C++?",
        options: ["A loop", "A blueprint for creating objects", "A header file", "A type that only stores numbers"],
        correctAnswer: 1,
      },
      { id: 4, question: "Which keyword lets a derived class override a function at run time?", options: ["static", "virtual", "const", "inline"], correctAnswer: 1 },
      {
        id: 5,
        question: "Which OOP feature lets one class get the properties of another?",
        options: ["Encapsulation", "Inheritance", "Abstraction", "Overloading"],
        correctAnswer: 1,
      },
    ],
  },
  {
    id: "java",
    category: "programming",
    difficulty: "Medium",
    icon: "Jv",
    title: "Java programming",
    description: "Objects, bytecode and inheritance.",
    timeLimit: 150,
    questions: [
      { id: 1, question: "Which method is the starting point of a Java program?", options: ["start()", "run()", "main()", "init()"], correctAnswer: 2 },
      { id: 2, question: "Which keyword creates a new object in Java?", options: ["new", "create", "class", "make"], correctAnswer: 0 },
      { id: 3, question: "Java source code is compiled into what?", options: ["Machine code", "Bytecode", "Assembly", "HTML"], correctAnswer: 1 },
      { id: 4, question: "Which of these is not a primitive type in Java?", options: ["int", "boolean", "String", "char"], correctAnswer: 2 },
      { id: 5, question: "Which keyword is used to inherit a class in Java?", options: ["implements", "extends", "inherits", "super"], correctAnswer: 1 },
    ],
  },
  {
    id: "python",
    category: "programming",
    difficulty: "Easy",
    icon: "Py",
    title: "Python programming",
    description: "print, comments, lists and operators.",
    timeLimit: 120,
    questions: [
      { id: 1, question: "Which function prints output in Python?", options: ["echo()", "print()", "printf()", "console.log()"], correctAnswer: 1 },
      { id: 2, question: "Which symbol starts a comment in Python?", options: ["//", "#", "/*", "--"], correctAnswer: 1 },
      { id: 3, question: 'What is the output of len("hello")?', options: ["4", "5", "6", "Error"], correctAnswer: 1 },
      { id: 4, question: "Which of these is a list in Python?", options: ["(1, 2, 3)", "{1, 2, 3}", "[1, 2, 3]", "<1, 2, 3>"], correctAnswer: 2 },
      { id: 5, question: "What does 7 // 2 give in Python 3?", options: ["3.5", "3", "4", "1"], correctAnswer: 1 },
    ],
  },
];

// Returns the category object for an id, for example "cs" gives Computer Science
export function getCategory(categoryId) {
  for (let i = 0; i < categories.length; i++) {
    if (categories[i].id === categoryId) return categories[i];
  }
  return null;
}
