import { Container } from "./Container";

interface PageHeroProps {
  title: React.ReactNode;
  description?: React.ReactNode;
  children?: React.ReactNode;
}

/** Hero for inner pages. */
export function PageHero({ title, description, children }: PageHeroProps) {
  return (
    <section className="hero-pad border-b border-line bg-paper">
      <Container>
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-12">
          <h1 className="text-display font-semibold text-balance lg:col-span-7">{title}</h1>
          {description && <p className="max-w-[60ch] text-lead text-muted text-pretty lg:col-span-5 lg:pb-2">{description}</p>}
        </div>
        {children && <div className="mt-10">{children}</div>}
      </Container>
    </section>
  );
}
