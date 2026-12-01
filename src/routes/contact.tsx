import { createFileRoute } from "@tanstack/react-router";
import { profile } from "@/content/site";
import { PageHeading, seo } from "@/components/site/Layout";
import { ContactCards } from "@/components/site/Contact";

export const Route = createFileRoute("/contact")({
  head: () => seo("Contact — Padmasri Srivatsan", "Get in touch with Padmasri Srivatsan by email, GitHub or LinkedIn."),
  component: () => (
    <div className="mx-auto max-w-6xl px-5 py-16">
      <PageHeading eyebrow="Contact" title="Let’s talk">
        I’m looking for data science, machine learning, and people analytics roles. Email is the best way to reach me.
      </PageHeading>
      <div className="mt-10"><ContactCards /></div>
      {profile.resumeUrl && (
        <a href={profile.resumeUrl} download className="mt-8 inline-block font-semibold text-primary">Download my résumé (PDF)</a>
      )}
    </div>
  ),
});
