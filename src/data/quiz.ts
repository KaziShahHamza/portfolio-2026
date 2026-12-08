export interface TechMythQuestion {
  id: string;
  category: "Cloud" | "AI Industry" | "Open Source" | "Hardware" | "Startups";
  statement: string;
  answer: boolean;
  explanation: string;
}

export interface TerminalQuizQuestion {
  id: string;
  topic: "Cloud & Infra" | "AI & Chips" | "Tech History" | "Open Source";
  prompt: string;
  scenario: string;
  options: string[];
  correctIndex: number;
  explanation: string;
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
      "False! Nvidia was founded in 1993 to build 3D graphics chips for PC gaming. Its CUDA platform later became the backbone of modern AI training.",
  },
  {
    id: "myth-3",
    category: "Open Source",
    statement:
      "Amazon Web Services (AWS) originally grew out of internal infrastructure built to scale Amazon.com's retail operations.",
    answer: true,
    explanation:
      "True! Amazon standardized its internal compute and storage APIs, then launched S3 and EC2 publicly in 2006—sparking the modern cloud industry.",
  },
  {
    id: "myth-4",
    category: "Hardware",
    statement:
      "Most of the world's leading-edge AI and smartphone chips are manufactured inside the United States.",
    answer: false,
    explanation:
      "False! While many chips are designed in the US (Apple, Nvidia, AMD), the vast majority of sub-5nm fabrication is done by TSMC in Taiwan.",
  },
  {
    id: "myth-5",
    category: "Startups",
    statement:
      "GitHub was originally built as a weekend side project before becoming Microsoft's $7.5B acquisition.",
    answer: true,
    explanation:
      "True! Chris Wanstrath, PJ Hyett, and Tom Preston-Werner started GitHub in late 2007 as a side project to host Git repositories cleanly.",
  },
];

export const TERMINAL_QUIZ_QUESTIONS: TerminalQuizQuestion[] = [
  {
    id: "term-1",
    topic: "AI & Chips",
    prompt: "Which 2017 research paper introduced the Transformer architecture behind modern LLMs?",
    scenario: `$ cat research/milestone_2017.txt\nAuthors: Vaswani et al. (Google Brain)\nImpact : Replaced RNNs with self-attention\n         Powering GPT, Gemini, Claude & Llama`,
    options: [
      "Attention Is All You Need",
      "Deep Residual Learning for Image Recognition",
      "Playing Atari with Deep Reinforcement Learning",
      "Mastering the Game of Go",
    ],
    correctIndex: 0,
    explanation:
      "Google researchers published 'Attention Is All You Need' in 2017, introducing the Transformer architecture that sparked the generative AI boom.",
  },
  {
    id: "term-2",
    topic: "Cloud & Infra",
    prompt: "Which company originally created Kubernetes before donating it to the CNCF?",
    scenario: `$ kubectl cluster-info --history\nOrigin : Inspired by internal 'Borg' cluster manager\nYear   : Open-sourced in 2014\nStatus : Industry standard for container orchestration`,
    options: ["Amazon", "Google", "Meta", "Netflix"],
    correctIndex: 1,
    explanation:
      "Google built Kubernetes based on over a decade of running production workloads on Borg, then donated it to the Cloud Native Computing Foundation.",
  },
  {
    id: "term-3",
    topic: "Open Source",
    prompt: "Why did Linus Torvalds create Git in 2005?",
    scenario: `$ git log --reverse --origin\nProject : Linux Kernel Source Control\nTrigger : Free license revoked for previous VCS (BitKeeper)\nGoal    : Fast, distributed, cryptographically verified commits`,
    options: [
      "To replace GitHub's paid enterprise plan",
      "To manage Linux kernel development after losing free BitKeeper access",
      "As a university thesis project at Helsinki",
      "To power Docker image registries",
    ],
    correctIndex: 1,
    explanation:
      "Linus Torvalds wrote the initial version of Git in about two weeks in April 2005 after the Linux kernel team lost free access to BitKeeper.",
  },
  {
    id: "term-4",
    topic: "Tech History",
    prompt: "What was Netflix's famous 2011 engineering tool that randomly terminated production servers to test resilience?",
    scenario: `$ ./resilience-test --region=us-east-1\nTarget : AWS EC2 production instances\nMethod : Deliberately inject failures during business hours\nField  : Pioneered 'Chaos Engineering'`,
    options: ["Chaos Monkey", "Server Reaper", "Cloud Breaker", "Fault Storm"],
    correctIndex: 0,
    explanation:
      "Netflix created Chaos Monkey (part of the Simian Army) during its AWS migration to ensure services stayed online even when instances died unexpectedly.",
  },
];
