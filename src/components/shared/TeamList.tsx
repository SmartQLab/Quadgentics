import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

import type { TeamMember } from "@/content/team";

function initials(name: string) {
  const parts = name.split(/\s+/);
  return (parts[0]![0]! + (parts.length > 1 ? parts[parts.length - 1]![0]! : "")).toUpperCase();
}

/** The co-founders, each linking to their own LinkedIn profile. */
export function TeamList({ members }: { members: TeamMember[] }) {
  if (members.length === 0) return null;
  return (
    <ul className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
      {members.map((m) => (
        <li key={m.linkedin} className="flex flex-col">
          <div className="relative aspect-square overflow-hidden rounded-xl bg-mist">
            {m.photo ? (
              <Image
                src={m.photo}
                alt={`${m.name}, ${m.role}`}
                fill
                sizes="(min-width: 1024px) 280px, 45vw"
                className="object-cover"
              />
            ) : (
              <span
                role="img"
                aria-label={`${m.name}, ${m.role}`}
                className="flex size-full items-center justify-center font-display text-5xl font-bold text-accent-strong"
              >
                {initials(m.name)}
              </span>
            )}
          </div>
          <p className="mt-4 font-display text-lg leading-tight font-semibold text-ink">{m.name}</p>
          <p className="mt-1 text-sm text-muted">{m.role}</p>
          <a
            href={m.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 inline-flex min-h-11 w-fit items-center gap-1 text-sm font-semibold text-accent-strong underline-offset-4 hover:underline"
          >
            LinkedIn
            <ArrowUpRight aria-hidden className="size-3.5" />
            <span className="sr-only">profile of {m.name} (opens in a new tab)</span>
          </a>
        </li>
      ))}
    </ul>
  );
}
