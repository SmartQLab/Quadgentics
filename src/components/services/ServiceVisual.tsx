import { BrowserPanel, ChatPanel, DesignPanel, ErpPanel, SaasPanel } from "@/components/visuals/Panels";
import type { ProductVisualKind } from "@/types/content";
import { cn } from "@/lib/utils";

/**
 * Illustrative interface fragment for a service (the same set used in the
 * home hero). Not a screenshot of client work; replace with approved project
 * screenshots once available.
 */
const panels: Record<ProductVisualKind, (p: { className?: string }) => React.JSX.Element> = {
  workflow: ChatPanel,
  brain: ChatPanel,
  docs: BrowserPanel,
  sales: ErpPanel,
  people: ErpPanel,
  insights: SaasPanel,
  vision: DesignPanel,
};

interface ServiceVisualProps {
  kind: ProductVisualKind;
  tone?: "light" | "dark";
  className?: string;
}

export function ServiceVisual({ kind, tone = "light", className }: ServiceVisualProps) {
  const Panel = panels[kind] ?? ChatPanel; // fallback if CMS content omits the illustration
  return (
    <div
      aria-hidden
      className={cn(
        "flex aspect-[16/10] items-center justify-center rounded-xl p-5 sm:p-8",
        tone === "dark" ? "bg-white/[0.06] ring-1 ring-ink-line" : "bg-mist",
        className,
      )}
    >
      <Panel className="h-full w-full max-w-md [animation:none]" />
    </div>
  );
}
