export interface TechMythQuestion {
  id: string;
  category: "JavaScript" | "Next.js" | "CSS" | "Git" | "HTTP";
  statement: string;
  answer: boolean;
  explanation: string;
}

export interface TerminalQuizQuestion {
  id: string;
  language: "JavaScript" | "TypeScript" | "Python";
  prompt: string;
  code: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export const TECH_MYTH_QUESTIONS: TechMythQuestion[] = [
  {
    id: "myth-1",
    category: "JavaScript",
    statement: "In JavaScript, `typeof null` evaluates to `\"object\"`.",
    answer: true,
    explanation:
      "True! It's a famous legacy quirk from JS's first implementation where null had the same 0x00 type tag as objects.",
  },
  {
    id: "myth-2",
    category: "Next.js",
    statement:
      "React Server Components in Next.js App Router ship their component code to the browser bundle.",
    answer: false,
    explanation:
      "False! Server Components execute only on the server and stream rendered UI payloads—keeping zero-bundle dependencies off the client.",
  },
  {
    id: "myth-3",
    category: "HTTP",
    statement:
      "HTTP 401 Unauthorized actually means 'Unauthenticated', while 403 means 'Forbidden'.",
    answer: true,
    explanation:
      "True! 401 indicates missing or invalid authentication credentials; 403 means the server knows who you are but denies permission.",
  },
  {
    id: "myth-4",
    category: "Git",
    statement:
      "`git reset --soft HEAD~1` deletes your last commit AND discards all working directory changes.",
    answer: false,
    explanation:
      "False! `--soft` moves HEAD back by one commit while keeping all changes staged in the index. `--hard` discards them.",
  },
  {
    id: "myth-5",
    category: "CSS",
    statement:
      "`position: sticky` stops working if an ancestor element has `overflow: hidden`.",
    answer: true,
    explanation:
      "True! `overflow: hidden` creates a new scroll container; use `overflow: clip` instead if you need clipping without breaking sticky positioning.",
  },
];

export const TERMINAL_QUIZ_QUESTIONS: TerminalQuizQuestion[] = [
  {
    id: "term-1",
    language: "JavaScript",
    prompt: "What does this snippet log to stdout?",
    code: `console.log(1 + "2" + 3);\nconsole.log(1 + 2 + "3");`,
    options: [`"123" and "33"`, `"6" and "6"`, `"123" and "123"`, `NaN and "33"`],
    correctIndex: 0,
    explanation:
      "Addition evaluates left-to-right: `1 + \"2\"` becomes `\"12\"`, then `\"123\"`. In line 2, `1 + 2` is `3`, then `3 + \"3\"` becomes `\"33\"`.",
  },
  {
    id: "term-2",
    language: "JavaScript",
    prompt: "Predict the console output order:",
    code: `console.log("A");\nsetTimeout(() => console.log("B"), 0);\nPromise.resolve().then(() => console.log("C"));\nconsole.log("D");`,
    options: ["A, B, C, D", "A, D, C, B", "A, D, B, C", "A, C, D, B"],
    correctIndex: 1,
    explanation:
      "Synchronous logs (`A`, `D`) run first, then the microtask queue (`Promise.then` -> `C`), and finally the macrotask queue (`setTimeout` -> `B`).",
  },
  {
    id: "term-3",
    language: "Python",
    prompt: "What is printed by this Python snippet?",
    code: `a = [1, 2, 3]\nb = a\nb.append(4)\nprint(len(a))`,
    options: ["3", "4", "TypeError", "None"],
    correctIndex: 1,
    explanation:
      "`b = a` binds both names to the same list object in memory, so mutating `b` mutates `a` as well.",
  },
  {
    id: "term-4",
    language: "TypeScript",
    prompt: "What is the runtime output of `Boolean([])` and `Boolean(\"\")`?",
    code: `console.log(Boolean([]), Boolean(""));`,
    options: ["false false", "true false", "false true", "true true"],
    correctIndex: 1,
    explanation:
      "Empty arrays are objects, and all objects are truthy in JS/TS (`true`). Empty strings are falsy (`false`).",
  },
];
