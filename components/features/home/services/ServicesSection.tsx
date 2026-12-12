"use client";

import { useTranslation } from "react-i18next";
import { services } from "@/constant/servies-section";
import { ServiceCard } from "./ServiceCard";
import { ServicesHeader } from "./ServicesHeader";

export function ServicesSection() {
  const { t } = useTranslation();
  const featuredServices = services.filter(({ key }) =>
    ["homeMoving", "furnitureMoving", "officeRelocation"].includes(key),
  );
  const quickServices = services.filter(({ key }) =>
    ["packing", "assembly", "transportation"].includes(key),
  );
  const homeDetails = t("movingSolutions.home.items", { returnObjects: true }) as string[];
  const officeDetails = t("movingSolutions.office.items", { returnObjects: true }) as string[];

  return (
    <section
      id="services"
      className="service-explorer bg-[#0d0e0f] px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24"
    >
      <div className="mx-auto max-w-7xl">
        <ServicesHeader />
        <p className="service-subline mx-auto mt-4 max-w-3xl text-center text-sm leading-6 text-white/55 sm:text-base">
          <span className="font-semibold text-white">{t("movingSolutions.title")}</span>
          <span className="mx-2 text-primary" aria-hidden="true">•</span>
          {t("movingSolutions.description")}
        </p>

        <div className="service-bento mt-8 grid items-stretch gap-4 md:grid-cols-2 lg:grid-cols-3">
          {featuredServices.map((service) => (
            <ServiceCard
              key={service.key}
              title={t(`services.items.${service.key}.title`)}
              description={t(`services.items.${service.key}.description`)}
              icon={service.icon}
              detailItems={service.key === "homeMoving" ? homeDetails : service.key === "officeRelocation" ? officeDetails : undefined}
              image={
                service.key === "homeMoving"
                  ? "/images/gemini-movers-carrying-mattress.jpg"
                  : service.key === "furnitureMoving"
                    ? "/images/gemini-sofa-furniture-protection.jpg"
                    : "/images/gemini-professional-sofa-team.jpg"
              }
            />
          ))}
        </div>

        <div className="mt-12 sm:mt-14">
          <h3 className="text-xl font-bold tracking-tight text-white sm:text-2xl">
            {t("services.specialtyTitle")}
          </h3>
          <div className="mt-5 grid gap-3 md:grid-cols-3">
            {quickServices.map((service) => (
              <ServiceCard
                key={service.key}
                title={t(`services.items.${service.key}.title`)}
                description={t(`services.items.${service.key}.description`)}
                icon={service.icon}
                compact
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
