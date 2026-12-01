import type { Metadata } from "next";
import { ExperienceTimeline } from "@/components/experience/experience-timeline";
import { JsonLd } from "@/components/seo/json-ld";
import { buildMetadata, workExperienceJsonLd } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Experience & Education — Mohamed Ouzzat",
  description:
    "Academic education, completed C-Digital Full-Stack Developer Internship, completed UX4MATION ServiceNow ITSM training, and ongoing studies at YouCode (UM6P), Youssoufia.",
  path: "/experience",
  keywords: [
    "Mohamed Ouzzat experience",
    "C-Digital internship",
    "UX4MATION ServiceNow training",
    "YouCode UM6P Youssoufia",
  ],
});

export default function ExperiencePage() {
  return (
    <>
      <JsonLd data={workExperienceJsonLd()} />
      <ExperienceTimeline />
    </>
  );
}
