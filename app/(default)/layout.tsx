import type { ReactNode } from "react";
import type { Metadata } from "next";
import "@fontsource-variable/inter";
import "@fontsource-variable/space-grotesk";
import "@fontsource-variable/newsreader";
import "@fontsource-variable/noto-sans-arabic";
import "@fontsource-variable/noto-naskh-arabic";
import "../globals.css";
import { SiteFrame } from "@/components/site-frame";
import { siteViewport } from "@/lib/viewport";

export const metadata: Metadata = {
  metadataBase: new URL("https://stoptrashtalking.org"),
  applicationName: "stoptrashtalking",
};

export const viewport = siteViewport;

export default function DefaultLayout({ children }: { children: ReactNode }) {
  return <SiteFrame locale="en">{children}</SiteFrame>;
}
