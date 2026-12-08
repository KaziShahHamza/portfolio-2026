import { getProjectBySlug } from "@/data/projects";

export interface RouteMeta {
  fileName: string;
  breadcrumbSegments: string[];
  symbolName: string;
  language: string;
}

export const PRIMARY_TABS = [
  { href: "/", fileName: "Home.tsx", badge: "TS" },
  { href: "/projects", fileName: "Projects.tsx", badge: "TS" },
  { href: "/about", fileName: "About.tsx", badge: "TS" },
  { href: "/contact", fileName: "Contact.tsx", badge: "TS" },
] as const;

export function getRouteMeta(pathname: string): RouteMeta {
  if (pathname === "/") {
    return {
      fileName: "Home.tsx",
      breadcrumbSegments: ["src", "pages"],
      symbolName: "PortfolioWorkbench",
      language: "TypeScript JSX",
    };
  }
  if (pathname === "/projects") {
    return {
      fileName: "Projects.tsx",
      breadcrumbSegments: ["src", "pages"],
      symbolName: "CuratedProjects",
      language: "TypeScript JSX",
    };
  }
  if (pathname.startsWith("/projects/")) {
    const slug = pathname.replace("/projects/", "").split("/")[0];
    const project = getProjectBySlug(slug);
    return {
      fileName: project ? project.fileName : `${slug}.tsx`,
      breadcrumbSegments: ["src", "projects"],
      symbolName: "CaseStudyInspector",
      language: "TypeScript JSX",
    };
  }
  if (pathname === "/about") {
    return {
      fileName: "About.tsx",
      breadcrumbSegments: ["src", "pages"],
      symbolName: "DeveloperProfile",
      language: "TypeScript JSX",
    };
  }
  if (pathname === "/contact") {
    return {
      fileName: "Contact.tsx",
      breadcrumbSegments: ["src", "pages"],
      symbolName: "ContactTerminal",
      language: "TypeScript JSX",
    };
  }
  return {
    fileName: "NotFound.tsx",
    breadcrumbSegments: ["src", "app"],
    symbolName: "NotFound",
    language: "TypeScript JSX",
  };
}
