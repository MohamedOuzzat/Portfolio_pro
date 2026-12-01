import type { Metadata } from "next";
import { CertificationsClient } from "@/components/certifications/certifications-client";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Certifications — Mohamed Ouzzat",
  description:
    "Verified certifications earned by Mohamed Ouzzat — ServiceNow Certified System Administrator (CSA, Passed 2026).",
  path: "/certifications",
  keywords: ["Mohamed Ouzzat certifications", "ServiceNow CSA 2026", "Mohamed Ouzzat ServiceNow Developer"],
});

export default function CertificationsPage() {
  return <CertificationsClient />;
}
