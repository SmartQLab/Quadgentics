import { ArrowUpRight } from "lucide-react";

import type { TeamMember } from "@/content/team";

function initials(name: string) {
  const parts = name.split(/\s+/);
  return (parts[0]![0]! + (parts.length > 1 ? parts[parts.length - 1]![0]! : "")).toUpperCase();
}

/** The people behind Quadgentics, each linking to their own LinkedIn profile. */
export function TeamList({ members }: { members: TeamMember[] }) {
  if (members.length === 0) return null;
  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {members.map((m) => (
        <li key={m.linkedin}>
          <a
            href={m.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex h-full items-center gap-4 rounded-xl border border-line bg-paper p-4 transition-colors hover:border-accent-strong focus-visible:border-accent-strong"
          >
            <span
              aria-hidden
              className="flex size-12 shrink-0 items-center justify-center rounded-full bg-mist font-display text-lg font-bold text-accent-strong"
            >
              {initials(m.name)}
            </span>
            <span className="min-w-0">
              <span className="block font-semibold text-ink">{m.name}</span>
              <span className="block text-sm text-muted">{m.role ?? "Quadgentics"}</span>
              <span className="mt-1 inline-flex items-center gap-1 text-sm font-semibold text-accent-strong">
                LinkedIn profile
                <ArrowUpRight aria-hidden className="size-3.5" />
                <span className="sr-only">(opens in a new tab)</span>
              </span>
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
}
