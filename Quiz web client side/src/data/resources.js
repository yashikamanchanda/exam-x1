// Study material for the Study resources page.
// One entry per category. "category" must match an id in questions.js.

export const resources = [
  {
    category: "cs",
    notes: [
      "HTML gives a page its structure. Headings use <h1> to <h6>, links use <a href>, images need an alt attribute.",
      "CSS styles the page. Use .name to select a class and #name to select an id. Media queries make a layout responsive.",
      "JavaScript adds behaviour. const cannot be reassigned, === checks value and type, and events like click run your code.",
      "React builds pages from components. Data goes down through props, and useState remembers values that change.",
      "In a database, a primary key is unique for every row. A foreign key links one table to another.",
      "A stack is Last In, First Out. A queue is First In, First Out.",
      "Binary search only works on sorted data and halves the search area each step.",
    ],
    formulasTitle: "Key facts to remember",
    formulas: [
      "1 byte = 8 bits, 1 KB = 1024 bytes",
      "RAM is volatile (loses data without power), ROM is not",
      "Binary search: O(log n). Linear search: O(n)",
      "Inorder traversal of a binary search tree gives sorted order",
    ],
    links: [
      { title: "MDN Web Docs: Learn web development", url: "https://developer.mozilla.org/en-US/docs/Learn" },
      { title: "GeeksforGeeks: Data structures", url: "https://www.geeksforgeeks.org/data-structures/" },
    ],
  },
  {
    category: "math",
    notes: [
      "To find x% of a number, multiply the number by x and divide by 100.",
      "To solve a linear equation, do the same operation on both sides until x is alone.",
      "The LCM is the smallest number both numbers divide into. The HCF is the largest number that divides both.",
      "The angles of a triangle always add up to 180°.",
      "A derivative measures the rate of change. An integral measures the area under a curve.",
    ],
    formulasTitle: "Important formulas",
    formulas: [
      "(a + b)² = a² + 2ab + b²",
      "a² − b² = (a + b)(a − b)",
      "Area of a circle = πr², circumference = 2πr",
      "Pythagoras: hypotenuse² = base² + height²",
      "Volume of a cube = side³",
      "d/dx (xⁿ) = n·xⁿ⁻¹, d/dx (sin x) = cos x",
      "∫ 1/x dx = ln|x| + C",
      "sin 90° = 1, cos 0° = 1, tan 45° = 1",
    ],
    links: [
      { title: "Khan Academy: Math", url: "https://www.khanacademy.org/math" },
      { title: "NCERT textbooks", url: "https://ncert.nic.in/textbook.php" },
    ],
  },
  {
    category: "gk",
    notes: [
      "India became independent on 15 August 1947 and the Constitution came into force on 26 January 1950.",
      "Dr B. R. Ambedkar chaired the drafting committee of the Constitution.",
      "Plants take in carbon dioxide and give out oxygen during photosynthesis.",
      "Mars looks red because of iron oxide (rust) on its surface.",
    ],
    formulasTitle: "Quick facts",
    formulas: [
      "National animal: Bengal tiger. National bird: peacock",
      "SI unit of force: newton (N). Energy: joule (J). Power: watt (W)",
      "Water: H₂O. Carbon dioxide: CO₂. Common salt: NaCl",
    ],
    links: [
      { title: "NCERT textbooks (Science and Social Science)", url: "https://ncert.nic.in/textbook.php" },
      { title: "Know India (Government of India)", url: "https://knowindia.india.gov.in/" },
    ],
  },
  {
    category: "programming",
    notes: [
      "C: programs start at main(). Use printf() from <stdio.h> to print, and end each statement with a semicolon.",
      "C++: use cout << to print and cin >> to read. Classes are blueprints for objects.",
      "Java: code is compiled to bytecode and runs on the JVM. Use extends to inherit a class.",
      "Python: indentation matters, # starts a comment, lists use square brackets [ ].",
    ],
    formulasTitle: "Syntax to remember",
    formulas: [
      'C: printf("%d", number);',
      "C++: cout << \"Hello\" << endl;",
      "Java: public static void main(String[] args)",
      "Python: 7 // 2 = 3 (floor division), 7 / 2 = 3.5",
    ],
    links: [
      { title: "The Python Tutorial (official)", url: "https://docs.python.org/3/tutorial/" },
      { title: "Learn Java (dev.java)", url: "https://dev.java/learn/" },
      { title: "LearnCpp.com (C++)", url: "https://www.learncpp.com/" },
      { title: "C reference (cppreference.com)", url: "https://en.cppreference.com/w/c" },
    ],
  },
];

export const preparationTips = [
  "Practise a little every day instead of a lot the night before.",
  "Read every option before you choose. Rule out the ones you know are wrong.",
  "Skip a hard question and come back to it. The question palette shows what is left.",
  "After each quiz, read the answer review and write down what you got wrong.",
  "Retake a quiz after a day or two to check you remember the answers.",
];
