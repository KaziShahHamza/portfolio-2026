import type { ArchitectureNode } from "@/data/projects";

interface CaseStudyArchitectureProps {
  nodes: ArchitectureNode[];
  accentColor: string;
}

export function CaseStudyArchitecture({
  nodes,
  accentColor,
}: CaseStudyArchitectureProps) {
  return (
    <section className="space-y-3">
      <div>
        <p className="font-mono text-[11px] font-bold text-[var(--syntax-cyan)]">
          {"// SYSTEM_ARCHITECTURE"}
        </p>
        <h2 className="mt-1 text-xl sm:text-[22px] font-bold text-[var(--text-primary)]">
          System Architecture
        </h2>
      </div>

      <div className="rounded-[10px] border border-[var(--border-subtle)] bg-[var(--bg-editor)] p-5 sm:p-6">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
          {nodes.map((node, idx) => {
            const isLast = idx === nodes.length - 1;
            return (
              <div key={node.layer} className="relative flex flex-col">
                <div
                  className="flex flex-1 flex-col justify-between rounded-[8px] border bg-[var(--bg-backdrop)] p-4"
                  style={{
                    borderColor: isLast ? `${accentColor}99` : "var(--border-strong)",
                  }}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 font-mono text-[10.5px]">
                      <span
                        className="font-bold uppercase tracking-wider"
                        style={{
                          color: isLast ? accentColor : "var(--syntax-blue)",
                        }}
                      >
                        0{idx + 1} · {node.layer}
                      </span>
                      {!isLast && (
                        <span className="hidden xl:inline text-[var(--accent-primary)] font-bold">
                          →
                        </span>
                      )}
                    </div>
                    <h3 className="mt-2 text-sm font-bold text-[var(--text-primary)]">
                      {node.label}
                    </h3>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                    {node.detail}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
