"use client";

import { ArrowDownLeft, ArrowDownRight, ArrowRight } from "lucide-react";
import { useTranslation } from "react-i18next";
import { ScrollToSection } from "../../scroll-to-section/scroll-to-section";
import Image from "next/image";

interface ServiceCardProps {
  title: string;
  description: string;
  icon: React.ElementType;
  detailItems?: string[];
  compact?: boolean;
  image?: string;
}

export function ServiceCard({
  title,
  description,
  icon: Icon,
  detailItems = [],
  compact = false,
  image,
}: ServiceCardProps) {
  const { t, i18n } = useTranslation();
  const isRtl = i18n.dir() === "rtl";
  const Arrow = isRtl ? ArrowDownLeft : ArrowDownRight;

  if (compact) {
    return (
      <ScrollToSection
        targetId="quote"
        ariaLabel={`${t("services.learnMore")}: ${title}`}
        className="service-quick-link group flex min-h-[104px] items-center gap-4 rounded-[18px] border border-white/10 bg-[#202123] p-4 text-start transition-all duration-300 hover:-translate-y-1 hover:border-primary/70 hover:bg-[#292a2c] sm:p-5"
      >
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-primary/40 bg-primary/10 text-primary">
          <Icon className="h-5 w-5" strokeWidth={1.8} />
        </span>
        <span className="min-w-0 flex-1">
          <span className="block font-bold text-white">{title}</span>
          <span className="mt-1 block text-sm leading-5 text-white/60">{description}</span>
        </span>
        <ArrowRight className={`h-4 w-4 shrink-0 text-primary transition-transform group-hover:translate-x-1 ${isRtl ? "rotate-180 group-hover:-translate-x-1" : ""}`} />
      </ScrollToSection>
    );
  }

  return (
    <article className="service-photo-card group relative flex min-h-[350px] flex-col overflow-hidden rounded-[22px] border border-white/10 bg-[#202123] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-white/20 hover:bg-[#252628] hover:shadow-[0_22px_55px_rgba(0,0,0,.28)] sm:min-h-[390px] sm:p-7">
      {image && (
        <>
          <Image
            src={image}
            alt={title}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/55 to-black/20" />
        </>
      )}
      <ScrollToSection
        targetId="quote"
        ariaLabel={`${t("services.learnMore")}: ${title}`}
        className="service-card-arrow absolute z-20 end-5 top-5 flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#191a1b] transition-all duration-300 group-hover:bg-primary"
      >
        <Arrow className="h-4 w-4" />
      </ScrollToSection>
      <span className="relative z-10 mb-6 mt-auto flex h-14 w-14 items-center justify-center rounded-xl bg-transparent text-primary">
        <Icon className="h-7 w-7" strokeWidth={1.8} />
      </span>
      <h3 className="relative z-10 text-[22px] font-bold tracking-tight text-white sm:text-2xl">{title}</h3>
      <p className="relative z-10 mt-2 text-sm leading-6 text-white/70">{description}</p>
      {detailItems.length > 0 && (
        <ul className="service-detail-list relative z-10 mt-4 flex flex-wrap gap-x-2 gap-y-1.5" aria-label={title}>
          {detailItems.map((item) => (
            <li key={item} className="text-[11px] leading-5 text-white/50">{item}</li>
          ))}
        </ul>
      )}
    </article>
  );
}
