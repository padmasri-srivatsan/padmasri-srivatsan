import { createFileRoute } from "@tanstack/react-router";
import { PageHeading, seo } from "@/components/site/Layout";
import { AdditionalGrid, FeaturedGrid } from "@/components/site/Projects";

export const Route = createFileRoute("/projects/")({
  head: () => seo("Projects — Padmasri Srivatsan", "Case studies in uplift modeling, forecasting, NLP and retrieval-augmented generation."),
  component: Projects,
});

function Projects() {
  return (
    <div className="mx-auto max-w-6xl px-5 py-16">
      <PageHeading eyebrow="Projects" title="Questions I’ve worked on">
        For each case study I explain the problem, the data, my approach, how I evaluated it, and how the work could inform a decision.
      </PageHeading>
      <div className="mt-12"><FeaturedGrid /></div>
      <h2 className="mt-16 font-display text-2xl font-semibold">More projects</h2>
      <div className="mt-6"><AdditionalGrid /></div>
    </div>
  );
}
