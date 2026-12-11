"use client";

import { ReactNode } from "react";

interface ScrollToSectionProps {
  targetId: string;
  children: ReactNode;
  className?: string;
  onClick?: () => void;
  ariaLabel?: string;
}

export function ScrollToSection({
  targetId,
  children,
  className,
  onClick,
  ariaLabel,
}: ScrollToSectionProps) {
  const handleClick = () => {
    document.getElementById(targetId)?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });

    onClick?.();
  };

  return (
    <button type="button" onClick={handleClick} className={className} aria-label={ariaLabel}>
      {children}
    </button>
  );
}
