import type { Metadata } from "next";
import { skillCategories } from "@/data/skills";
import { PageHeader } from "@/components/layout/page-header";
import { SkillCategoryCard } from "@/components/skills/skill-category-card";
import { JsonLd } from "@/components/seo/json-ld";
import { buildMetadata, skillsJsonLd } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Skills — Mohamed Ouzzat",
  description:
    "Frontend, Backend, Databases, Programming & Data Science, Artificial Intelligence, Enterprise Platforms (ServiceNow), and Cloud & Tools — the technical skills of Mohamed Ouzzat.",
  path: "/skills",
  keywords: [
    "Mohamed Ouzzat skills",
    "Next.js React TypeScript",
    "Laravel PHP MySQL",
    "Python Machine Learning Deep Learning",
    "ServiceNow ITSM CMDB",
  ],
});

export default function SkillsPage() {
  return (
    <>
      <JsonLd data={skillsJsonLd()} />
      <PageHeader
        eyebrow="// skills"
        title="Technical"
        highlight="Arsenal"
        description="Seven focused categories backed by Full-Stack projects, AI/ML workflows, and ServiceNow ITSM training."
      />
      <section className="py-20">
        <div className="mx-auto grid max-w-6xl gap-6 px-5 md:grid-cols-2 md:px-8">
          {skillCategories.map((cat, i) => (
            <SkillCategoryCard key={cat.id} category={cat} index={i} />
          ))}
        </div>
      </section>
    </>
  );
}
