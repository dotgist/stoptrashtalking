import type { Metadata } from "next";
import { HomePage } from "@/components/home-page";
import { buildMetadata } from "@/lib/i18n";

export const metadata: Metadata = buildMetadata("en", "home");

export default function Page() {
  return <HomePage locale="en" />;
}
