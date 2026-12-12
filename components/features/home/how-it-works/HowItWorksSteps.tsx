"use client";

import { useTranslation } from "react-i18next";
import { howItWorksSteps } from "@/constant/how-it-works";

import { HowItWorksStep } from "./HowItWorksStep";

export function HowItWorksSteps() {
  const { t } = useTranslation();
  const processImages = [
    "/images/gemini-fragile-packing.jpg",
    "/images/gemini-sofa-furniture-protection.jpg",
    "/images/gemini-movers-carrying-mattress.jpg",
    "/images/gemini-professional-sofa-team.jpg",
  ];
  return (
    <div className="process-grid mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {howItWorksSteps.map((step, index) => (
          <HowItWorksStep
            key={step.number}
            number={step.number}
            title={t(`howItWorks.steps.${step.key}.title`)}
            description={t(`howItWorks.steps.${step.key}.description`)}
            image={processImages[index]}
          />
        ))}
    </div>
  );
}
