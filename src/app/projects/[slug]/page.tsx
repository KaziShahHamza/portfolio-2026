export default async function ProjectCaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return (
    <main className="p-8 font-mono">
      <h1 className="text-2xl font-bold text-[var(--text-primary)]">
        {slug}.tsx
      </h1>
      <p className="mt-2 text-[var(--text-secondary)]">
        Case study view for {slug}.
      </p>
    </main>
  );
}
