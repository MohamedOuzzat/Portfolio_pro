import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Compass, Eye, Languages, Rocket } from "lucide-react";
import { PageHeader } from "@/components/layout/page-header";
import { FadeUp } from "@/components/motion/fade";
import { WordReveal, BlurReveal } from "@/components/motion/reveal";
import { Counter } from "@/components/motion/counter";
import { Parallax } from "@/components/motion/parallax";
import { Magnetic } from "@/components/motion/magnetic";
import { GlowCard } from "@/components/motion/glow-card";
import { JsonLd } from "@/components/seo/json-ld";
import { buildMetadata, personJsonLd } from "@/lib/seo";
import { languages, site } from "@/data/site";
import { aboutStats, education, experience } from "@/data/experience";

export const metadata: Metadata = buildMetadata({
  title: "About — Mohamed Ouzzat",
  description:
    "Mohamed Ouzzat — Full-Stack Developer, AI & Machine Learning Enthusiast, and ServiceNow Developer from Marrakech, Morocco, currently pursuing training at YouCode (UM6P), Youssoufia.",
  path: "/about",
  keywords: [
    "About Mohamed Ouzzat",
    "Mohamed Ouzzat YouCode UM6P",
    "Full-Stack Developer Morocco",
  ],
});

const statusStyle = {
  Completed: "border-emerald-500/35 bg-emerald-500/10 text-emerald-400",
  Certified: "border-cyan-400/35 bg-cyan-400/10 text-cyan-400",
  "In Progress": "border-violet-500/35 bg-violet-500/10 text-violet-400",
} as const;

