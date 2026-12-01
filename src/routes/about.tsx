import { createFileRoute, Link } from "@tanstack/react-router";
import { about } from "@/content/site";
import { PageHeading, seo } from "@/components/site/Layout";
import { SkillsEducation } from "@/components/site/Experience";

export const Route = createFileRoute("/about")({
  head: () => seo("About — Padmasri Srivatsan", "How my background in people analytics shapes my approach to data science."),
  component: () => (
    <div className="mx-auto max-w-6xl px-5 py-16">
      <PageHeading eyebrow="About" title="I start with the decision">
        How working with leaders shapes the way I frame problems and communicate findings.
      </PageHeading>
      <div className="mt-8 max-w-3xl space-y-5 text-lg leading-relaxed">
        {about.map((p) => <p key={p}>{p}</p>)}
      </div>
      <Link to="/experience" className="mt-6 inline-block font-semibold text-primary">See my experience timeline →</Link>
      <div className="mt-16"><SkillsEducation /></div>
    </div>
  ),
});
