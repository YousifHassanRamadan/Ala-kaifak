"use client";
import { quoteBenefits } from "@/constant/quote-setion";
import { CheckCircle2 } from "lucide-react";
import { useTranslation } from "react-i18next";

export function QuoteInfo() {
  const { t } = useTranslation();
  return (
    <div className="quote-intro px-6 pb-2 pt-7 text-center sm:px-10 sm:pt-9">
      <div className="mx-auto max-w-3xl">
        <h2 className="text-2xl font-bold leading-[1.15] tracking-tight sm:text-3xl">
          {t("quote.info.title")}
        </h2>

        <p className="mx-auto mt-2 max-w-2xl text-sm leading-6 text-muted-foreground sm:text-base">
          {t("quote.info.description")}
        </p>

        <ul className="mx-auto mt-5 flex max-w-4xl flex-wrap justify-center gap-x-7 gap-y-2">
          {quoteBenefits.map((benefit) => (
            <li
              key={benefit}
              className="flex items-center gap-2 text-xs font-medium text-muted-foreground sm:text-sm"
            >
              <CheckCircle2
                className="h-4 w-4 shrink-0 text-brand-orange"
                strokeWidth={2}
              />

              <span>{t(benefit)}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
