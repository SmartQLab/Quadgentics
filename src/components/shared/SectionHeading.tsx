import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  id?: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  align?: "split" | "stack";
  as?: "h1" | "h2";
  className?: string;
}

/**
 * Section heading. `split` puts the title left and description right on
 * large screens; `stack` keeps them in one column.
 */
export function SectionHeading({ id, title, description, align = "stack", as: Tag = "h2", className }: SectionHeadingProps) {
  return (
    <div
      className={cn(
        align === "split" ? "grid gap-5 lg:grid-cols-12 lg:items-end lg:gap-12" : "max-w-3xl",
        className,
      )}
    >
      <Tag id={id} className={cn("text-headline font-semibold text-balance", align === "split" && "lg:col-span-7")}>
        {title}
      </Tag>
      {description && (
        <p className={cn("text-lead text-pretty", align === "split" ? "lg:col-span-5 lg:pb-1" : "mt-5")}>{description}</p>
      )}
    </div>
  );
}
