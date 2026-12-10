export interface TechMythQuestion {
  id: string;
  category: "Cloud" | "AI Industry" | "Open Source" | "Hardware" | "Startups";
  statement: string;
  answer: boolean;
  explanation: string;
}

export interface FunTriviaQuestion {
  id: string;
  category: string;
  prompt: string;
  hint: string;
  options: string[];
  correctIndex: number;
  funFact: string;
}

export const TECH_MYTH_QUESTIONS: TechMythQuestion[] = [
  {
    id: "myth-1",
    category: "Cloud",
    statement:
      "Over 90% of the world's top public cloud workloads and all top 500 supercomputers run on Linux.",
    answer: true,
    explanation:
      "True! Linux powers the vast majority of cloud servers, containers, and 100% of the TOP500 supercomputers globally.",
  },
  {
    id: "myth-2",
    category: "AI Industry",
    statement:
      "Nvidia started as an AI chip company in the 1990s specifically to train neural networks.",
    answer: false,
    explanation:
      "False! Nvidia was founded in 1993 to build 3D graphics chips for PC gaming. Its GPUs later became the backbone of modern AI.",
  },
  {
    id: "myth-3",
    category: "Open Source",
    statement:
      "Amazon Web Services (AWS) originally grew out of internal infrastructure built to scale Amazon.com.",
    answer: true,
    explanation:
      "True! Amazon standardized its internal servers and storage, then launched S3 and EC2 publicly in 2006—sparking the modern cloud industry.",
  },
  {
    id: "myth-4",
    category: "Hardware",
    statement:
      "Most of the world's leading-edge AI and smartphone chips are manufactured inside the United States.",
    answer: false,
    explanation:
      "False! While many chips are designed in the US (Apple, Nvidia, AMD), the vast majority of cutting-edge fabrication is done by TSMC in Taiwan.",
  },
  {
    id: "myth-5",
    category: "Startups",
    statement:
      "GitHub started as a weekend side project before becoming Microsoft's $7.5B acquisition.",
    answer: true,
    explanation:
      "True! Its founders started GitHub in late 2007 as a side project to make collaborating on code easier.",
  },
];

export const FUN_TRIVIA_QUESTIONS: FunTriviaQuestion[] = [
  {
    id: "fun-1",
    category: "Everyday Tech",
    prompt: "What was the very first item ever sold on eBay in 1995?",
    hint: "It wasn't even working when the buyer bought it!",
    options: [
      "A broken laser pointer",
      "A vintage baseball card",
      "A second-hand floppy disk",
      "A Nokia mobile phone",
    ],
    correctIndex: 0,
    funFact:
      "It sold for $14.83! When founder Pierre Omidyar asked if the buyer knew it was broken, the buyer replied: 'I'm a collector of broken laser pointers.'",
  },
  {
    id: "fun-2",
    category: "Tech Names",
    prompt:
      "Before it was renamed 'Google', what did Larry Page and Sergey Brin originally call their search engine?",
    hint: "It was a playful pun on checking website 'backlinks'.",
    options: ["PageFind", "BackRub", "WebCrawl", "InfoNet"],
    correctIndex: 1,
    funFact:
      "They called it BackRub in 1996 because the system checked website 'backlinks' to estimate how important a page was!",
  },
  {
    id: "fun-3",
    category: "World Firsts",
    prompt: "What was the first video ever uploaded to YouTube in April 2005?",
    hint: "It's only 19 seconds long and features elephants.",
    options: [
      "Charlie Bit My Finger",
      "Me at the zoo",
      "Evolution of Dance",
      "First iPhone Unboxing",
    ],
    correctIndex: 1,
    funFact:
      "Co-founder Jawed Karim filmed 'Me at the zoo' in front of the elephants at the San Diego Zoo—it now has over 300 million views!",
  },
  {
    id: "fun-4",
    category: "Everyday Tech",
    prompt:
      "Which everyday wireless technology is named after a 10th-century Viking king who united Denmark and Norway?",
    hint: "You use it every day to connect wireless earbuds.",
    options: ["Wi-Fi", "Bluetooth", "NFC", "AirDrop"],
    correctIndex: 1,
    funFact:
      "King Harald 'Bluetooth' Gormsson united Scandinavian tribes—just like Bluetooth unites different devices! Even its logo combines his Norse runes.",
  },
  {
    id: "fun-5",
    category: "Big Tech History",
    prompt: "Which company originally started in 1889 making handmade playing cards?",
    hint: "Today it's famous for Mario and Zelda.",
    options: ["Sony", "Samsung", "Nintendo", "Atari"],
    correctIndex: 2,
    funFact:
      "Nintendo was founded in Kyoto, Japan in 1889 as a hanafuda playing card company—almost a century before releasing the NES!",
  },
];

export interface AIQuizQuestion {
  id: string;
  type: "mcq" | "tf";
  category: string;
  question: string;
  options: string[];
  correctIndex: number;
}

export const AI_QUIZ_QUESTIONS: AIQuizQuestion[] = [
  {
    id: "ai-q1",
    type: "mcq",
    category: "Prompting",
    question: "What gives the best AI answer?",
    options: [
      "Role + clear format",
      "One vague word",
      "Typing in ALL CAPS",
    ],
    correctIndex: 0,
  },
  {
    id: "ai-q2",
    type: "tf",
    category: "Fact-Checking",
    question: "AI chatbots never make up fake facts or sources.",
    options: ["True", "False"],
    correctIndex: 1,
  },
  {
    id: "ai-q3",
    type: "mcq",
    category: "Privacy",
    question: "What should you NEVER paste into public AI?",
    options: [
      "A grocery list",
      "Passwords & bank info",
      "A birthday wish draft",
    ],
    correctIndex: 1,
  },
  {
    id: "ai-q4",
    type: "tf",
    category: "Image AI",
    question: "Adding lighting and mood details improves AI images.",
    options: ["True", "False"],
    correctIndex: 0,
  },
  {
    id: "ai-q5",
    type: "mcq",
    category: "Office Work",
    question: "Best AI use for messy meeting notes?",
    options: [
      "Extract tasks & owners",
      "Delete all the notes",
      "Make them twice as long",
    ],
    correctIndex: 0,
  },
  {
    id: "ai-q6",
    type: "mcq",
    category: "AI Agents",
    question: "What can an AI Agent do beyond normal chat?",
    options: [
      "Only play music",
      "Plan steps & use tools",
      "Work without power",
    ],
    correctIndex: 1,
  },
  {
    id: "ai-q7",
    type: "tf",
    category: "LLMs",
    question: "Mixing 10 unrelated topics in one chat improves accuracy.",
    options: ["True", "False"],
    correctIndex: 1,
  },
  {
    id: "ai-q8",
    type: "mcq",
    category: "Everyday AI",
    question: "What is an AI \"hallucination\"?",
    options: [
      "A screen color glitch",
      "A confident wrong answer",
      "A slow Wi-Fi warning",
    ],
    correctIndex: 1,
  },
  {
    id: "ai-q9",
    type: "tf",
    category: "Productivity",
    question: "AI can help write Excel formulas from plain English.",
    options: ["True", "False"],
    correctIndex: 0,
  },
  {
    id: "ai-q10",
    type: "mcq",
    category: "Smart Use",
    question: "If an AI draft is 80% good, what's fastest?",
    options: [
      "Ask for a quick tweak",
      "Give up and close it",
      "Send without reading",
    ],
    correctIndex: 0,
  },
];
