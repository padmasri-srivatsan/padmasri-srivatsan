import { Link } from "@tanstack/react-router";
import { ArrowRight, Github } from "lucide-react";
import { additional, featured, type CaseStudy } from "@/content/site";

export function FeaturedCard({ p, index }: { p: CaseStudy; index: number }) {
  return (
    <article
      className="animate-rise group relative flex flex-col rounded-2xl border border-border bg-card p-6 shadow-xs transition-all hover:-translate-y-0.5 hover:border-primary/50 hover:shadow-md sm:p-7"
      style={{ animationDelay: `${index * 80}ms` }}
    >
      <h3 className="font-display text-2xl font-semibold leading-snug tracking-tight">{p.question}</h3>
      <p className="mt-2 text-xs font-semibold uppercase tracking-widest text-primary">{p.title}</p>
      <p className="mt-3 flex-1 leading-relaxed text-muted-foreground">{p.summary}</p>
      <div className="mt-5 rounded-xl bg-accent px-4 py-3">
        <p className="text-xs font-semibold uppercase tracking-widest text-accent-foreground/80">{p.metric.kind}</p>
        <p className="font-display text-3xl font-semibold text-accent-foreground">{p.metric.value}</p>
        <p className="text-sm text-accent-foreground/90">{p.metric.label}</p>
      </div>
      <Link
        to="/projects/$slug"
        params={{ slug: p.slug }}
        className="mt-6 inline-flex items-center gap-1.5 self-start font-semibold text-primary after:absolute after:inset-0 after:rounded-2xl focus-visible:outline-hidden focus-visible:after:ring-3 focus-visible:after:ring-ring"
      >
        Read case study<span className="sr-only">: {p.title}</span> <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
      </Link>
    </article>
  );
}

export function FeaturedGrid() {
  return (
    <div className="grid gap-6 md:grid-cols-2">
      {featured.map((p, i) => (
        <FeaturedCard key={p.slug} p={p} index={i} />
      ))}
    </div>
  );
}

export function AdditionalGrid() {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {additional.map((p) => (
        <article key={p.title} className="flex flex-col rounded-xl border border-border bg-card p-5">
          <h3 className="font-semibold">{p.title}</h3>
          <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{p.summary}</p>
          <a
            href={p.github}
            target="_blank"
            rel="noreferrer"
            className="mt-4 inline-flex items-center gap-1.5 self-start text-sm font-semibold text-primary hover:underline"
          >
            <Github className="size-4" aria-hidden /> View on GitHub
            <span className="sr-only"> ({p.title})</span>
          </a>
        </article>
      ))}
    </div>
  );
}
