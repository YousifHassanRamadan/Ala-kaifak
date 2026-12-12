import Image from "next/image";

interface HowItWorksStepProps {
  number: string;
  title: string;
  description: string;
  image: string;
}

export function HowItWorksStep({
  number,
  title,
  description,
  image,
}: HowItWorksStepProps) {
  return (
    <article className="process-step group flex min-h-[330px] flex-col overflow-hidden rounded-[24px] border border-border bg-card shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
      <div className="relative h-36 overflow-hidden">
        <Image
          src={image}
          alt={title}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          className="object-cover transition-transform duration-700 group-hover:scale-[1.05]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/35 to-transparent" />
      </div>
      <div className="process-step-marker relative mb-5 mt-5 flex items-center px-5 sm:px-6">
        <span className="relative z-10 grid size-12 place-items-center rounded-2xl bg-brand-navy font-mono text-sm font-bold text-white shadow-lg transition-transform duration-300 group-hover:rotate-[-6deg] group-hover:scale-105">
          {number}
        </span>
        <span className="ms-3 h-px flex-1 bg-border lg:hidden" />
      </div>

      <div className="px-5 pb-6 sm:px-6">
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
