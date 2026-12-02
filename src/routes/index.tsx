import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Download } from "lucide-react";
import { profile, peopleAnalytics } from "@/content/site";
import { SocialLinks, seo } from "@/components/site/Layout";
import { AdditionalGrid, FeaturedGrid } from "@/components/site/Projects";
import { ContactCards } from "@/components/site/Contact";

export const Route = createFileRoute("/")({
  head: () => seo(`${profile.name} — Data Scientist`, "Data science, machine learning and people analytics projects by Padmasri Srivatsan."),
  component: Index,
});

function Index() {
  return (
    <>
      <section className="mx-auto max-w-6xl px-5 pb-8 pt-10 sm:pb-10 sm:pt-14">
        <div className="animate-rise max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-widest text-primary">{profile.title}</p>
          <h1 className="mt-3 font-display text-5xl font-semibold leading-[1.05] tracking-tight sm:text-6xl">{profile.name}</h1>
           <div className="mt-5 space-y-4 text-lg leading-relaxed text-muted-foreground sm:text-xl">
             {profile.intro.split("\n\n").map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
           </div>
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <Link to="/projects" className="inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3 font-semibold text-primary-foreground shadow-sm transition-colors hover:bg-primary/90">
              Explore Projects <ArrowRight className="size-4" aria-hidden />
            </Link>
            {profile.resumeUrl && (
              <a href={profile.resumeUrl} download className="inline-flex items-center gap-2 rounded-lg border border-foreground/20 px-6 py-3 font-semibold transition-colors hover:border-primary hover:text-primary">
                <Download className="size-4" aria-hidden /> Download Résumé
              </a>
            )}
          </div>
          <SocialLinks className="-ml-2 mt-4" />
        </div>
      </section>

      <section aria-labelledby="featured" className="mx-auto max-w-6xl px-5 pb-12 pt-4">
        <h2 id="featured" className="font-display text-3xl font-semibold tracking-tight">Featured projects</h2>
        <p className="mt-2 text-muted-foreground">Each one starts with a question and ends with what the answer could change.</p>
        <div className="mt-6"><FeaturedGrid /></div>
      </section>

      <section aria-labelledby="more" className="mx-auto max-w-6xl px-5 py-12">
        <h2 id="more" className="font-display text-2xl font-semibold tracking-tight">More projects</h2>
        <div className="mt-6"><AdditionalGrid /></div>
      </section>

      <section aria-labelledby="about-h" className="mx-auto max-w-6xl px-5 py-12">
        <div className="rounded-2xl bg-navy p-8 text-navy-foreground sm:p-12">
          <h2 id="about-h" className="font-display text-3xl font-semibold">{peopleAnalytics.heading}</h2>
          <p className="mt-4 max-w-3xl text-lg leading-relaxed opacity-90">{peopleAnalytics.body}</p>
          <div className="mt-6 flex flex-wrap gap-5 font-semibold">
            <Link to="/about" className="underline-offset-4 hover:underline">More about me →</Link>
            <Link to="/experience" className="underline-offset-4 hover:underline">See details on the Experience page →</Link>
          </div>
        </div>
      </section>

      <section aria-labelledby="contact-h" className="mx-auto max-w-6xl px-5 py-12">
        <h2 id="contact-h" className="font-display text-3xl font-semibold tracking-tight">Let’s talk</h2>
        <p className="mt-2 text-muted-foreground">I’m open to data science, machine learning, and people analytics roles.</p>
        <div className="mt-6"><ContactCards /></div>
      </section>
    </>
  );
}
