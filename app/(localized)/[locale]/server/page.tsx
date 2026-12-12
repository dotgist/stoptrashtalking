import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ServerPage } from "@/components/server-page";
import { buildMetadata, isLocale } from "@/lib/i18n";
import { locales } from "@/lib/types";

export function generateStaticParams() {
  return locales
    .filter((locale) => locale !== "en")
    .map((locale) => ({ locale }));
}

interface LocalizedServerPageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({
  params,
}: LocalizedServerPageProps): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale) || locale === "en") return {};
  return buildMetadata(locale, "server");
}

export default async function Page({ params }: LocalizedServerPageProps) {
  const { locale } = await params;
  if (!isLocale(locale) || locale === "en") notFound();
  return <ServerPage locale={locale} />;
}
