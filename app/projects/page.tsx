import type { Metadata } from "next";
import { ProjectsClient } from "@/components/projects/projects-client";
import { JsonLd } from "@/components/seo/json-ld";
import { buildMetadata, portfolioItemJsonLd } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Projects — Mohamed Ouzzat Portfolio",
  description:
    "Explore the projects of Mohamed Ouzzat — CARFORFAR (Full-Stack with Next.js & Laravel), MindScope, RoadVision AI (YOLOv9), AG News (NLP), Electricity Consumption Forecasting, and ChestScan AI.",
  path: "/projects",
  keywords: [
    "Mohamed Ouzzat projects",
    "CARFORFAR",
    "MindScope",
    "RoadVision AI",
    "AG News NLP",
    "ChestScan AI",
  ],
});

export default function ProjectsPage() {
  return (
    <>
      <JsonLd data={portfolioItemJsonLd()} />
      <ProjectsClient />
    </>
  );
}
