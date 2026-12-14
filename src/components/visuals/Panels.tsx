import { cn } from "@/lib/utils";

/**
 * Illustrative interface fragments, one per service. They show the KIND of
 * thing we build; they are not screenshots of client work and carry no
 * numbers, client names or results. Pure server-rendered HTML: visible on
 * first paint, no JavaScript, no WebGL.
 */

interface PanelProps {
  className?: string;
  style?: React.CSSProperties;
}

function Frame({ label, className, style, children }: PanelProps & { label: string; children: React.ReactNode }) {
  return (
    <div
      className={cn(
        "hero-panel flex min-w-0 flex-col overflow-hidden rounded-xl border border-line bg-white shadow-[0_1px_0_rgb(16_24_39/0.04),0_12px_32px_-18px_rgb(16_24_39/0.35)]",
        className,
      )}
      style={style}
    >
      <p className="border-b border-line px-3.5 py-2 text-[0.8125rem] font-semibold text-ink">{label}</p>
      <div className="flex min-h-0 flex-1 flex-col p-3.5">{children}</div>
    </div>
  );
}

export function ChatPanel(props: PanelProps) {
  return (
    <Frame label="AI Automation" {...props}>
      <div className="flex flex-1 flex-col gap-2 text-[0.8125rem] leading-snug">
        <p className="flex items-center gap-2 border-b border-line pb-2 text-xs text-muted">
          <span className="flex size-6 items-center justify-center rounded-full bg-[#0b7a3e] text-[0.625rem] font-bold text-white">
            Bot
          </span>
          Order assistant
        </p>
        <p className="max-w-[85%] self-end rounded-2xl rounded-br-sm bg-[#dcf8c6] px-3 py-2 text-ink">
          Hi, is my order ready to ship?
        </p>
        <p className="max-w-[85%] rounded-2xl rounded-bl-sm bg-mist px-3 py-2 text-ink">
          Yes, it left the warehouse today. Want the tracking link?
        </p>
        <p className="max-w-[85%] self-end rounded-2xl rounded-br-sm bg-[#dcf8c6] px-3 py-2 text-ink">Yes please</p>
        <p className="flex items-center gap-1.5 text-xs text-muted">
          <span className="size-1.5 rounded-full bg-accent-strong" aria-hidden /> Bot replied automatically
        </p>
      </div>
    </Frame>
  );
}

export function BrowserPanel(props: PanelProps) {
  return (
    <Frame label="Web Development" {...props}>
      <div className="flex flex-1 flex-col overflow-hidden rounded-md border border-line">
        <div className="flex items-center gap-1.5 border-b border-line bg-mist px-2.5 py-1.5">
          <span className="size-2 rounded-full bg-[#c9c3dd]" />
          <span className="size-2 rounded-full bg-[#c9c3dd]" />
          <span className="size-2 rounded-full bg-[#c9c3dd]" />
          <span className="ml-2 truncate rounded bg-white px-2 py-0.5 text-[0.6875rem] text-muted">yourbusiness.com</span>
        </div>
        <div className="flex flex-1 flex-col gap-2 p-3">
          <span className="font-display text-base leading-tight font-semibold text-ink">Fresh bakes, delivered.</span>
          <span className="h-1.5 w-4/5 rounded bg-line" />
          <span className="h-1.5 w-3/5 rounded bg-line" />
          <span className="mt-auto inline-flex w-fit rounded-full bg-accent-strong px-3 py-1 text-[0.6875rem] font-semibold text-white">
            Order now
          </span>
        </div>
      </div>
    </Frame>
  );
}

const rows: [string, string, "ok" | "low"][] = [
  ["Cotton fabric", "Lahore", "ok"],
  ["Thread spools", "Karachi", "low"],
  ["Packing boxes", "Karachi", "ok"],
];

