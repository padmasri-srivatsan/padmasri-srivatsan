import { Link } from "@tanstack/react-router";
import { Github, Linkedin, Mail } from "lucide-react";
import type { ReactNode } from "react";
import { profile } from "@/content/site";

const nav = [
  { to: "/projects", label: "Projects" },
  { to: "/experience", label: "Experience" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
] as const;

export function SocialLinks({ className = "" }: { className?: string }) {
  const cls =
    "inline-flex items-center gap-2 rounded-md px-2 py-1.5 text-sm font-medium text-foreground transition-colors hover:text-primary";
  return (
    <div className={`flex flex-wrap items-center gap-2 ${className}`}>
      <a href={profile.github} target="_blank" rel="noreferrer" className={cls}>
        <Github className="size-4" aria-hidden /> GitHub
      </a>
      <a href={profile.linkedin} target="_blank" rel="noreferrer" className={cls}>
        <Linkedin className="size-4" aria-hidden /> LinkedIn
      </a>
    </div>
  );
}

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-6 gap-y-2 px-5 py-3">
        <Link to="/" className="inline-flex min-w-0 items-center gap-3 font-display text-lg font-semibold">
          <img src={profile.logo.src} alt={profile.logo.alt} className="size-10 shrink-0 object-contain" width={40} height={40} />
          <span>{profile.name}</span>
        </Link>
        <nav aria-label="Main" className="-mx-2 flex flex-wrap gap-1">
          {nav.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              className="rounded-md px-2.5 py-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
              activeProps={{ className: "text-primary" }}
            >
              {n.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="mt-24 bg-navy text-navy-foreground">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-10 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm opacity-80">© {profile.name}</p>
        <div className="flex flex-wrap gap-5 text-sm">
          <a className="inline-flex items-center gap-2 hover:underline" href={`mailto:${profile.email}`}>
            <Mail className="size-4" aria-hidden /> {profile.email}
          </a>
          <a className="inline-flex items-center gap-2 hover:underline" href={profile.github} target="_blank" rel="noreferrer">
            <Github className="size-4" aria-hidden /> GitHub
          </a>
          <a className="inline-flex items-center gap-2 hover:underline" href={profile.linkedin} target="_blank" rel="noreferrer">
            <Linkedin className="size-4" aria-hidden /> LinkedIn
          </a>
        </div>
      </div>
    </footer>
  );
}

export function PageHeading({ eyebrow, title, children }: { eyebrow: string; title: string; children?: ReactNode }) {
  return (
    <div className="animate-rise max-w-3xl">
      <p className="text-sm font-semibold uppercase tracking-widest text-primary">{eyebrow}</p>
      <h1 className="mt-3 font-display text-4xl font-semibold tracking-tight sm:text-5xl">{title}</h1>
      {children && <div className="mt-4 text-lg leading-relaxed text-muted-foreground">{children}</div>}
    </div>
  );
}

export function seo(title: string, description: string) {
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  };
}
