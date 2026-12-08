import {
  Atom,
  BarChart3,
  Bot,
  Box,
  Braces,
  Cloud,
  Code2,
  Coffee,
  Container,
  Cpu,
  Database,
  FileCode2,
  Flame,
  GitBranch,
  Globe,
  KeyRound,
  Layers,
  Leaf,
  MapPin,
  Palette,
  PenTool,
  Server,
  ShieldCheck,
  Sparkles,
  Terminal,
  Triangle,
  Zap,
  type LucideIcon,
} from "lucide-react";

interface TechMeta {
  icon: LucideIcon;
  color: string;
}

function getTechMeta(name: string): TechMeta {
  const n = name.toLowerCase();

  if (n.includes("next")) return { icon: Triangle, color: "#E5E9F0" };
  if (n.includes("react")) return { icon: Atom, color: "#61AFEF" };
  if (n.includes("typescript")) return { icon: FileCode2, color: "#3178C6" };
  if (n.includes("javascript")) return { icon: Braces, color: "#E5C07B" };
  if (n.includes("tailwind") || n.includes("css"))
    return { icon: Palette, color: "#56B6C2" };
  if (n.includes("vite")) return { icon: Zap, color: "#C678DD" };
  if (n.includes("node")) return { icon: Box, color: "#98C379" };
  if (n.includes("express") || n.includes("django") || n.includes("render"))
    return { icon: Server, color: "#98C379" };
  if (n.includes("mongo")) return { icon: Leaf, color: "#98C379" };
  if (n.includes("postgres") || n.includes("mysql") || n.includes("sql") || n.includes("jdbc"))
    return { icon: Database, color: "#61AFEF" };
  if (
    n.includes("gemini") ||
    n.includes("agentic") ||
    n.includes("antigravity") ||
    n.includes("codex") ||
    n.includes("llm") ||
    n.includes("ai")
  )
    return { icon: Sparkles, color: "#C678DD" };
  if (
    n.includes("cloudinary") ||
    n.includes("aws") ||
    n.includes("vercel") ||
    n.includes("hostinger") ||
    n.includes("hosting") ||
    n.includes("colab")
  )
    return { icon: Cloud, color: "#61AFEF" };
  if (n.includes("chart") || n.includes("matplotlib"))
    return { icon: BarChart3, color: "#E06C75" };
  if (n.includes("figma")) return { icon: PenTool, color: "#E06C75" };
  if (n.includes("python")) return { icon: Code2, color: "#E5C07B" };
  if (n.includes("streamlit")) return { icon: Flame, color: "#E06C75" };
  if (n.includes("scikit") || n.includes("pandas") || n.includes("numpy"))
    return { icon: Cpu, color: "#56B6C2" };
  if (n.includes("earth") || n.includes("geemap"))
    return { icon: MapPin, color: "#98C379" };
  if (n.includes("java") || n.includes("fxml") || n.includes("netbeans"))
    return { icon: Coffee, color: "#E06C75" };
  if (n.includes("c++")) return { icon: Cpu, color: "#61AFEF" };
  if (n.includes("docker")) return { icon: Container, color: "#61AFEF" };
  if (n.includes("git")) return { icon: GitBranch, color: "#E06C75" };
  if (n.includes("linux")) return { icon: Terminal, color: "#E5C07B" };
  if (n.includes("postman")) return { icon: Zap, color: "#E5C07B" };
  if (n.includes("jwt") || n.includes("oauth"))
    return { icon: KeyRound, color: "#E5C07B" };
  if (n.includes("zod")) return { icon: ShieldCheck, color: "#61AFEF" };
  if (n.includes("framer")) return { icon: Layers, color: "#C678DD" };
  if (
    n.includes("rest") ||
    n.includes("api") ||
    n.includes("graphql") ||
    n.includes("wordpress") ||
    n.includes("domain")
  )
    return { icon: Globe, color: "#56B6C2" };
  if (n.includes("mdx") || n.includes("flag"))
    return { icon: Bot, color: "#98C379" };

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
      className={`inline-flex items-center gap-1.5 rounded-[6px] border border-[var(--border-strong)] bg-[var(--bg-backdrop)] font-mono font-semibold text-[var(--text-primary)] ${
        size === "sm" ? "px-2 py-0.5 text-[10.5px]" : "px-2.5 py-1 text-[11.5px]"
      }`}
    >
      <Icon
        className={size === "sm" ? "h-3 w-3 shrink-0" : "h-3.5 w-3.5 shrink-0"}
        style={{ color }}
        aria-hidden="true"
      />
      <span>{name}</span>
    </span>
  );
}
