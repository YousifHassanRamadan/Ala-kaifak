import type { Metadata } from "next";

import "./globals.css";

import { Header } from "@/components/layout/header";
import { Footer } from "@/components/features/home/footer/Footer";
import { Toaster } from "@/components/ui/sonner";
import { WhatsAppButton } from "@/components/shared/whatsapp-button/WhatsAppButton";
import { I18nProvider } from "@/i18n/I18nProvider";
import { ScrollReveal } from "@/components/features/scroll-reveal/ScrollReveal";
import Script from "next/script";
import { ThemeProvider } from "@/components/features/theme-switcher/ThemeProvider";

export const metadata: Metadata = {
  title: "Ala Kaifak | Moving & Relocation",
  description: "Professional moving and relocation services across the UAE.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" dir="ltr" suppressHydrationWarning>
      <body>
        <Script id="theme-bootstrap" strategy="beforeInteractive">
          {`(()=>{try{const v=localStorage.getItem("ala-kaifak-theme")||"system";const t=v==="system"?(matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"):v;const r=document.documentElement;r.classList.toggle("dark",t==="dark");r.classList.toggle("light",t==="light");r.style.colorScheme=t}catch{}})();`}
        </Script>
        <ThemeProvider>
          <I18nProvider>
            <Header />

            <main className="pb-20 lg:pb-0">{children}</main>

            <ScrollReveal />

            <WhatsAppButton />

            <Toaster />

            <Footer />
          </I18nProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
