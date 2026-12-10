import { LEARNING_RADAR } from "@/data/learning";

export function LearningRadar() {
  return (
    <section id="learning" className="scroll-mt-6 space-y-4">
      <div>
        <p className="font-mono text-[11.5px] font-bold text-[var(--syntax-green)]">
          06 // {LEARNING_RADAR.fileName}
        </p>
        <h2 className="mt-1 text-xl sm:text-[26px] font-bold text-[var(--text-primary)]">
          Learning &amp; Planned to Learn
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {/* Currently Learning */}
        <div className="ide-card rounded-[10px] border border-[var(--border-subtle)] bg-[var(--bg-editor)] p-5 sm:p-6">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-bold text-[var(--syntax-green)]">
              ● Currently Learning
            </h3>
            <span className="font-mono text-[10.5px] text-[var(--text-muted)]">
              active[]
            </span>
          </div>

          <div className="mt-4 space-y-4">
            {LEARNING_RADAR.currentlyLearning.map((topic) => (
              <div
                key={topic.name}
                className="ide-subcard rounded-[7px] border border-[var(--border-subtle)] bg-[var(--bg-backdrop)] p-3.5"
              >
                <div className="flex items-center justify-between font-mono text-xs font-bold text-[var(--text-primary)]">
                  <span>• {topic.name}</span>
                  {topic.progress !== undefined && (
                    <span className="text-[var(--syntax-green)]">
                      {topic.progress}%
                    </span>
                  )}
                </div>
                <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
                  {topic.focus}
                </p>
                {topic.progress !== undefined && (
                  <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-[var(--bg-section-header)]">
                    <div
                      className="h-full rounded-full bg-[var(--syntax-green)]"
                      style={{ width: `${topic.progress}%` }}
                    />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Planned to Learn */}
        <div className="ide-card rounded-[10px] border border-[var(--border-subtle)] bg-[var(--bg-editor)] p-5 sm:p-6">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-bold text-[var(--syntax-blue)]">
              ● Planned to Learn
            </h3>
            <span className="font-mono text-[10.5px] text-[var(--text-muted)]">
              queue[]
            </span>
          </div>

          <div className="mt-4 space-y-4">
            {LEARNING_RADAR.plannedToLearn.map((topic) => (
              <div
                key={topic.name}
                className="ide-subcard rounded-[7px] border border-[var(--border-subtle)] bg-[var(--bg-backdrop)] p-3.5"
              >
                <div className="flex items-center justify-between font-mono text-xs font-bold text-[var(--text-primary)]">
                  <span>• {topic.name}</span>
                  <span className="rounded bg-[var(--syntax-blue)]/12 px-1.5 py-0.5 text-[10px] text-[var(--syntax-blue)]">
                    Queued
                  </span>
                </div>
                <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
                  {topic.focus}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
