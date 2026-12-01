import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { education, experience, skills } from "@/content/site";

export function Timeline() {
  return (
    <ol className="relative border-l-2 border-border pl-6 sm:pl-8">
      {experience.map((r) => (
        <Role key={r.role} r={r} />
      ))}
    </ol>
  );
}

function Role({ r }: { r: (typeof experience)[number] }) {
  const [open, setOpen] = useState(false);
  const id = `role-${r.role.replace(/\W+/g, "-")}`;
  return (
    <li className="relative pb-12 last:pb-0">
      <span className="absolute -left-[33px] top-1.5 size-4 rounded-full border-4 border-background bg-primary sm:-left-[41px]" aria-hidden />
      <p className="text-sm font-medium text-primary">{r.period}</p>
      <h3 className="mt-1 font-display text-2xl font-semibold tracking-tight">{r.role}</h3>
      <p className="text-muted-foreground">{r.org}</p>
      <p className="mt-3 max-w-3xl leading-relaxed">{r.summary}</p>
      <ul className="mt-4 max-w-3xl space-y-3">
        {r.highlights.map((h) => (
          <li key={h} className="flex gap-3 leading-relaxed text-muted-foreground">
            <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-primary" aria-hidden />
            {h}
          </li>
        ))}
      </ul>
      <button
        type="button"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen((o) => !o)}
        className="mt-5 inline-flex items-center gap-1.5 rounded-md text-sm font-semibold text-primary"
      >
        {open ? "Show less" : "More about this role"}
        <ChevronDown className={`size-4 transition-transform ${open ? "rotate-180" : ""}`} aria-hidden />
      </button>
      {open && (
        <ul id={id} className="animate-rise mt-4 max-w-3xl space-y-2 rounded-xl bg-muted p-5 text-sm leading-relaxed">
          {r.details.map((d) => (
            <li key={d}>{d}</li>
          ))}
        </ul>
      )}
    </li>
  );
}

export function SkillsEducation() {
  return (
    <div className="grid gap-10 lg:grid-cols-2">
      <div>
        <h2 className="font-display text-2xl font-semibold">Skills</h2>
        <div className="mt-5 space-y-5">
          {skills.map((g) => (
            <div key={g.group}>
              <h3 className="text-sm font-semibold uppercase tracking-widest text-muted-foreground">{g.group}</h3>
              <ul className="mt-2 flex flex-wrap gap-2">
                {g.items.map((s) => (
                  <li key={s} className="rounded-full border border-border bg-card px-3 py-1 text-sm">{s}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
      <div>
        <h2 className="font-display text-2xl font-semibold">Education</h2>
        <ul className="mt-5 divide-y divide-border rounded-xl border border-border bg-card">
          {education.map((e) => (
            <li key={e.name} className="grid grid-cols-[minmax(0,1fr)_auto] gap-4 p-4">
              <div className="min-w-0">
                <p className="font-semibold">{e.name}</p>
                <p className="text-sm text-muted-foreground">
                  {e.org}{e.detail && ` · ${e.detail}`}
                </p>
              </div>
              <p className="shrink-0 text-sm font-medium text-primary">{e.year}</p>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
