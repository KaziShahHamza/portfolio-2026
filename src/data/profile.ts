export interface SocialLink {
  id: "github" | "linkedin" | "x" | "devto" | "email";
  label: string;
  href: string;
  handle: string;
}

export interface StackItem {
  name: string;
  category: "frontend" | "backend" | "database" | "ml" | "tools";
  color: string;
}

export interface SkillLayer {
  layer: string;
  title: string;
  items: string[];
}

export const PROFILE = {
  name: "Kazi Shah Hamza",
  handle: "KaziShahHamza",
  role: "Full-Stack Software Engineer",
  headline: "Building practical full-stack web apps & ML-powered tools.",
  bio: "Computer Science and Engineering graduate based in Dhaka, Bangladesh, focused on building practical web applications, solving real-world problems, and becoming a stronger software engineer.",
  location: "Dhaka, Bangladesh",
  locationShort: "Dhaka, BD",
  flag: "🇧🇩",
  timezone: "Asia/Dhaka",
  utcOffset: "UTC+6:00",
  email: "kazihamza.swe@gmail.com",
  cvUrl:
    "https://drive.google.com/file/d/1HF5q5r6IKV032aNv2alA7aKrCICMGIAF/view?usp=drive_link",
  cvLocalPath: "/Kazi_Hamza_CV.pdf",
  avatarPath: "/images/hamza-portfolio.jpg",
  availability: {
    status: "Open to Full-Stack / Software Engineer Roles",
    isAvailable: true,
    responseTime: "Usually responds within 24 hours",
  },
  education: {
    degree: "B.Sc. in Computer Science & Engineering (CSE)",
    focus: "Software Engineering, Web Systems & Applied Machine Learning",
    thesis:
      "Wildfire Risk Prediction using Remote Sensing (Google Earth Engine) & Random Forest Classifiers",
  },
  socials: [
    {
      id: "github",
      label: "GitHub",
      href: "https://github.com/KaziShahHamza",
      handle: "@KaziShahHamza",
    },
    {
      id: "linkedin",
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/kazishahhamza/",
      handle: "in/kazishahhamza",
    },
    {
      id: "x",
      label: "X (Twitter)",
      href: "https://x.com/KaziShahHamza",
      handle: "@KaziShahHamza",
    },
    {
      id: "devto",
      label: "DEV.to",
      href: "https://dev.to/kazishah_hamza",
      handle: "@kazishah_hamza",
    },
    {
      id: "email",
      label: "Email",
      href: "mailto:kazihamza.swe@gmail.com",
      handle: "kazihamza.swe@gmail.com",
    },
  ] satisfies SocialLink[],
  primaryStack: [
    { name: "Next.js", category: "frontend", color: "#E5E9F0" },
    { name: "React", category: "frontend", color: "#61AFEF" },
    { name: "TypeScript", category: "frontend", color: "#3178C6" },
    { name: "Tailwind CSS", category: "frontend", color: "#56B6C2" },
    { name: "Node.js", category: "backend", color: "#98C379" },
    { name: "Express", category: "backend", color: "#ABB2BF" },
    { name: "PostgreSQL", category: "database", color: "#61AFEF" },
    { name: "MongoDB", category: "database", color: "#98C379" },
    { name: "Python", category: "ml", color: "#E5C07B" },
    { name: "Java", category: "backend", color: "#E06C75" },
  ] satisfies StackItem[],
  categorizedStack: [
    {
      category: "Frontend",
      color: "text-[var(--syntax-blue)]",
      items: [
        "Next.js",
        "React",
        "TypeScript",
        "JavaScript",
        "Tailwind CSS",
        "Plain CSS",
        "Vite",
        "JavaFX",
      ],
    },
    {
      category: "Backend",
      color: "text-[var(--syntax-green)]",
      items: ["Node.js", "Express", "Django", "Python", "Java", "C++", "REST APIs"],
    },
    {
      category: "Database",
      color: "text-[var(--syntax-cyan)]",
      items: ["PostgreSQL", "MongoDB", "MySQL"],
    },
    {
      category: "AI / ML & Agentic AI",
      color: "text-[var(--syntax-purple)]",
      items: [
        "AI / ML / DL",
        "Agentic AI",
        "Antigravity",
        "Codex",
        "LLM APIs",
        "Google Gemini",
        "scikit-learn",
        "Pandas",
        "NumPy",
        "Matplotlib",
        "Google Colab",
        "Google Earth Engine",
        "Linux (Pop!_OS)",
      ],
    },
    {
      category: "Tools, Cloud & Hosting",
      color: "text-[var(--syntax-yellow)]",
      items: [
        "Git & GitHub",
        "Postman",
        "Cloudinary",
        "Vercel",
        "Render",
        "Apache NetBeans",
        "Figma",
        "WordPress",
        "Hostinger",
        "Domain & Hosting",
      ],
    },
  ],
  skillLayers: [
    {
      layer: "01 // Languages & Core",
      title: "Core Languages",
      items: ["TypeScript", "JavaScript", "Python", "C++", "Java 17", "SQL"],
    },
    {
      layer: "02 // Frontend",
      title: "UI & Client Architecture",
      items: [
        "Next.js",
        "React 19",
        "Tailwind CSS",
        "Plain CSS",
        "Framer Motion",
        "Vite",
        "JavaFX / FXML",
      ],
    },
    {
      layer: "03 // Backend & Databases",
      title: "APIs, Auth & Persistence",
      items: [
        "Node.js",
        "Express 5",
        "Django",
        "REST APIs",
        "PostgreSQL",
        "MongoDB",
        "MySQL (JDBC)",
        "JWT & OAuth",
        "Zod Validation",
      ],
    },
    {
      layer: "04 // AI / ML & Agentic AI",
      title: "Applied ML & Agentic Workflows",
      items: [
        "AI / ML / DL",
        "Agentic AI",
        "Antigravity",
        "Codex",
        "LLM APIs",
        "Google Gemini",
        "scikit-learn",
        "Pandas",
        "NumPy",
        "Matplotlib",
        "Google Colab",
        "Google Earth Engine",
        "Linux (Pop!_OS)",
      ],
    },
    {
      layer: "05 // Tools, Cloud & Hosting",
      title: "Developer Tooling & Production Delivery",
      items: [
        "Git & GitHub",
        "Postman",
        "Cloudinary",
        "Vercel",
        "Render",
        "Apache NetBeans",
        "Figma",
        "WordPress",
        "Hostinger",
        "Domain & Hosting",
      ],
    },
  ] satisfies SkillLayer[],
} as const;
