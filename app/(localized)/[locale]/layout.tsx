import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import "@fontsource-variable/inter";
import "@fontsource-variable/space-grotesk";
import "@fontsource-variable/newsreader";
import "@fontsource-variable/noto-sans-arabic";
import "@fontsource-variable/noto-naskh-arabic";
import "../../globals.css";
import { SiteFrame } from "@/components/site-frame";
import { isLocale } from "@/lib/i18n";
import { siteViewport } from "@/lib/viewport";

export const dynamicParams = false;

export const viewport = siteViewport;

interface LocaleLayoutProps {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}

export default async function LocaleLayout({
  children,
  params,
}: LocaleLayoutProps) {
  const { locale } = await params;
  if (!isLocale(locale) || locale === "en") notFound();

  return <SiteFrame locale={locale}>{children}</SiteFrame>;
}
