"use client";

import { Phone, Menu, MessageCircle } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTrigger,
} from "@/components/ui/sheet";
import { navItems } from "@/constant/links";
import { ScrollToSection } from "../features/scroll-to-section/scroll-to-section";

import logo from "@/assets/alakeifak-logo.png";

import Image from "next/image";
import { useState } from "react";
import { LanguageSwitcher } from "../features/language-switcher/language-switcher";
import { ThemeSwitcher } from "../features/theme-switcher/ThemeSwitcher";
import { useTranslation } from "react-i18next";

const hotLine = "+971 509 100 787";
const phoneNumber = "+971 508 199 942";

export function Header() {
  const { t, i18n } = useTranslation();

  const [open, setOpen] = useState(false);

  const isArabic = i18n.language === "ar";

  return (
    <>
      <header className="site-header sticky top-0 z-50 w-full border-b bg-white/95 backdrop-blur-xl">
        <div className="header-promise hidden md:block">
          <div className="mx-auto flex max-w-[1320px] items-center justify-center gap-8 px-8 py-2 text-[11px] font-semibold sm:gap-12">
            <span>{t("hero.features.service24")}</span>
            <span>{t("hero.features.professionalTeam")}</span>
            <span>{t("hero.features.uaeCoverage")}</span>
          </div>
        </div>
        <div className="mx-auto flex h-[76px] max-w-[1320px] items-center justify-between px-5 lg:px-8">
          {/* Logo */}
          <ScrollToSection
            targetId="home"
            className="flex shrink-0 items-center gap-2"
          >
            <Image
              src={logo}
              alt={t("header.brand.alt")}
              priority
              className="h-auto w-[80px] rounded-xl object-contain sm:w-[100px]"
            />

            <span className="brand-wordmark uppercase">{t("header.brand.name")}</span>
          </ScrollToSection>

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-4 min-[1200px]:flex 2xl:gap-6">
            {navItems.map((item, i) => (
              <ScrollToSection
                key={i}
                targetId={item.href}
                className="
                  relative
                  py-2
                  text-[15px]
                  font-medium
                  text-[#5F6877]
                  transition-colors
                  hover:text-brand-navy
                  after:absolute
                  after:bottom-0
                  after:left-0
                  after:h-[2px]
                  after:w-0
                  after:bg-brand-orange
                  after:transition-all
                  hover:after:w-full
                "
              >
                {t(item.label)}
              </ScrollToSection>
            ))}
          </nav>

          {/* Desktop Right Side */}
          <div className="header-actions flex items-center gap-2 sm:gap-3">
            <a
              href={`tel:${phoneNumber.replace(/\s/g, "")}`}
              dir="ltr"
              className="hidden items-center gap-2 whitespace-nowrap text-sm font-semibold min-[1200px]:flex"
            >
              <Phone className="h-[17px] w-[17px] text-primary" strokeWidth={2} />
              {phoneNumber}
            </a>
            <LanguageSwitcher />
            <ThemeSwitcher />
            <Button asChild className="header-quote hidden h-11 rounded-xl px-5 font-bold sm:inline-flex">
              <ScrollToSection targetId="quote">{t("common.getFreeQuote")}</ScrollToSection>
            </Button>
          </div>

          {/* Mobile Controls */}
          <div className="flex items-center gap-2 min-[1200px]:hidden">
            {/* Mobile Menu */}
            <Sheet open={open} onOpenChange={setOpen}>
              <SheetTrigger asChild>
                <Button
                  size="icon"
                  className="header-menu-button
                    h-11
                    w-11
                    rounded-[13px]
                    bg-white
                    text-brand-navy
                    hover:bg-primary
                  "
                >
                  <Menu className="h-5 w-5" />
                  <span className="sr-only">{t("header.actions.openMenu")}</span>
                </Button>
              </SheetTrigger>

              <SheetContent
                side={isArabic ? "left" : "right"}
                className={`
                  w-full
                  max-w-[390px]
                  bg-white
                  p-0
                  ${isArabic ? "border-r-0" : "border-l-0"}
                `}
              >
                {/* Mobile Menu Header */}
                <SheetHeader
                  className={`
                    border-b
                    px-5
                    py-5
                    ${isArabic ? "text-right" : "text-left"}
                  `}
                >
                  <div
                    className={`
                      flex
                      items-center
                      gap-3
                      ${isArabic ? "flex-row-reverse justify-between" : ""}
                    `}
                  >
                    <div className="flex flex-col leading-none">
                      <ScrollToSection
                        targetId="home"
                        className="flex shrink-0 items-center gap-2"
                        onClick={() => setOpen(false)}
                      >
                        <Image
                          src={logo}
                          alt={t("header.brand.alt")}
                          priority
                          className="h-auto w-[80px] rounded-xl object-contain sm:w-[90px]"
                        />

                        <span className="uppercase">
                          {t("common.brandName")}
                        </span>
                      </ScrollToSection>
                    </div>

                    {/* Language Switcher */}
                    <LanguageSwitcher />
                    <ThemeSwitcher compact />
                  </div>
                </SheetHeader>

                {/* Mobile Navigation */}
                <div className="px-5">
                  <nav className="flex flex-col">
                    {navItems.map((item) => (
                      <ScrollToSection
                        key={item.href}
                        targetId={item.href}
                        className={`
                          flex
                          w-full
                          border-b
                          border-border
                          py-[19px]
                          text-[17px]
                          font-medium
                          text-brand-navy
                          transition-colors
                          hover:text-[#F79000]
                          ${
                            isArabic
                              ? "justify-end text-right"
                              : "justify-start text-left"
                          }
                        `}
                        onClick={() => setOpen(false)}
                      >
                        {t(item.label)}
                      </ScrollToSection>
                    ))}
                  </nav>

                  {/* Mobile Quote Button */}
                  <Button
                    asChild
                    className="
                      mt-5
                      h-[52px]
                      w-full
                      rounded-[13px]
                      bg-primary
                      text-[16px]
                      font-semibold
                      text-primary-foreground
                      shadow-[0_8px_20px_rgba(247,144,0,0.2)]
                      hover:bg-brand-orange-dark
                    "
                  >
                    <ScrollToSection
                      targetId="quote"
                      onClick={() => setOpen(false)}
                    >
                      {t("common.getFreeQuote")}
                    </ScrollToSection>
                  </Button>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </header>

      {/* Mobile Bottom Actions */}
      <div
        className="
          fixed
          bottom-0
          left-0
          right-0
          z-40
          flex
          items-center
          gap-2
          border-t
          bg-white/95
          px-4
          py-3
          backdrop-blur
          md:hidden
        "
      >
        {/* Call */}
        <Button
          asChild
          size="icon"
          variant="outline"
          className="
            h-12
            w-12
            shrink-0
            rounded-[12px]
            border-border-light
            bg-white
            text-brand-navy
            shadow-sm
          "
        >
          <a href={`tel:${hotLine.replace(/\s/g, "")}`} dir="ltr">
            <Phone className="h-5 w-5" />
            <span className="sr-only">{t("header.actions.callUsSr")}</span>
          </a>
        </Button>

        {/* WhatsApp */}
        <Button
          asChild
          size="icon"
          variant="outline"
          className="
            h-12
            w-12
            shrink-0
            rounded-[12px]
            border-[#DCE2EA]
            bg-white
            text-[#10A957]
            shadow-sm
          "
        >
          <a
            href="https://wa.me/971508199942"
            target="_blank"
            rel="noopener noreferrer"
          >
            <MessageCircle className="h-5 w-5" />
            <span className="sr-only">{t("header.actions.whatsappSr")}</span>
          </a>
        </Button>

        {/* Quote */}
        <Button
          asChild
          className="
            h-12
            flex-1
            rounded-[12px]
            bg-primary
            text-[15px]
            font-semibold
            text-primary-foreground
            shadow-[0_7px_18px_rgba(247,144,0,0.25)]
            hover:bg-[#e98500]
          "
        >
          <ScrollToSection targetId="quote">
            {t("common.getFreeQuote")}
          </ScrollToSection>
        </Button>
      </div>
    </>
  );
}
