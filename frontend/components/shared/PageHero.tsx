interface PageHeroProps {
  title: string
  description: string
}

export function PageHero({ title, description }: PageHeroProps) {
  return (
    <section className="relative overflow-hidden bg-surface">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -right-20 -top-20 size-64 rounded-full bg-primary/5" />
        <div className="absolute -bottom-20 left-1/3 size-48 rounded-full bg-accent/10" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 py-16 sm:py-20 lg:px-8">
        <h1 className="font-display text-h1 font-normal text-primary">
          {title}
        </h1>
        <p className="mt-3 max-w-2xl text-lg text-muted-foreground">
          {description}
        </p>
      </div>
    </section>
  )
}
