import type { Metadata } from "next";
import { ServerPage } from "@/components/server-page";
import { buildMetadata } from "@/lib/i18n";

export const metadata: Metadata = buildMetadata("en", "server");

export default function Page() {
  return <ServerPage locale="en" />;
}
