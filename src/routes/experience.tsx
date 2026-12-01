import { createFileRoute } from "@tanstack/react-router";
import { PageHeading, seo } from "@/components/site/Layout";
import { SkillsEducation, Timeline } from "@/components/site/Experience";

export const Route = createFileRoute("/experience")({
  head: () => seo("Experience — Padmasri Srivatsan", "HR business partnering, people analytics and recruitment experience, plus skills and education."),
  component: () => (
    <div className="mx-auto max-w-6xl px-5 py-16">
      <PageHeading eyebrow="Experience" title="Working with leaders and workforce data">
        Six years in HR taught me to turn workforce data into decisions and to deliver change across an organization.
      </PageHeading>
      <div className="mt-12"><Timeline /></div>
      <div className="mt-20"><SkillsEducation /></div>
    </div>
  ),
});
