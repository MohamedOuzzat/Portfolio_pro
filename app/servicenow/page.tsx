import type { Metadata } from "next";
import Image from "next/image";
import { ShieldCheck, BookOpen, Layers } from "lucide-react";
import { PageHeader } from "@/components/layout/page-header";
import { FadeUp } from "@/components/motion/fade";
import { Counter } from "@/components/motion/counter";
import { Parallax } from "@/components/motion/parallax";
import { CapabilityGrid } from "@/components/servicenow/capability-grid";
import { FlowDiagram } from "@/components/servicenow/flow-diagram";
import { JsonLd } from "@/components/seo/json-ld";
import { buildMetadata, personJsonLd } from "@/lib/seo";
import { snStats } from "@/data/servicenow";

export const metadata: Metadata = buildMetadata({
  title: "ServiceNow — Mohamed Ouzzat, CSA Certified ServiceNow Developer",
  description:
    "Mohamed Ouzzat — ServiceNow Certified System Administrator (CSA, 2026) with completed UX4MATION ServiceNow ITSM bootcamp training covering Incident, Problem & Change Management, CMDB, and CSDM.",
  path: "/servicenow",
  keywords: [
    "Mohamed Ouzzat ServiceNow Developer",
    "ServiceNow CSA 2026",
    "ITSM",
    "CMDB",
    "CSDM",
  ],
});

export default function ServiceNowPage() {
  return (
    <>
      <JsonLd data={personJsonLd()} />
      <PageHeader
        eyebrow="// servicenow"
        title="ServiceNow"
        highlight="ITSM & Platform"
        description="ServiceNow Certified System Administrator (CSA, 2026) trained in ITSM processes, CMDB/CSDM fundamentals, and core platform configuration."
      />

      {/* Stats */}
      <section className="border-b border-line bg-ink-900/25 py-12">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-8 px-5 md:grid-cols-4 md:px-8">
          {snStats.map((s, i) => (
            <FadeUp key={s.label} delay={i * 0.08} className="text-center">
              <div className="font-display text-4xl font-bold text-gradient">
                <Counter target={s.value} suffix={s.suffix} />
              </div>
              <div className="mt-2 font-mono text-[11px] uppercase tracking-[0.14em] text-mist-500">
                {s.label}
              </div>
            </FadeUp>
          ))}
        </div>
      </section>

      {/* Certification banner */}
      <section className="py-20">
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-[0.85fr_1.15fr]">
            <Parallax offset={30} className="relative mx-auto w-full max-w-sm">
              <div
                aria-hidden="true"
                className="absolute -inset-4 rounded-[1.75rem] bg-cyan-400/15 blur-2xl"
              />
              <div className="relative overflow-hidden rounded-2xl border border-cyan-400/25 shadow-soft">
                <Image
                  src="/images/csa-cert.jpg"
                  alt="Mohamed Ouzzat ServiceNow CSA Certification — Certified System Administrator (2026)"
                  width={736}
                  height={736}
                  sizes="(max-width: 768px) 100vw, 384px"
                  className="h-auto w-full object-cover transition-transform duration-700 hover:scale-105"
                />
              </div>
            </Parallax>
            <div>
              <div className="mb-4 flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-cyan-400">
                <span className="h-px w-8 bg-cyan-400/50" />
                certification · passed 2026
              </div>
              <h2 className="font-display text-4xl font-bold tracking-tight text-mist-100 md:text-5xl">
                ServiceNow Certified{" "}
                <span className="text-gradient">System Administrator</span>
              </h2>
              <p className="mt-6 max-w-xl text-base leading-relaxed text-mist-400">
                Successfully obtained the ServiceNow Certified System Administrator (CSA)
                certification in 2026, complemented by the completed UX4MATION ServiceNow
                ITSM training program (03 August 2026 – 14 August 2026).
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                {[
                  "Platform Administration",
                  "ITSM",
                  "CMDB",
                  "CSDM",
                  "Incident & Change Management",
                ].map((t) => (
                  <span
                    key={t}
                    className="rounded-lg border border-cyan-400/25 bg-cyan-400/10 px-3 py-1.5 font-mono text-xs text-cyan-400"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Flow diagram */}
      <section className="border-y border-line bg-ink-900/25 py-20">
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <FlowDiagram />
        </div>
      </section>

      {/* Capabilities */}
      <section className="py-20">
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <div className="mb-14 max-w-3xl">
            <div className="mb-4 flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-cyan-400">
              <span className="h-px w-8 bg-cyan-400/50" />
              capabilities
            </div>
            <h2 className="font-display text-4xl font-bold tracking-tight text-mist-100 md:text-5xl">
              Platform <span className="text-gradient">Focus Areas</span>
            </h2>
          </div>
          <CapabilityGrid />
        </div>
      </section>

      {/* Training & methodology */}
      <section className="border-t border-line bg-ink-900/25 py-20">
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <div className="grid gap-6 md:grid-cols-3">
            <FadeUp>
              <div className="glass-card h-full rounded-2xl p-7">
                <ShieldCheck className="size-6 text-cyan-400" />
                <h3 className="mt-4 font-display text-lg font-bold text-mist-100">
                  Core Administration
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-mist-400">
                  Platform configuration, user/group governance, tables, forms, and core
                  administration validated by ServiceNow CSA (2026).
                </p>
              </div>
            </FadeUp>
            <FadeUp delay={0.1}>
              <div className="glass-card h-full rounded-2xl p-7">
                <BookOpen className="size-6 text-cyan-400" />
                <h3 className="mt-4 font-display text-lg font-bold text-mist-100">
                  UX4MATION Bootcamp (Completed)
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-mist-400">
                  Completed intensive ServiceNow ITSM training (03–14 August 2026) focused
                  on Incident, Problem &amp; Change Management and enterprise workflows.
                </p>
              </div>
            </FadeUp>
            <FadeUp delay={0.2}>
              <div className="glass-card h-full rounded-2xl p-7">
                <Layers className="size-6 text-cyan-400" />
                <h3 className="mt-4 font-display text-lg font-bold text-mist-100">
                  CMDB &amp; CSDM
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-mist-400">
                  Solid grounding in Configuration Management Database (CMDB) concepts and
                  CSDM alignment for structured IT service data.
                </p>
              </div>
            </FadeUp>
          </div>
        </div>
      </section>
    </>
  );
}
