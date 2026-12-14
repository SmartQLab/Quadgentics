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
        <h1 className="max-w-4xl text-display font-semibold text-balance">{title}</h1>
        {description && <p className="mt-5 max-w-[62ch] text-lead text-muted text-pretty">{description}</p>}
        {children && <div className="mt-10">{children}</div>}
      </Container>
    </section>
  );
}
