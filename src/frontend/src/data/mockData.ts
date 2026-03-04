export type Category =
  | "Programming"
  | "Data Structures"
  | "Mathematics"
  | "Electronics"
  | "Mechanical Basics";

export interface Answer {
  finalAnswer: string;
  explanation: string;
  steps: string[];
  example: string;
  codeSnippet?: string;
  summary: string;
}

export interface Question {
  id: string;
  text: string;
  category: Category;
  answer: Answer;
  bookmarked?: boolean;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface Testimonial {
  name: string;
  college: string;
  rating: number;
  quote: string;
  initials: string;
}

export interface TeamMember {
  name: string;
  role: string;
  bio: string;
  initials: string;
}

export const CATEGORIES: Category[] = [
  "Programming",
  "Data Structures",
  "Mathematics",
  "Electronics",
  "Mechanical Basics",
];

export const CATEGORY_DESCRIPTIONS: Record<Category, string> = {
  Programming:
    "Master C, C++, Python, Java — from syntax basics to advanced concepts with clear code examples.",
  "Data Structures":
    "Understand arrays, stacks, queues, trees, graphs, and their real-world applications.",
  Mathematics:
    "Calculus, algebra, statistics, and discrete math explained step-by-step for engineers.",
  Electronics:
    "Circuits, Ohm's Law, semiconductors, and signal theory made simple.",
  "Mechanical Basics":
    "Newton's Laws, thermodynamics, fluid mechanics, and material science fundamentals.",
};

export const SAMPLE_ANSWERS: Record<Category, Answer> = {
  Programming: {
    finalAnswer: "The output is: Hello, World!",
    explanation:
      "A print statement sends text to the screen. In Python, `print()` is a built-in function that outputs any value or string to the standard output (console).",
    steps: [
      "Open your Python editor or IDE",
      "Type: print('Hello, World!')",
      "Save the file with a .py extension",
      "Run the file using python filename.py",
      "See the output 'Hello, World!' in the console",
    ],
    example: "print('Hello') → outputs: Hello",
    codeSnippet:
      "# Python Hello World\nprint('Hello, World!')\n# Output: Hello, World!\n\n# You can also print variables:\nname = 'Student'\nprint(f'Hello, {name}!')  # Output: Hello, Student!",
    summary:
      "The print() function in Python displays text or values on the screen. It is the most basic output method and is essential for debugging and displaying results.",
  },
  "Data Structures": {
    finalAnswer:
      "Stack uses LIFO (Last In, First Out) order. The last element pushed is the first to be popped.",
    explanation:
      "A stack is a linear data structure where operations follow the LIFO (Last In, First Out) principle. Think of it like a stack of plates — you add to the top and remove from the top.",
    steps: [
      "Push: adds an element to the top of the stack",
      "Pop: removes and returns the element from the top",
      "Peek/Top: views the top element without removing it",
      "isEmpty: checks if the stack has no elements",
      "Size: returns the number of elements in the stack",
    ],
    example: "Push sequence: [1, 2, 3] → Pop returns 3, then 2, then 1",
    codeSnippet:
      "// Stack implementation in Java\nStack<Integer> stack = new Stack<>();\n\n// Push elements\nstack.push(1);\nstack.push(2);\nstack.push(3);\n\n// Pop returns 3 (last inserted)\nint top = stack.pop(); // top = 3\n\n// Peek without removing\nint peek = stack.peek(); // peek = 2\n\nSystem.out.println(stack.isEmpty()); // false",
    summary:
      "A stack follows LIFO. Use push() to add and pop() to remove from the top. It is used in recursion, undo operations, expression evaluation, and browser history.",
  },
  Mathematics: {
    finalAnswer:
      "The area of the circle is 78.54 sq units (for radius = 5 units)",
    explanation:
      "The area of a circle is calculated using the formula A = π × r², where π (pi) ≈ 3.14159 and r is the radius of the circle. This formula gives the total area enclosed within the circle's boundary.",
    steps: [
      "Identify the radius: r = 5 units",
      "Write the formula: A = π × r²",
      "Square the radius: r² = 5² = 25",
      "Multiply by π: A = 3.14159 × 25",
      "Calculate: A = 78.54 square units",
    ],
    example:
      "For r = 3: A = 3.14159 × 3² = 3.14159 × 9 = 28.27 sq units\nFor r = 7: A = 3.14159 × 7² = 3.14159 × 49 = 153.94 sq units",
    summary:
      "Use A = πr² to find the area of a circle. Always square the radius first, then multiply by pi (≈3.14159). The area is measured in square units.",
  },
  Electronics: {
    finalAnswer:
      "Voltage (V) = Current (I) × Resistance (R). For I = 2A and R = 5Ω, V = 10 Volts",
    explanation:
      "Ohm's Law defines the relationship between voltage, current, and resistance in an electrical circuit. It states that the voltage across a conductor is directly proportional to the current flowing through it, given constant temperature.",
    steps: [
      "Identify the known values (V, I, or R)",
      "Select the correct form: V = I×R, I = V/R, or R = V/I",
      "Substitute the known values into the formula",
      "Calculate the unknown value",
      "Add the correct unit: Volts (V), Amperes (A), or Ohms (Ω)",
    ],
    example:
      "Example 1: I = 3A, R = 4Ω → V = 3 × 4 = 12V\nExample 2: V = 24V, R = 6Ω → I = 24/6 = 4A\nExample 3: V = 15V, I = 3A → R = 15/3 = 5Ω",
    summary:
      "Ohm's Law: V = IR. Knowing any two values lets you calculate the third. It is the foundational law of electrical circuit analysis.",
  },
  "Mechanical Basics": {
    finalAnswer:
      "Force (F) = Mass (m) × Acceleration (a). For m = 5 kg and a = 3 m/s², F = 15 Newtons",
    explanation:
      "Newton's Second Law of Motion states that the net force acting on an object is equal to its mass multiplied by its acceleration. A larger mass or greater acceleration requires more force.",
    steps: [
      "Note the mass of the object in kilograms (kg)",
      "Note the acceleration in meters per second squared (m/s²)",
      "Apply Newton's Second Law: F = m × a",
      "Multiply mass by acceleration",
      "The result is the force in Newtons (N)",
    ],
    example:
      "Example 1: m = 10 kg, a = 2 m/s² → F = 10 × 2 = 20 N\nExample 2: m = 0.5 kg, a = 9.8 m/s² → F = 4.9 N (weight on Earth)\nExample 3: F = 50 N, m = 5 kg → a = 50/5 = 10 m/s²",
    summary:
      "Newton's Second Law: F = ma. A heavier object or faster acceleration requires more force. Force is measured in Newtons (kg·m/s²).",
  },
};

export const RECENT_QUESTIONS: Omit<Question, "answer" | "bookmarked">[] = [
  {
    id: "q1",
    text: "What is the output of print('Hello World') in Python?",
    category: "Programming",
  },
  {
    id: "q2",
    text: "Explain bubble sort with example",
    category: "Data Structures",
  },
  {
    id: "q3",
    text: "How to calculate area of circle?",
    category: "Mathematics",
  },
  {
    id: "q4",
    text: "What is Ohm's Law?",
    category: "Electronics",
  },
  {
    id: "q5",
    text: "Explain Newton's Second Law",
    category: "Mechanical Basics",
  },
];

export const FAQ_ITEMS: FAQItem[] = [
  {
    question: "How does DoubtSolver answer my questions?",
    answer:
      "DoubtSolver uses a structured knowledge base to match your question to the best answer, showing the Final Answer first followed by step-by-step explanation and examples.",
  },
  {
    question: "Can I save answers for later?",
    answer:
      "Yes! Click the bookmark icon on any answer to save it. Access your saved answers anytime from your Profile Dashboard under the Saved Questions tab.",
  },
  {
    question: "Which subjects are covered?",
    answer:
      "We cover Programming (C, C++, Python, Java), Data Structures, Mathematics, Electronics, and Mechanical Basics — the core subjects for engineering students.",
  },
  {
    question: "Is DoubtSolver free to use?",
    answer:
      "Yes, DoubtSolver is completely free for all engineering students. No hidden charges, no premium tiers — full access to all features.",
  },
  {
    question: "How do I search for previous questions?",
    answer:
      "Use the search bar on the Ask Doubt page to find previously answered questions by keyword. You can also browse by category to find related topics.",
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    name: "Arjun Sharma",
    college: "IIT Delhi",
    rating: 5,
    quote:
      "DoubtSolver helped me understand data structures in minutes. The step-by-step format is amazing! I cleared my exam with confidence.",
    initials: "AS",
  },
  {
    name: "Priya Nair",
    college: "NIT Trichy",
    rating: 5,
    quote:
      "I love how the Final Answer is shown first. No more scrolling through pages of explanation to find what I need. It's exactly what students want!",
    initials: "PN",
  },
  {
    name: "Rahul Verma",
    college: "VIT Vellore",
    rating: 4,
    quote:
      "Perfect for last-minute revision. The code examples are clean and well-commented. DoubtSolver saved my semester exams!",
    initials: "RV",
  },
];

export const TEAM_MEMBERS: TeamMember[] = [
  {
    name: "Dr. Ananya Krishnan",
    role: "Founder & Chief Education Officer",
    bio: "Former professor at IIT Bombay with 15 years of experience in engineering education. Passionate about making complex concepts simple.",
    initials: "AK",
  },
  {
    name: "Vikram Patel",
    role: "Lead Platform Engineer",
    bio: "Full-stack engineer with expertise in educational technology. Built platforms used by 50,000+ students across India.",
    initials: "VP",
  },
  {
    name: "Shreya Menon",
    role: "Head of Content & Curriculum",
    bio: "Mathematics and CS educator who believes every concept can be explained in simple steps. Author of 3 engineering textbooks.",
    initials: "SM",
  },
];
