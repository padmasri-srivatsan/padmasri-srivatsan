import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ExternalLink, Github } from "lucide-react";
import { featured } from "@/content/site";
import { seo } from "@/components/site/Layout";

export const Route = createFileRoute("/projects/$slug")({
  loader: ({ params }) => {
    const p = featured.find((f) => f.slug === params.slug);
    if (!p) throw notFound();
    return p;
  },
  head: ({ loaderData }) =>
    loaderData
      ? seo(`${loaderData.title} — Padmasri Srivatsan`, loaderData.question)
      : { meta: [{ title: "Project not found" }, { name: "robots", content: "noindex" }] },
  component: CaseStudyPage,
  notFoundComponent: () => (
    <div className="mx-auto max-w-3xl px-5 py-24 text-center">
      <h1 className="font-display text-3xl font-semibold">Project not found</h1>
      <Link to="/projects" className="mt-6 inline-block font-semibold text-primary">Back to projects</Link>
    </div>
  ),
  errorComponent: () => <p className="px-5 py-24 text-center">This case study didn’t load.</p>,
});

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="grid gap-3 border-t border-border py-8 md:grid-cols-[200px_minmax(0,1fr)] md:gap-10">
      <h2 className="text-sm font-semibold uppercase tracking-widest text-primary">{title}</h2>
      <div className="leading-relaxed">{children}</div>
    </section>
  );
}

function List({ items }: { items: string[] }) {
  return (
    <ul className="space-y-3">
      {items.map((i) => (
        <li key={i} className="flex gap-3"><span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-primary" aria-hidden />{i}</li>
      ))}
    </ul>
  );
}

function CaseStudyPage() {
  const p = Route.useLoaderData();
  return (
    <article className="mx-auto max-w-5xl px-5 py-12">
      <Link to="/projects" className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-foreground">
        <ArrowLeft className="size-4" aria-hidden /> All projects
      </Link>
      <header className="animate-rise mt-8">
        <p className="text-sm font-semibold uppercase tracking-widest text-primary">{p.title}</p>
        <h1 className="mt-3 max-w-4xl font-display text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">{p.question}</h1>
        <div className="mt-8 grid gap-6 sm:grid-cols-[auto_minmax(0,1fr)] sm:items-center">
          <div className="rounded-2xl bg-accent px-6 py-4">
            <p className="font-display text-5xl font-semibold text-accent-foreground">{p.metric.value}</p>
            <p className="text-sm text-accent-foreground/90">{p.metric.label}</p>
          </div>
          <div>
            <ul className="flex flex-wrap gap-2">
              {p.tags.map((t) => <li key={t} className="rounded-full border border-border px-3 py-1 text-sm">{t}</li>)}
            </ul>
            <div className="mt-4 flex flex-wrap gap-3">
              <a href={p.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-lg bg-navy px-5 py-2.5 font-semibold text-navy-foreground hover:opacity-90">
                <Github className="size-4" aria-hidden /> View code on GitHub
              </a>
              {p.demoUrl && (
                <a href={p.demoUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-lg border border-border px-5 py-2.5 font-semibold hover:border-primary">
                  <ExternalLink className="size-4" aria-hidden /> Live demo
                </a>
              )}
            </div>
          </div>
        </div>
      </header>

      {p.image && (
        <figure className="mt-10">
          <img src={p.image.src} alt={p.image.alt} className="w-full rounded-xl border border-border" />
          <figcaption className="mt-2 text-sm text-muted-foreground">{p.image.caption}</figcaption>
        </figure>
      )}

      <div className="mt-12">
        <Section title="The problem"><p>{p.problem}</p></Section>
        <Section title="The data"><p>{p.data}</p></Section>
        <Section title="Approach"><List items={p.approach} /></Section>
        {p.diagram && (
          <Section title="How it works">
            <ol className="flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-center" aria-label="From question to cited answer">
              {p.diagram.map((step, i) => (
                <li key={step} className="flex items-center gap-2">
                  <span className={`rounded-lg border px-3 py-2 text-sm font-medium ${i === 0 || i === p.diagram!.length - 1 ? "border-primary bg-accent text-accent-foreground" : "border-border bg-card"}`}>{step}</span>
                  {i < p.diagram!.length - 1 && <span className="text-primary" aria-hidden>→</span>}
                </li>
              ))}
            </ol>
          </Section>
        )}
        <Section title="Evaluation"><List items={p.evaluation} /></Section>
        {p.findings && (
          <Section title="What I found">
            <List items={p.findings.points} />
            {p.findings.table && (
              <div className="mt-6 overflow-x-auto rounded-xl border border-border bg-card">
                <table className="w-full text-left text-sm">
                  <caption className="px-4 pt-3 text-left text-muted-foreground">{p.findings.table.caption}</caption>
                  <thead>
                    <tr className="border-b border-border">
                      {p.findings.table.headers.map((h, i) => (
                        <th key={h} scope="col" className={`px-4 py-3 font-semibold ${i > 0 ? "text-right" : ""}`}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {p.findings.table.rows.map((r) => (
                      <tr key={r[0]} className="border-b border-border last:border-0">
                        {r.map((c, i) =>
                          i === 0 ? <th key={i} scope="row" className="px-4 py-3 font-medium">{c}</th> : <td key={i} className="px-4 py-3 text-right tabular-nums">{c}</td>,
                        )}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
            {p.findings.example && (
              <div className="mt-6 rounded-xl border border-border bg-card p-5">
                <p className="text-xs font-semibold uppercase tracking-widest text-primary">Example query</p>
                <p className="mt-2 font-display text-lg">“{p.findings.example.question}”</p>
                <p className="mt-3 text-sm text-muted-foreground">{p.findings.example.note}</p>
              </div>
            )}
          </Section>
        )}
        {p.limitation && <Section title="Limitation"><p>{p.limitation}</p></Section>}
        <Section title="Informing a decision"><p className="text-lg">{p.decision}</p></Section>
      </div>
    </article>
  );
}