export default function AboutPage() {
  return (
    <>
      <JsonLd data={personJsonLd()} />
      <PageHeader
        eyebrow="// about"
        title="Mohamed"
        highlight="Ouzzat"
        description={site.role}
      />

      {/* Profile Story */}
      <section className="py-20">
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <div className="grid items-center gap-14 lg:grid-cols-[0.9fr_1.1fr]">
            <Parallax offset={36} className="relative">
              <div
                aria-hidden="true"
                className="absolute -inset-4 rounded-[2rem] bg-gradient-to-br from-violet-500/20 to-cyan-500/20 blur-2xl"
              />
              <div className="relative overflow-hidden rounded-[1.75rem] border border-line-strong shadow-soft">
                <Image
                  src="/images/profile.jpg"
                  alt="Mohamed Ouzzat portrait — Full-Stack Developer, AI & Machine Learning Enthusiast, and ServiceNow Developer from Marrakech, Morocco"
                  width={900}
                  height={1000}
                  sizes="(max-width: 1024px) 100vw, 440px"
                  className="h-auto w-full object-cover transition-transform duration-700 hover:scale-105"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0A0A0A]/75 to-transparent" />
                <div className="absolute bottom-5 left-5 rounded-lg border border-white/15 bg-[#08080f]/80 px-3 py-1.5 font-mono text-xs text-white/85 backdrop-blur-md">
                  ./mohamed-ouzzat — Marrakech, Morocco
                </div>
              </div>
            </Parallax>

            <div>
              <div className="mb-4 flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-cyan-400">
                <span className="h-px w-8 bg-cyan-500/50" />
                professional profile
              </div>
              <h2 className="font-display text-4xl font-bold tracking-tight text-mist-100 md:text-5xl">
                <WordReveal text="Software Engineering," className="block" />{" "}
                <span className="text-gradient">AI &amp; ServiceNow</span>
              </h2>
              <div className="mt-6 space-y-4 text-base leading-relaxed text-mist-400">
                {site.profileParagraphs.map((paragraph, i) => (
                  <BlurReveal key={i} delay={i * 0.07}>
                    <p>{paragraph}</p>
                  </BlurReveal>
                ))}
              </div>

              <div className="mt-10 grid gap-5 sm:grid-cols-2">
                <GlowCard className="p-6">
                  <div className="flex size-10 items-center justify-center rounded-xl bg-violet-500/15 text-violet-400">
                    <Compass className="size-5" />
                  </div>
                  <h3 className="mt-4 font-display text-lg font-bold text-mist-100">
                    Focus
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-mist-400">
                    Combining Full-Stack web development with Artificial Intelligence,
                    Machine Learning, and ServiceNow platform skills.
                  </p>
                </GlowCard>
                <GlowCard color="rgba(247, 200, 169,0.2)" className="p-6">
                  <div className="flex size-10 items-center justify-center rounded-xl bg-cyan-500/15 text-cyan-400">
                    <Eye className="size-5" />
                  </div>
                  <h3 className="mt-4 font-display text-lg font-bold text-mist-100">
                    Emerging Tech
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-mist-400">
                    Actively exploring Generative AI, Large Language Models (LLMs), and
                    Agentic AI alongside continuous engineering learning.
                  </p>
                </GlowCard>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Counters */}
      <section className="border-y border-line bg-ink-900/25 py-16">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-10 px-5 md:grid-cols-4 md:px-8">
          {aboutStats.map((s, i) => (
            <FadeUp key={s.label} delay={i * 0.08} className="text-center">
              <div className="font-display text-4xl font-bold text-gradient md:text-5xl">
                <Counter target={s.value} suffix={s.suffix} />
              </div>
              <div className="mt-2 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-mist-500">
                {s.label}
              </div>
            </FadeUp>
          ))}
        </div>
      </section>

      {/* Education Timeline */}
      <section className="py-24">
        <div className="mx-auto max-w-4xl px-5 md:px-8">
          <div className="mb-14 text-center">
            <div className="mb-4 flex items-center justify-center gap-2 font-mono text-xs uppercase tracking-widest text-cyan-400">
              <span className="h-px w-8 bg-cyan-500/50" />
              education timeline
              <span className="h-px w-8 bg-cyan-500/50" />
            </div>
            <h2 className="font-display text-4xl font-bold tracking-tight text-mist-100 md:text-5xl">
              Academic <span className="text-gradient">Journey</span>
            </h2>
          </div>

          <div className="relative">
            <div
              aria-hidden="true"
              className="absolute bottom-0 left-[19px] top-0 w-px bg-gradient-to-b from-violet-500 via-cyan-500/40 to-transparent md:left-1/2 md:-translate-x-1/2"
            />
            {education.map((step, i) => (
              <FadeUp key={`${step.period}-${step.title}`} delay={i * 0.06}>
                <div
                  className={`relative mb-10 flex gap-6 md:items-center ${
                    i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                  }`}
                >
                  <div className="relative z-10 flex size-10 shrink-0 items-center justify-center rounded-full border border-violet-500/45 bg-ink-950 font-mono text-[10px] font-bold text-cyan-400 shadow-glow md:absolute md:left-1/2 md:-translate-x-1/2">
                    {String(i + 1).padStart(2, "0")}
                  </div>
                  <div
                    className={`w-full md:w-[calc(50%-3rem)] ${
                      i % 2 === 0 ? "md:mr-auto md:text-right" : "md:ml-auto"
                    }`}
                  >
                    <div className="glass-card rounded-2xl p-6">
                      <div
                        className={`flex flex-wrap items-center gap-2 ${
                          i % 2 === 0 ? "md:justify-end" : ""
                        }`}
                      >
                        <span className="font-mono text-xs font-bold text-cyan-400">
                          {step.period}
                        </span>
                        <span
                          className={`rounded-md border px-2 py-0.5 font-mono text-[10px] font-semibold ${statusStyle[step.status]}`}
                        >
                          {step.status}
                        </span>
                      </div>
                      <h3 className="mt-2 font-display text-lg font-bold text-mist-100">
                        {step.title}
                      </h3>
                      <div className="mt-0.5 font-mono text-xs text-violet-400">
                        {step.institution} · {step.location}
                      </div>
                      <p className="mt-2.5 text-sm leading-relaxed text-mist-400">
                        {step.description}
                      </p>
                    </div>
                  </div>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* Experience & Training + Languages */}
      <section className="border-t border-line bg-ink-900/25 py-24">
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <div className="mb-14 text-center">
            <div className="mb-4 flex items-center justify-center gap-2 font-mono text-xs uppercase tracking-widest text-cyan-400">
              <span className="h-px w-8 bg-cyan-500/50" />
              experience &amp; training
              <span className="h-px w-8 bg-cyan-500/50" />
            </div>
            <h2 className="font-display text-4xl font-bold tracking-tight text-mist-100 md:text-5xl">
              Completed <span className="text-gradient">Internships &amp; Training</span>
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {experience.map((exp, i) => (
              <FadeUp key={`${exp.company}-${exp.period}`} delay={i * 0.08} className="h-full">
                <GlowCard className="flex h-full flex-col p-7">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-4">
                      <div className="flex size-12 items-center justify-center rounded-xl border border-violet-500/30 bg-violet-500/10 font-display text-sm font-bold text-violet-400">
                        {exp.company.slice(0, 2).toUpperCase()}
                      </div>
                      <div>
                        <div className="font-mono text-[10px] uppercase tracking-wider text-cyan-400">
                          {exp.type}
                        </div>
                        <div className="font-display text-lg font-bold text-mist-100">
                          {exp.company}
                        </div>
                        <div className="font-mono text-xs text-mist-400">
                          {exp.period}
                        </div>
                      </div>
                    </div>
                    <span
                      className={`rounded-md border px-2 py-0.5 font-mono text-[10px] font-semibold ${statusStyle[exp.status]}`}
                    >
                      {exp.status}
                    </span>
                  </div>
                  <div className="mt-4 text-sm font-semibold text-mist-200">
                    {exp.role}
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-mist-400">
                    {exp.description}
                  </p>
                  <div className="mt-auto flex flex-wrap gap-1.5 pt-5">
                    {exp.tags.map((t) => (
                      <span
                        key={t}
                        className="rounded-md border border-line bg-overlay px-2.5 py-0.5 font-mono text-[10px] text-mist-300"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </GlowCard>
              </FadeUp>
            ))}
          </div>

          {/* Languages */}
          <FadeUp delay={0.12} className="mt-8">
            <div className="glass-card flex flex-col items-start justify-between gap-4 rounded-2xl p-7 sm:flex-row sm:items-center">
              <div className="flex items-center gap-3.5">
                <span className="flex size-11 items-center justify-center rounded-xl border border-cyan-400/30 bg-cyan-400/10 text-cyan-400">
                  <Languages className="size-5" />
                </span>
                <div>
                  <h3 className="font-display text-lg font-bold text-mist-100">
                    Languages
                  </h3>
                  <p className="font-mono text-xs text-mist-500">
                    Spoken and written proficiency
                  </p>
                </div>
              </div>
              <div className="flex flex-wrap gap-3">
                {languages.map((l) => (
                  <div
                    key={l.name}
                    className="rounded-xl border border-line bg-overlay px-4 py-2 font-mono text-xs"
                  >
                    <span className="font-semibold text-mist-100">{l.name}:</span>{" "}
                    <span className="text-cyan-400">{l.level}</span>
                  </div>
                ))}
              </div>
            </div>
          </FadeUp>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24">
        <div className="mx-auto max-w-3xl px-5 text-center md:px-8">
          <BlurReveal>
            <Rocket className="mx-auto size-8 text-cyan-400" />
            <h2 className="mt-6 font-display text-4xl font-bold tracking-tight text-mist-100">
              Want to see my work?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-base text-mist-400">
              Explore my Full-Stack and AI/Machine Learning projects, or get in touch to
              collaborate.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <Magnetic strength={0.22}>
                <Link
                  href="/projects"
                  className="btn-accent inline-flex items-center gap-2 rounded-xl px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-violet-500/25"
                >
                  View my work <ArrowUpRight className="size-4" />
                </Link>
              </Magnetic>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-xl border border-line bg-overlay px-7 py-3.5 text-sm font-semibold text-mist-100 transition-all hover:-translate-y-0.5 hover:border-violet-500/50 hover:text-violet-400"
              >
                Say hello
              </Link>
            </div>
            <p className="mt-10 font-mono text-xs text-mist-500">
              {site.email} · {site.location}
            </p>
          </BlurReveal>
        </div>
      </section>
    </>
  );
}
