"use client";

import { useTranslation } from "react-i18next";

export function ServicesHeader() {
  const { t } = useTranslation();
  return (
    <div className="service-heading relative isolate mx-auto max-w-4xl px-2 pb-1 text-center">
      <span className="service-heading-ghost" aria-hidden="true">
        {t("services.badge")}
      </span>
      <div className="relative z-10">
        <span className="section-kicker">{t("services.badge")}</span>
        <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-[42px]">
          {t("services.title")}
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-white/60 sm:text-base">
          {t("services.description")}
        </p>
      </div>
    </div>
  );
}