export function ErpPanel(props: PanelProps) {
  return (
    <Frame label="Custom Software & ERP" {...props}>
      <table className="w-full text-left text-[0.75rem]">
        <thead>
          <tr className="text-muted">
            <th className="pb-1.5 font-medium">Item</th>
            <th className="pb-1.5 font-medium">Warehouse</th>
            <th className="pb-1.5 text-right font-medium">Stock</th>
          </tr>
        </thead>
        <tbody>
          {rows.map(([item, wh, s]) => (
            <tr key={item} className="border-t border-line text-ink">
              <td className="py-1.5 font-medium">{item}</td>
              <td className="py-1.5">{wh}</td>
              <td className="py-1.5 text-right">
                <span
                  className={cn(
                    "rounded-full px-2 py-0.5 text-[0.6875rem] font-semibold",
                    s === "ok" ? "bg-mist text-accent-strong" : "bg-[#fff1e6] text-[#9a3b00]",
                  )}
                >
                  {s === "ok" ? "In stock" : "Reorder"}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </Frame>
  );
}

export function SaasPanel(props: PanelProps) {
  const bars = [38, 52, 46, 64, 58, 76, 70, 88];
  return (
    <Frame label="SaaS Development" {...props}>
      <div className="flex flex-1 gap-3">
        <ul className="hidden w-20 shrink-0 space-y-1.5 text-[0.6875rem] text-muted sm:block">
          <li className="rounded bg-mist px-2 py-1 font-semibold text-accent-strong">Overview</li>
          <li className="px-2 py-1">Customers</li>
          <li className="px-2 py-1">Billing</li>
          <li className="px-2 py-1">Settings</li>
        </ul>
        <div className="flex min-w-0 flex-1 flex-col">
          <p className="text-[0.75rem] font-semibold text-ink">Monthly sign-ups</p>
          <div className="mt-2 flex flex-1 items-end gap-1.5 border-b border-line" style={{ minHeight: 64 }}>
            {bars.map((h, i) => (
              <span
                key={i}
                className={cn("flex-1 rounded-t-sm", i === bars.length - 1 ? "bg-accent-strong" : "bg-[#d9cffb]")}
                style={{ height: `${h}%` }}
              />
            ))}
          </div>
        </div>
      </div>
    </Frame>
  );
}

export function DesignPanel(props: PanelProps) {
  return (
    <Frame label="UI/UX & Design" {...props}>
      <div className="flex flex-1 flex-wrap items-center justify-between gap-x-6 gap-y-3">
        <div className="flex items-baseline gap-3">
          <span className="font-display text-4xl leading-none font-bold text-ink">Aa</span>
          <span className="text-[0.75rem] leading-tight text-muted">
            <span className="block font-semibold text-ink">Heading / Body</span>
            Type scale and colours
          </span>
        </div>
        <div className="flex gap-1.5">
          {["#101827", "#6a2ef0", "#1070ff", "#b9a4ff", "#f4f2fc"].map((c) => (
            <span key={c} className="size-6 rounded-full border border-line" style={{ background: c }} />
          ))}
        </div>
        <div className="flex gap-2 text-[0.6875rem] font-semibold">
          <span className="rounded-full bg-accent-strong px-3 py-1.5 text-white">Primary</span>
          <span className="rounded-full border border-ink/25 px-3 py-1.5 text-ink">Secondary</span>
        </div>
      </div>
    </Frame>
  );
}

/** Hero composition: the five services in one board (three on small screens, to keep the page short). */
export function BuildBoard({ className }: { className?: string }) {
  const i = (n: number) => ({ "--i": n }) as React.CSSProperties;
  return (
    <figure className={cn("relative", className)}>
      <div aria-hidden className="grid gap-3 rounded-2xl bg-mist p-3 sm:grid-cols-2 sm:gap-4 sm:p-5 lg:rounded-3xl">
        <BrowserPanel className="sm:min-h-48" style={i(0)} />
        <ChatPanel className="sm:min-h-48" style={i(1)} />
        <ErpPanel className="hidden sm:flex" style={i(2)} />
        <SaasPanel className="hidden sm:flex" style={i(3)} />
        <DesignPanel className="sm:col-span-2" style={i(4)} />
      </div>
      <figcaption className="mt-3 text-sm text-muted">
        Illustrative examples of what we build, not client screenshots.
      </figcaption>
    </figure>
  );
}
