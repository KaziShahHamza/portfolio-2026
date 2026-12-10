export type ProjectCategory =
  | "Full-Stack"
  | "E-Commerce"
  | "Client Work"
  | "AI/ML"
  | "Desktop";

export interface ArchitectureNode {
  layer: string;
  label: string;
  detail: string;
}

export interface ProjectItem {
  slug: string;
  fileName: string;
  figmaFileName: string;
  title: string;
  tagline: string;
  category: ProjectCategory;
  year: string;
  featured: boolean;
  accentColor: string;
  githubUrl: string;
  liveUrl?: string;
  figmaUrl?: string;
  stack: string[];
  problemStatement: string;
  motivation: string;
  targetUsers: string[];
  highlights: string[];
  architecture: ArchitectureNode[];
  figmaPreviewScreens: {
    name: string;
    viewport: "Desktop" | "Mobile" | "UI";
    note: string;
    imagePath?: string;
  }[];
}

export const PROJECTS: ProjectItem[] = [
  {
    slug: "MediSync-BD",
    fileName: "MediSync-BD.tsx",
    figmaFileName: "MediSync-UI.fig",
    title: "MediSync BD",
    tagline:
      "Full-stack personal health platform for medications, vitals, AI summaries, A4 emergency cards, and a blood donor directory.",
    category: "Full-Stack",
    year: "2026",
    featured: true,
    accentColor: "#61AFEF",
    githubUrl: "https://github.com/KaziShahHamza/MediSync-BD",
    liveUrl: "https://medisync-tan.vercel.app",
    figmaUrl: "https://www.figma.com/design/Bdd2oF2yPWNJZDqm08U31k/MediSync?node-id=0-1&t=eSfSu3Ak84MerSCx-1",
    stack: [
      "React 19",
      "Vite",
      "React Router",
      "Tailwind CSS",
      "Node.js",
      "Express 5",
      "MongoDB",
      "Zod Validation",
      "JWT & OAuth",
      "Google Gemini",
      "Cloudinary",
      "Chart.js",
      "Resend",
    ],
    problemStatement:
      "Patients and families in Bangladesh often juggle paper prescriptions, scattered lab reports, and missed medication schedules without a single secure place to track vitals or share critical medical history during emergencies.",
    motivation:
      "Built to bridge everyday health tracking with emergency readiness—combining encrypted medical record storage, AI-assisted health summaries, and a printable A4 Emergency Card.",
    targetUsers: [
      "Patients managing chronic conditions (BP, glucose, daily medications)",
      "Caregivers tracking prescriptions and lab reports for elderly family members",
      "Community members searching for or registering in a verified blood donor directory",
    ],
    highlights: [
      "AES-256-GCM field-level encryption for sensitive health records alongside JWT & Google OAuth",
      "AI-assisted health chat and prescription summaries powered by Google Gemini (@google/genai)",
      "Printable A4 Emergency Medical Card generated with jsPDF & PDFKit",
      "Automated reminder cron jobs and multi-provider HTTPS email alerts (Resend + Brevo fallback)",
    ],
    architecture: [
      {
        layer: "Client SPA",
        label: "React 19 + Vite 7 + Tailwind v4",
        detail: "Dashboard, Chart.js vitals graphs, jsPDF A4 emergency card export",
      },
      {
        layer: "API Server",
        label: "Node.js + Express 5 + Zod",
        detail: "REST API, JWT/OAuth auth, AES-256-GCM encryption, node-cron scheduler",
      },
      {
        layer: "AI & Media",
        label: "Google Gemini + Cloudinary",
        detail: "Contextual health chat, report summaries, prescription image uploads",
      },
      {
        layer: "Persistence & Alerts",
        label: "MongoDB (Mongoose 9) + Resend/Brevo",
        detail: "Encrypted user health collections, blood donor directory, OTP & alerts",
      },
    ],
    figmaPreviewScreens: [
      {
        name: "Landing Page",
        viewport: "Desktop",
        note: "Personal healthcare & AI companion overview with diagnostic snapshot",
        imagePath: "/images/projects/MediSync-BD/landing-page.png",
      },
      {
        name: "Health Dashboard (Dark)",
        viewport: "Desktop",
        note: "AI weekly health summary, lifestyle score, vitals & active care overview",
        imagePath: "/images/projects/MediSync-BD/dashboard-dark.png",
      },
      {
        name: "Vitals & Health Tracking",
        viewport: "Desktop",
        note: "Blood pressure, blood sugar, BMI & lifestyle score trend charts",
        imagePath: "/images/projects/MediSync-BD/health-tracking.png",
      },
      {
        name: "Medicines & Dosage",
        viewport: "Desktop",
        note: "Active prescriptions, dosage schedules & estimated monthly cost",
        imagePath: "/images/projects/MediSync-BD/medicines-schedule.png",
      },
      {
        name: "Blood Donor Search",
        viewport: "Desktop",
        note: "Urgent blood donor directory filtered by blood group, district & upazila",
        imagePath: "/images/projects/MediSync-BD/blood-donor-search.png",
      },
      {
        name: "AI Health Assistant",
        viewport: "Mobile",
        note: "Bilingual (English & Bangla) AI health chat with emergency contact triage",
        imagePath: "/images/projects/MediSync-BD/ai-assistant.png",
      },
    ],
  },
  {
    slug: "wildfire-prediction-app",
    fileName: "wildfire-prediction-app.tsx",
    figmaFileName: "Wildfire-GIS.fig",
    title: "Wildfire Prediction App",
    tagline:
      "Live machine learning web application from my university thesis predicting wildfire risk using Random Forest & Google Earth Engine.",
    category: "AI/ML",
    year: "2025",
    featured: true,
    accentColor: "#E06C75",
    githubUrl: "https://github.com/KaziShahHamza/wildfire-prediction-app",
    stack: [
      "Python",
      "Streamlit",
      "scikit-learn",
      "Machine Learning",
      "Google Earth Engine",
      "geemap",
      "Pandas",
      "NumPy",
      "Google Colab",
      "REST APIs",
    ],
    problemStatement:
      "Wildfire research models often remain trapped inside static Jupyter/Colab notebooks, making it difficult for non-technical stakeholders to test environmental inputs or visualize geospatial fire risk interactively.",
    motivation:
      "Created as the live deployment companion to my undergraduate CSE thesis (Wildfire_Prediciton_Research), turning trained satellite & meteorological models into an accessible geospatial web tool.",
    targetUsers: [
      "Environmental researchers evaluating wildfire risk indices from remote sensing inputs",
      "Academic reviewers testing thesis model predictions interactively",
      "GIS learners exploring Google Earth Engine + scikit-learn deployment pipelines",
    ],
    highlights: [
      "Serializes trained Random Forest classifier (wildfire_rf_model.pkl) and feature scaler (scaler.pkl) via joblib",
      "Integrates geemap and Google Earth Engine API for live geospatial map rendering",
      "Interactive Streamlit interface for environmental parameter inference and risk probability output",
      "Bridges Google Colab thesis experimentation directly into a reproducible Python web app",
    ],
    architecture: [
      {
        layer: "Interactive UI",
        label: "Streamlit Web Interface",
        detail: "Parameter sliders, location input, risk gauge & interactive geemap canvas",
      },
      {
        layer: "Geospatial Data",
        label: "Google Earth Engine + geemap",
        detail: "Satellite imagery & environmental feature extraction for target coordinates",
      },
      {
        layer: "ML Inference",
        label: "scikit-learn Random Forest + StandardScaler",
        detail: "Pre-trained .pkl artifacts loaded via joblib for low-latency risk classification",
      },
    ],
    figmaPreviewScreens: [
      {
        name: "Geospatial Risk Map",
        viewport: "Desktop",
        note: "Interactive Earth Engine map overlay with fire-risk probability zones",
      },
      {
        name: "Feature Input Panel",
        viewport: "UI",
        note: "Meteorological & vegetation index controls feeding the RF pipeline",
      },
    ],
  },
  {
    slug: "Seven-Wear-BD",
    fileName: "Seven-Wear-BD.tsx",
    figmaFileName: "SevenWear-MinimalLuxe.fig",
    title: "SEVEN WEAR BD",
    tagline:
      "Minimalist e-commerce storefront & operations platform for Bangladesh with 64-district Cash on Delivery and live order tracking.",
    category: "E-Commerce",
    year: "2026",
    featured: true,
    accentColor: "#E5C07B",
    githubUrl: "https://github.com/KaziShahHamza/Seven-Wear-BD",
    liveUrl: "https://sevenwear.live",
    figmaUrl:
      "https://www.figma.com/design/aKSMBxO1tECV6skImUilSm/Shokh?node-id=0-1&t=ghO8JugReTdcYFP3-1",
    stack: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Node.js",
      "Express",
      "MongoDB",
      "REST APIs",
      "JWT & OAuth",
      "Figma",
      "Vercel",
      "Render",
    ],
    problemStatement:
      "Local hobby and lifestyle brands in Bangladesh often rely on messy Facebook Messenger DMs for orders, leading to lost tracking info, manual delivery errors across 64 districts, and inconsistent brand presentation.",
    motivation:
      "Designed Figma-first across 21 Desktop & Mobile screens with a Minimal Luxe identity, delivering frictionless guest/account COD checkout and a real-time Admin Order Manager.",
    targetUsers: [
      "Online shoppers across all 64 districts of Bangladesh preferring Cash on Delivery",
      "Store operators managing inventory, pricing, and live courier order statuses",
      "Mobile-first buyers browsing Watches, Glasses, T-Shirts, and Gift items",
    ],
    highlights: [
      "21 Figma-first responsive screens (1440px Desktop & 390px Mobile) built with the Minimal Luxe design system",
      "Guest & authenticated checkout tailored for all 64 districts of Bangladesh with Cash on Delivery",
      "Real-time public order tracking (/track-order) synced with Admin Panel status transitions",
      "Live production deployment at sevenwear.live with dedicated health-checked API",
    ],
    architecture: [
      {
        layer: "Storefront",
        label: "Next.js + TypeScript + Tailwind CSS",
        detail: "SEO-friendly catalog, product detail pages, guest/account checkout & order tracker",
      },
      {
        layer: "Admin Operations",
        label: "Protected Admin Panel (/admin)",
        detail: "Product CRUD, inventory control, order lifecycle management & revenue overview",
      },
      {
        layer: "Backend API",
        label: "REST API (api.sevenwear.live)",
        detail: "Order validation, 64-district shipping rules, status webhooks & health monitoring",
      },
      {
        layer: "Design System",
        label: "Figma Minimal Luxe Tokens",
        detail: "Cool Porcelain (#F8F9FA), Charcoal (#1F1F1F), Brushed Gold (#C8A96B)",
      },
    ],
    figmaPreviewScreens: [
      {
        name: "01 Landing Page",
        viewport: "Desktop",
        note: "Minimal Luxe hero, featured drops & brand story",
        imagePath: "/images/projects/Seven-Wear-BD/landing-desktop.png",
      },
      {
        name: "02 Storefront Catalog",
        viewport: "Desktop",
        note: "Minimalist watches, glasses, t-shirts & gifts collection",
        imagePath: "/images/projects/Seven-Wear-BD/catalog-desktop.png",
      },
      {
        name: "03 Product Detail",
        viewport: "Desktop",
        note: "Royal Oud & Amber Eau de Parfum product view & COD checkout",
        imagePath: "/images/projects/Seven-Wear-BD/product-detail.png",
      },
      {
        name: "04 Admin Panel",
        viewport: "Desktop",
        note: "Order fulfillment table, inventory & live status updates",
        imagePath: "/images/projects/Seven-Wear-BD/admin-panel.png",
      },
      {
        name: "05 Mobile Landing",
        viewport: "Mobile",
        note: "390px mobile-first storefront layout for shoppers across Bangladesh",
        imagePath: "/images/projects/Seven-Wear-BD/landing-mobile.png",
      },
    ],
  },
  {
    slug: "RecipeBook-JavaFX",
    fileName: "RecipeBook-JavaFX.tsx",
    figmaFileName: "RecipeBook-Desktop.fig",
    title: "RecipeBook - JavaFX Desktop App",
    tagline:
      "Personal and social desktop recipe management application built with Java 17, JavaFX, FXML, and MySQL.",
    category: "Desktop",
    year: "2025",
    featured: false,
    accentColor: "#98C379",
    githubUrl: "https://github.com/KaziShahHamza/RecipeBook-JavaFX",
    stack: [
      "Java 17",
      "JavaFX",
      "FXML",
      "MySQL",
      "MySQL Workbench",
      "JDBC",
      "Plain CSS",
      "Apache NetBeans",
    ],
    problemStatement:
      "Home cooks and students often save recipes across scattered bookmarks and screenshots without structured filtering by budget, difficulty, or community favorites.",
    motivation:
      "Engineered to apply object-oriented design, MVC separation with FXML controllers, and relational SQL schema design in a responsive native desktop experience.",
    targetUsers: [
      "Students and home cooks looking for budget-friendly, difficulty-filtered recipes",
      "Users who want to publish personal recipes and bookmark community favorites",
    ],
    highlights: [
      "User Sign Up & Login with hashed password authentication backed by MySQL",
      "Full recipe CRUD (Add, Edit, Delete) with local image asset mapping",
      "Social-style Love count and Save/Unsave toggles across normalized SQL tables (users, recipes, saved_recipes, loves)",
      "Multi-criteria filtering by category, budget, and difficulty level",
    ],
    architecture: [
      {
        layer: "Desktop Views",
        label: "JavaFX + FXML + Custom CSS",
        detail: "Interactive recipe cards, auth screens, filter toolbar & saved recipes view",
      },
      {
        layer: "Controllers & Models",
        label: "Java 17 OOP Layer",
        detail: "Session management, password hashing, card rendering & filter logic",
      },
      {
        layer: "Relational Database",
        label: "MySQL + JDBC (DBUtil)",
        detail: "Normalized tables: users, recipes, saved_recipes, and loves",
      },
    ],
    figmaPreviewScreens: [
      {
        name: "Recipe Feed Cards",
        viewport: "Desktop",
        note: "Dish cards with category badges, Love counter & Save toggle",
      },
      {
        name: "Filter & Editor View",
        viewport: "UI",
        note: "Budget, difficulty, and category filters + Add/Edit recipe form",
      },
    ],
  },
  {
    slug: "Mridha-Lighting-Palace",
    fileName: "Mridha-Lighting-Palace.tsx",
    figmaFileName: "Mridha-Lighting.fig",
    title: "Mridha Lighting Palace",
    tagline:
      "Production client website for Mridha Lighting Palace built with React 19, Vite, and handcrafted plain CSS.",
    category: "Client Work",
    year: "2026",
    featured: false,
    accentColor: "#C678DD",
    githubUrl: "https://github.com/KaziShahHamza/Mridha-Lighting-Palace",
    liveUrl: "https://mlpbd.com",
    stack: [
      "React 19",
      "Vite",
      "React Router",
      "Plain CSS",
      "JavaScript",
      "Git & GitHub",
      "Vercel",
    ],
    problemStatement:
      "A growing lighting showroom business in Bangladesh needed a fast, clean, mobile-friendly digital storefront and catalog at mlpbd.com without heavy UI framework bloat.",
    motivation:
      "Delivered as a real client engagement—handcrafted with pure CSS architecture and React 19 + Vite for instant page loads, crisp product showcases, and responsive showroom browsing.",
    targetUsers: [
      "Homeowners, interior designers, and commercial buyers browsing lighting fixtures in Bangladesh",
      "Showroom staff sharing direct product catalog links with customers on mobile",
    ],
    highlights: [
      "Live production client website deployed at mlpbd.com",
      "100% handcrafted plain CSS styling with zero external CSS framework overhead",
      "Fast client-side navigation powered by React 19, React Router 7, and Vite",
      "Responsive layout tailored for both desktop catalog viewing and mobile showroom inquiries",
    ],
    architecture: [
      {
        layer: "UI & Styling",
        label: "Handcrafted Plain CSS",
        detail: "Custom responsive grids, typography, and brand palette without CSS frameworks",
      },
      {
        layer: "Frontend SPA",
        label: "React 19 + React Router 7",
        detail: "Modular product showcase sections, smooth client-side navigation & showroom info",
      },
      {
        layer: "Build & Hosting",
        label: "Vite 8 Production Bundle",
        detail: "Optimized static assets deployed live on custom domain mlpbd.com",
      },
    ],
    figmaPreviewScreens: [
      {
        name: "Showroom Landing",
        viewport: "Desktop",
        note: "Hero showcase and lighting collection highlights at mlpbd.com",
        imagePath: "/images/projects/Mridha-Lighting-Palace/home-landing.png",
      },
      {
        name: "Product Catalog",
        viewport: "Desktop",
        note: "Filterable 42-product lighting catalog across 6 categories",
        imagePath: "/images/projects/Mridha-Lighting-Palace/products-catalog.png",
      },
      {
        name: "Product Detail",
        viewport: "Desktop",
        note: "Technical specifications, finish options & quote request flow",
        imagePath: "/images/projects/Mridha-Lighting-Palace/product-detail.png",
      },
      {
        name: "About MLP",
        viewport: "Desktop",
        note: "Brand story, design philosophy & architectural lighting approach",
        imagePath: "/images/projects/Mridha-Lighting-Palace/about-page.png",
      },
      {
        name: "Contact & Inquiry",
        viewport: "Desktop",
        note: "Direct inquiry form, warehouse & showroom locations in Dhaka",
        imagePath: "/images/projects/Mridha-Lighting-Palace/contact-inquiry.png",
      },
    ],
  },
];

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return PROJECTS.find((p) => p.slug.toLowerCase() === slug.toLowerCase());
}
