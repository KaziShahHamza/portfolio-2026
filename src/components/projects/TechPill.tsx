import type { ComponentType } from "react";
import { Bot, BrainCircuit, Code2, Cpu, Globe, Sparkles, Workflow } from "lucide-react";
import { FaJava } from "react-icons/fa6";
import {
  SiApache,
  SiChartdotjs,
  SiCloudinary,
  SiCplusplus,
  SiCss,
  SiDjango,
  SiDocker,
  SiExpress,
  SiFigma,
  SiFramer,
  SiGit,
  SiGooglecolab,
  SiGoogleearthengine,
  SiGooglegemini,
  SiGraphql,
  SiJavascript,
  SiJsonwebtokens,
  SiLinux,
  SiMdx,
  SiMongodb,
  SiMysql,
  SiNextdotjs,
  SiNodedotjs,
  SiNumpy,
  SiPandas,
  SiPostgresql,
  SiPostman,
  SiPython,
  SiReact,
  SiReactrouter,
  SiRender,
  SiScikitlearn,
  SiSocketdotio,
  SiStreamlit,
  SiTailwindcss,
  SiTypescript,
  SiVercel,
  SiVite,
  SiWordpress,
  SiZod,
} from "react-icons/si";

type IconComponent = ComponentType<{
  className?: string;
  style?: React.CSSProperties;
  "aria-hidden"?: boolean;
}>;

interface TechMeta {
  icon: IconComponent;
  color: string;
}

function getTechMeta(name: string): TechMeta {
  const n = name.toLowerCase();

  if (n.includes("next")) return { icon: SiNextdotjs, color: "var(--text-primary)" };
  if (n.includes("react router")) return { icon: SiReactrouter, color: "#CA4245" };
  if (n.includes("react")) return { icon: SiReact, color: "#61DAFB" };
  if (n.includes("typescript")) return { icon: SiTypescript, color: "#3178C6" };
  if (n.includes("javascript")) return { icon: SiJavascript, color: "#F7DF1E" };
  if (n.includes("tailwind")) return { icon: SiTailwindcss, color: "#06B6D4" };
  if (n.includes("css")) return { icon: SiCss, color: "#264DE4" };
  if (n.includes("vite")) return { icon: SiVite, color: "#646CFF" };
  if (n.includes("framer")) return { icon: SiFramer, color: "#0055FF" };
  if (n.includes("node")) return { icon: SiNodedotjs, color: "#5FA04E" };
  if (n.includes("express")) return { icon: SiExpress, color: "var(--text-secondary)" };
  if (n.includes("django")) return { icon: SiDjango, color: "#44B78B" };
  if (n.includes("python")) return { icon: SiPython, color: "#3776AB" };
  if (n.includes("c++")) return { icon: SiCplusplus, color: "#00599C" };
  if (n.includes("java") || n.includes("fxml"))
    return { icon: FaJava, color: "#ED8B00" };
  if (n.includes("netbeans") || n.includes("apache"))
    return { icon: SiApache, color: "#D22128" };
  if (n.includes("postgres")) return { icon: SiPostgresql, color: "#4169E1" };
  if (n.includes("mongo")) return { icon: SiMongodb, color: "#47A248" };
  if (n.includes("mysql") || n.includes("jdbc") || n === "sql")
    return { icon: SiMysql, color: "#4479A1" };
  if (n.includes("gemini")) return { icon: SiGooglegemini, color: "#8E75B2" };
  if (n.includes("codex") || n.includes("llm"))
    return { icon: Sparkles, color: "#10A37F" };
  if (n.includes("antigravity")) return { icon: Sparkles, color: "#61AFEF" };
  if (n.includes("agentic")) return { icon: Bot, color: "#C678DD" };
  if (n.includes("machine learning") || n.includes("deep learning"))
    return { icon: BrainCircuit, color: "#C678DD" };
  if (n.includes("scikit")) return { icon: SiScikitlearn, color: "#F7931E" };
  if (n.includes("pandas")) return { icon: SiPandas, color: "#8B7CF6" };
  if (n.includes("numpy")) return { icon: SiNumpy, color: "#4DABCF" };
  if (n.includes("streamlit")) return { icon: SiStreamlit, color: "#FF4B4B" };
  if (n.includes("earth") || n.includes("geemap"))
    return { icon: SiGoogleearthengine, color: "#4285F4" };
  if (n.includes("colab")) return { icon: SiGooglecolab, color: "#F9AB00" };
  if (n.includes("chart")) return { icon: SiChartdotjs, color: "#FF6384" };
  if (n.includes("cloudinary")) return { icon: SiCloudinary, color: "#3448C5" };
  if (n.includes("vercel")) return { icon: SiVercel, color: "var(--text-primary)" };
  if (n.includes("render")) return { icon: SiRender, color: "#46E3B7" };
  if (n.includes("postman")) return { icon: SiPostman, color: "#FF6C37" };
  if (n.includes("git")) return { icon: SiGit, color: "#F05032" };
  if (n.includes("linux")) return { icon: SiLinux, color: "#FCC624" };
  if (n.includes("figma")) return { icon: SiFigma, color: "#F24E1E" };
  if (n.includes("docker")) return { icon: SiDocker, color: "#2496ED" };
  if (n.includes("wordpress")) return { icon: SiWordpress, color: "#21759B" };
  if (n.includes("graphql")) return { icon: SiGraphql, color: "#E10098" };
  if (n.includes("jwt") || n.includes("oauth"))
    return { icon: SiJsonwebtokens, color: "#D63AFF" };
  if (n.includes("zod")) return { icon: SiZod, color: "#3E67B1" };
  if (n.includes("mdx")) return { icon: SiMdx, color: "#FCB32C" };
  if (n.includes("rest") || n.includes("api"))
    return { icon: Globe, color: "#56B6C2" };
  if (n.includes("socket")) return { icon: SiSocketdotio, color: "var(--text-primary)" };
  if (n.includes("ci/cd") || n.includes("cicd")) return { icon: Workflow, color: "#98C379" };
  if (n.includes("flag")) return { icon: Cpu, color: "#98C379" };

  return { icon: Code2, color: "#61AFEF" };
}

interface TechPillProps {
  name: string;
  size?: "sm" | "md";
}

export function TechPill({ name, size = "md" }: TechPillProps) {
  const { icon: Icon, color } = getTechMeta(name);

  return (
    <span
      className={`group/pill inline-flex items-center gap-1.5 rounded-[6px] border border-[var(--border-subtle)] bg-[var(--bg-editor)] font-mono font-medium text-[var(--text-primary)] transition-all duration-150 hover:-translate-y-[1px] hover:border-[var(--accent-primary)]/50 hover:bg-[var(--bg-surface-hover)]/70 ${
        size === "sm" ? "px-2.5 py-1 text-[11px]" : "px-3 py-1.5 text-xs"
      }`}
    >
      <Icon
        className={`shrink-0 transition-transform duration-150 group-hover/pill:scale-110 ${
          size === "sm" ? "h-3.5 w-3.5" : "h-4 w-4"
        }`}
        style={{ color }}
        aria-hidden={true}
      />
      <span>{name}</span>
    </span>
  );
}
