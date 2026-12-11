interface HowItWorksStepProps {
  number: string;
  title: string;
  description: string;
}

export function HowItWorksStep({
  number,
  title,
  description,
}: HowItWorksStepProps) {
  return (
    <article className="process-step group flex min-h-[220px] flex-col rounded-[24px] border border-border bg-card p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl sm:p-6">
      <div className="process-step-marker relative mb-8 flex items-center">
        <span className="relative z-10 grid size-12 place-items-center rounded-2xl bg-brand-navy font-mono text-sm font-bold text-white shadow-lg transition-transform duration-300 group-hover:rotate-[-6deg] group-hover:scale-105">
          {number}
        </span>
        <span className="ms-3 h-px flex-1 bg-border lg:hidden" />
      </div>

      <div>
        <h3 className="text-lg font-bold text-brand-navy sm:text-xl">
          {title}
        </h3>

        <p
          className="
            mt-2
            max-w-sm
            text-sm
            leading-6
            text-muted-foreground
          "
        >
          {description}
        </p>
      </div>
    </article>
  );
}
