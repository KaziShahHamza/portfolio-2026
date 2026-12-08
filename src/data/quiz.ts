export interface TechMythQuestion {
  id: string;
  category: "Cloud" | "AI Industry" | "Open Source" | "Hardware" | "Startups";
  statement: string;
  answer: boolean;
  explanation: string;
}

export interface FunTriviaQuestion {
  id: string;
  type: "mcq" | "fill";
  category: string;
  prompt: string;
  hint: string;
  options?: string[];
  correctIndex?: number;
  acceptedAnswers?: string[];
  displayAnswer: string;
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
    type: "mcq",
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
    displayAnswer: "A broken laser pointer",
    funFact:
      "It sold for $14.83! When founder Pierre Omidyar asked if the buyer knew it was broken, the buyer replied: 'I'm a collector of broken laser pointers.'",
  },
  {
    id: "fun-2",
    type: "fill",
    category: "Tech Names",
    prompt:
      "Fill in the blank: Before it was renamed 'Google', Larry Page and Sergey Brin originally called their search engine '______'.",
    hint: "Think of a gentle massage on your spine (starts with B, 7 letters).",
    acceptedAnswers: ["backrub", "back rub"],
    displayAnswer: "BackRub",
    funFact:
      "They called it BackRub in 1996 because the system checked website 'backlinks' to estimate how important a page was!",
  },
  {
    id: "fun-3",
    type: "mcq",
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
    displayAnswer: "Me at the zoo",
    funFact:
      "Co-founder Jawed Karim filmed 'Me at the zoo' in front of the elephants at the San Diego Zoo—it now has over 300 million views!",
  },
  {
    id: "fun-4",
    type: "fill",
    category: "Everyday Tech",
    prompt:
      "Fill in the blank: The wireless standard '______' is named after a 10th-century Viking king who united Denmark and Norway.",
    hint: "You use it every day to connect wireless earbuds (starts with B).",
    acceptedAnswers: ["bluetooth", "blue tooth"],
    displayAnswer: "Bluetooth",
    funFact:
      "King Harald 'Bluetooth' Gormsson united Scandinavian tribes—just like Bluetooth technology unites different devices! Even its logo combines his Norse runes.",
  },
  {
    id: "fun-5",
    type: "mcq",
    category: "Big Tech History",
    prompt: "Which company originally started in 1889 making handmade playing cards?",
    hint: "Today it's famous for Mario and Zelda.",
    options: ["Sony", "Samsung", "Nintendo", "Atari"],
    correctIndex: 2,
    displayAnswer: "Nintendo",
    funFact:
      "Nintendo was founded in Kyoto, Japan in 1889 as a hanafuda playing card company—almost a century before releasing the NES!",
  },
];
