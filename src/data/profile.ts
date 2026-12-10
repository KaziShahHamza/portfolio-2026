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
  cvUrl: "/Kazi_Shah_Hamza_CV.pdf",
  cvLocalPath: "/Kazi_Shah_Hamza_CV.pdf",
  cvFileName: "Kazi_Shah_Hamza_CV.pdf",
  avatarPath: "/images/hamza-portfolio.jpg",
  availability: {
    status: "Open to Full-Stack / Software Engineer Roles",
    isAvailable: true,
    responseTime: "Usually responds within 24 hours",
  },
  education: {
    degree: "Bachelor of Science in Computer Science and Engineering",
    shortDegree: "B.Sc. in CSE",
    institution: "Shanto-Mariam University of Creative Technology",
    location: "Bangladesh",
    duration: "March 2022 – August 2026",
    cgpa: "3.55 / 4.00",
    focus: "Software Engineering, Web Systems & Applied Machine Learning",
    thesis:
      "California Wildfire 3-Day Forecast — Predictive wildfire modeling using historical environmental & seasonal weather datasets, Random Forest classifiers, and Streamlit.",
    thesisSlug: "wildfire-prediction-app",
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
        "Vite",
      ],
    },
    {
      category: "Backend",
      color: "text-[var(--syntax-green)]",
      items: ["Node.js", "Express", "Socket.IO", "Django", "Python", "Java", "C++"],
    },
    {
      category: "Databases",
      color: "text-[var(--syntax-cyan)]",
      items: ["PostgreSQL", "MongoDB", "MySQL", "MySQL Workbench"],
    },
    {
      category: "AI, ML & Agentic",
      color: "text-[var(--syntax-purple)]",
      items: [
        "Machine Learning",
        "Deep Learning",
        "Agentic AI",
        "Antigravity & Codex",
        "LLM APIs",
        "scikit-learn",
        "Pandas",
        "NumPy",
      ],
    },
    {
      category: "Tools & Cloud",
      color: "text-[var(--syntax-yellow)]",
      items: [
        "Linux (Pop!_OS)",
        "Git & GitHub",
        "CI/CD",
        "Postman",
        "Cloudinary",
        "Vercel & Render",
        "WordPress",
      ],
    },
  ],
  skillLayers: [
    {
      layer: "01 // Frontend",
      title: "UI & Client Architecture",
      items: [
        "Next.js",
        "React 19",
        "TypeScript",
        "JavaScript",
        "Tailwind CSS",
        "Plain CSS",
        "Vite",
        "JavaFX",
      ],
    },
    {
      layer: "02 // Backend & Databases",
      title: "APIs, Auth & Persistence",
      items: [
        "Node.js",
        "Express",
        "Django",
        "Python",
        "Java",
        "C++",
        "PostgreSQL",
        "MongoDB",
        "MySQL",
        "MySQL Workbench",
      ],
    },
    {
      layer: "03 // AI, ML & Agentic",
      title: "Applied ML & Agentic Workflows",
      items: [
        "Machine Learning",
        "Agentic AI",
        "Antigravity",
        "Codex",
        "LLM APIs",
        "scikit-learn",
        "Pandas",
        "NumPy",
        "Google Earth Engine",
      ],
    },
    {
      layer: "04 // Tools & Cloud",
      title: "Developer Tooling & Production Delivery",
      items: [
        "Linux (Pop!_OS)",
        "Git & GitHub",
        "Postman",
        "Cloudinary",
        "Vercel",
        "Render",
        "Apache NetBeans",
        "Figma",
        "WordPress",
      ],
    },
  ] satisfies SkillLayer[],
} as const;
