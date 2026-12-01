import { Github, Linkedin, Mail } from "lucide-react";
import { profile } from "@/content/site";

export function ContactCards() {
  const items = [
    { icon: Mail, label: "Email", value: profile.email, href: `mailto:${profile.email}`, ext: false },
    { icon: Github, label: "GitHub", value: "padmasri-srivatsan", href: profile.github, ext: true },
    { icon: Linkedin, label: "LinkedIn", value: "in/padmasri-srivatsan", href: profile.linkedin, ext: true },
  ];
  return (
    <ul className="grid gap-4 sm:grid-cols-3">
      {items.map(({ icon: Icon, ...i }) => (
        <li key={i.label}>
          <a
            href={i.href}
            {...(i.ext ? { target: "_blank", rel: "noreferrer" } : {})}
            className="flex h-full flex-col gap-3 rounded-xl border border-border bg-card p-5 transition-colors hover:border-primary/60"
          >
            <Icon className="size-5 text-primary" aria-hidden />
            <span className="text-sm text-muted-foreground">{i.label}</span>
            <span className="break-all font-semibold">{i.value}</span>
          </a>
        </li>
      ))}
    </ul>
  );
}
