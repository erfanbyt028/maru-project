import { Container } from "@/components/Container";

export function PageHeader({
  kicker,
  title,
  description,
}: {
  kicker: string;
  title: string;
  description: string;
}) {
  return (
    <header className="border-b border-stone/30 bg-white/70 dark:border-white/10 dark:bg-white/[0.03]">
      <Container className="py-12 md:py-16">
        <p className="text-sm font-medium text-bronze-deep dark:text-bronze-light">{kicker}</p>
        <h1 className="mt-3 max-w-3xl text-4xl font-semibold tracking-tight text-navy dark:text-ivory md:text-5xl">
          {title}
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-8 text-muted dark:text-stone md:text-lg">{description}</p>
      </Container>
    </header>
  );
}

export function SectionHeading({
  kicker,
  title,
  description,
}: {
  kicker: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="max-w-2xl">
      <p className="text-sm font-medium text-bronze-deep dark:text-bronze-light">{kicker}</p>
      <h2 className="mt-2 text-3xl font-semibold tracking-tight text-navy dark:text-ivory md:text-4xl">{title}</h2>
      {description ? (
        <p className="mt-4 text-base leading-8 text-muted dark:text-stone">{description}</p>
      ) : null}
    </div>
  );
}
