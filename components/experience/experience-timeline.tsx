"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import {
  Award,
  Briefcase,
  Check,
  Cpu,
  GraduationCap,
  Wrench,
} from "lucide-react";
import { PageHeader } from "@/components/layout/page-header";
import { GlowCard } from "@/components/motion/glow-card";
import { FadeUp } from "@/components/motion/fade";
import { education, experience, journey } from "@/data/experience";

const statusStyle = {
  Completed: "border-emerald-500/35 bg-emerald-500/10 text-emerald-400",
  Certified: "border-cyan-400/35 bg-cyan-400/10 text-cyan-400",
  "In Progress": "border-violet-500/35 bg-violet-500/10 text-violet-400",
} as const;

const categoryIcon = {
  Education: GraduationCap,
  Experience: Briefcase,
  Training: Wrench,
  Certification: Award,
  Projects: Cpu,
} as const;

export function ExperienceTimeline() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 75%", "end 65%"],
  });
  const fill = useSpring(scrollYProgress, { stiffness: 80, damping: 25 });

  return (
    <>
      <PageHeader
        eyebrow="// experience & education"
        title="Experience,"
        highlight="Training & Education"
        description="A transparent breakdown of my completed internship, completed ServiceNow ITSM bootcamp, ongoing Web Development studies at YouCode (UM6P), and academic background."
      />

      {/* Experience & Training cards */}
      <section className="py-20">
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <div className="mb-12 max-w-2xl">
            <div className="mb-3 flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-cyan-400">
              <span className="h-px w-8 bg-cyan-500/50" />
              professional experience &amp; training
            </div>
            <h2 className="font-display text-3xl font-bold tracking-tight text-mist-100 md:text-4xl">
              Completed <span className="text-gradient">Internships &amp; Bootcamps</span>
            </h2>
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            {experience.map((exp, i) => {
              const Icon = exp.icon === "building" ? Briefcase : Wrench;
              return (
                <FadeUp key={`${exp.company}-${exp.period}`} delay={i * 0.08} className="h-full">
                  <GlowCard className="flex h-full flex-col p-7">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div className="flex items-center gap-4">
                        <div className="flex size-12 shrink-0 items-center justify-center rounded-xl border border-violet-500/30 bg-violet-500/10 text-violet-400">
                          <Icon className="size-5" />
                        </div>
                        <div>
                          <div className="font-mono text-[11px] uppercase tracking-wider text-cyan-400">
                            {exp.type}
                          </div>
                          <h3 className="font-display text-xl font-bold text-mist-100">
                            {exp.company}
                          </h3>
                        </div>
                      </div>
                      <span
                        className={`rounded-md border px-2.5 py-1 font-mono text-[10px] font-semibold ${statusStyle[exp.status]}`}
                      >
                        {exp.status}
                      </span>
                    </div>

                    <div className="mt-4 text-base font-semibold text-mist-100">
                      {exp.role}
                    </div>
                    <div className="mt-1 font-mono text-xs text-mist-400">
                      {exp.period}
                      {exp.location ? ` · ${exp.location}` : ""}
                    </div>

                    <p className="mt-4 text-sm leading-relaxed text-mist-400">
                      {exp.description}
                    </p>

                    {exp.highlights && (
                      <ul className="mt-5 space-y-2 border-t border-line pt-5">
                        {exp.highlights.map((item) => (
                          <li key={item} className="flex items-start gap-2.5 text-sm text-mist-300">
                            <Check className="mt-0.5 size-4 shrink-0 text-cyan-400" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    )}

                    <div className="mt-auto flex flex-wrap gap-1.5 pt-6">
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
              );
            })}
          </div>
        </div>
      </section>

      {/* Education */}
      <section className="border-y border-line bg-ink-900/25 py-20">
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <div className="mb-12 max-w-2xl">
            <div className="mb-3 flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-violet-400">
              <span className="h-px w-8 bg-violet-500/50" />
              education
            </div>
            <h2 className="font-display text-3xl font-bold tracking-tight text-mist-100 md:text-4xl">
              Academic <span className="text-gradient">Background</span>
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {education.map((edu, i) => (
              <FadeUp key={`${edu.period}-${edu.title}`} delay={i * 0.08} className="h-full">
                <GlowCard color="rgba(247, 200, 169,0.18)" className="flex h-full flex-col p-6">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs font-bold text-cyan-400">
                      {edu.period}
                    </span>
                    <span
                      className={`rounded-md border px-2 py-0.5 font-mono text-[10px] font-semibold ${statusStyle[edu.status]}`}
                    >
                      {edu.status}
                    </span>
                  </div>
                  <h3 className="mt-4 font-display text-lg font-bold text-mist-100">
                    {edu.title}
                  </h3>
                  <div className="mt-1 font-mono text-xs text-violet-400">
                    {edu.institution}
                  </div>
                  <div className="mt-0.5 font-mono text-[11px] text-mist-500">
                    {edu.location}
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-mist-400">
                    {edu.description}
                  </p>
                </GlowCard>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* Full Verified Timeline */}
      <section className="py-20">
        <div className="mx-auto max-w-4xl px-5 md:px-8">
          <div className="mb-14 text-center">
            <div className="mb-3 flex items-center justify-center gap-2 font-mono text-xs uppercase tracking-widest text-cyan-400">
              <span className="h-px w-8 bg-cyan-500/50" />
              complete timeline
              <span className="h-px w-8 bg-cyan-500/50" />
            </div>
            <h2 className="font-display text-3xl font-bold tracking-tight text-mist-100 md:text-4xl">
              Milestones &amp; <span className="text-gradient">Overlapping Tracks</span>
            </h2>
          </div>

          <div ref={ref} className="relative">
            <div className="absolute bottom-0 left-[27px] top-0 w-px bg-line md:left-1/2 md:-translate-x-1/2" />
            <motion.div
              aria-hidden="true"
              style={{ scaleY: fill }}
              className="absolute bottom-0 left-[27px] top-0 w-px origin-top bg-gradient-to-b from-violet-500 via-indigo-400 to-cyan-400 md:left-1/2 md:-translate-x-1/2"
            />

            {journey.map((item, i) => {
              const Icon = categoryIcon[item.category];
              const right = i % 2 !== 0;
              return (
                <div key={`${item.date}-${item.title}`} className="relative mb-12 pl-16 md:pl-0">
                  <div className="absolute left-0 top-2 md:left-1/2 md:-translate-x-1/2">
                    <motion.div
                      initial={{ scale: 0.6, opacity: 0 }}
                      whileInView={{ scale: 1, opacity: 1 }}
                      viewport={{ once: true, margin: "-80px" }}
                      transition={{ type: "spring", stiffness: 220, damping: 18 }}
                      className="relative flex size-14 items-center justify-center rounded-full border border-violet-500/40 bg-ink-950 text-cyan-400 shadow-glow"
                    >
                      <Icon className="size-5" />
                    </motion.div>
                  </div>

                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-80px" }}
                    transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                    className={`glass-card relative overflow-hidden rounded-2xl p-6 md:w-[calc(50%-3.5rem)] ${
                      right ? "md:ml-auto" : "md:mr-auto"
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="rounded-md border border-line bg-overlay px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-mist-300">
                        {item.category}
                      </span>
                      <span
                        className={`rounded-md border px-2 py-0.5 font-mono text-[10px] font-semibold ${statusStyle[item.status]}`}
                      >
                        {item.status}
                      </span>
                    </div>
                    <div className="mt-3 font-mono text-xs font-bold text-cyan-400">
                      {item.date}
                    </div>
                    <h3 className="mt-1 font-display text-lg font-bold text-mist-100">
                      {item.title}
                    </h3>
                    <div className="mt-0.5 font-mono text-xs text-violet-400">
                      {item.organization}
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-mist-400">
                      {item.desc}
                    </p>
                  </motion.div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
