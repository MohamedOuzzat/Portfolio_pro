"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring, useReducedMotion } from "framer-motion";
import {
  Award,
  Briefcase,
  Cpu,
  GraduationCap,
  Languages,
  Wrench,
} from "lucide-react";
import { journey, experience } from "@/data/experience";
import { languages } from "@/data/site";

const categoryIcon = {
  Education: GraduationCap,
  Experience: Briefcase,
  Training: Wrench,
  Certification: Award,
  Projects: Cpu,
} as const;

const statusStyles = {
  Completed: "border-emerald-500/35 bg-emerald-500/10 text-emerald-400",
  Certified: "border-cyan-400/35 bg-cyan-400/10 text-cyan-400",
  "In Progress": "border-violet-500/35 bg-violet-500/10 text-violet-400",
} as const;

export function Timeline() {
  const railRef = useRef<HTMLOListElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: railRef,
    offset: ["start 70%", "end 60%"],
  });
  const fill = useSpring(scrollYProgress, { stiffness: 120, damping: 28 });

  return (
    <section className="relative overflow-hidden py-24 md:py-32">
      <div aria-hidden="true">
        <div className="glow-shape glow-indigo -left-40 top-10 size-[30rem]" />
        <div className="glow-shape glow-apricot -right-32 bottom-10 size-[24rem]" />
      </div>
      <div className="relative mx-auto max-w-7xl px-5 md:px-8">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <div className="eyebrow mb-5 flex items-center gap-3">
              <span className="h-px w-8 bg-violet-500" />
              Timeline
            </div>
            <h2 className="font-display text-4xl font-medium tracking-[-0.025em] text-mist-100 md:text-6xl">
              The path <span className="serif-accent">so far</span>
            </h2>
            <p className="mt-5 max-w-md text-base leading-relaxed text-mist-400 md:text-lg">
              Education, completed internship and bootcamp training, certification, and AI/ML projects.
            </p>
          </div>

          <ol ref={railRef} className="relative border-l border-line pl-8 md:pl-12">
            <motion.span
              aria-hidden="true"
              style={{ scaleY: reduce ? 1 : fill }}
              className="absolute -left-px top-0 h-full w-px origin-top bg-violet-500"
            />
            {journey.map((item) => {
              const Icon = categoryIcon[item.category];
              return (
                <motion.li
                  key={`${item.date}-${item.title}`}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                  className="group relative pb-12 last:pb-0"
                >
                  <span
                    aria-hidden="true"
                    className="absolute -left-[2.55rem] top-1.5 size-3 rounded-full border-2 border-violet-500 bg-ink-950 transition-colors group-hover:bg-violet-500 md:-left-[3.55rem]"
                  />
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
                    <span className="font-mono text-xs font-semibold text-violet-400">{item.date}</span>
                    <span className="eyebrow inline-flex items-center gap-1.5">
                      <Icon className="size-3.5" />
                      {item.category}
                    </span>
                    <span
                      className={`rounded-full border px-2 py-0.5 font-mono text-[10px] font-semibold ${statusStyles[item.status]}`}
                    >
                      {item.status}
                    </span>
                  </div>
                  <h3 className="mt-3 font-display text-2xl font-medium tracking-tight text-mist-100 md:text-3xl">
                    {item.title}
                  </h3>
                  <div className="mt-1 font-mono text-[11px] uppercase tracking-[0.1em] text-mist-500">
                    {item.organization}
                  </div>
                  <p className="mt-3 max-w-xl text-sm leading-relaxed text-mist-400 md:text-base">
                    {item.desc}
                  </p>
                </motion.li>
              );
            })}
          </ol>
        </div>

        {/* Experience & Training Breakdown */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          className="mt-20 grid gap-5 md:grid-cols-2"
        >
          {experience.map((exp) => {
            const Icon = exp.icon === "building" ? Briefcase : Wrench;
            return (
              <div
                key={`${exp.company}-${exp.period}`}
                className="glass-card flex flex-col gap-4 rounded-2xl p-6 transition-colors hover:border-violet-500/35"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="flex size-11 shrink-0 items-center justify-center rounded-xl border border-cyan-500/25 bg-cyan-500/10 text-cyan-400">
                      <Icon className="size-5" />
                    </div>
                    <div>
                      <span className="font-mono text-[10px] uppercase tracking-wider text-mist-500">
                        {exp.type}
                      </span>
                      <h3 className="font-display text-lg font-bold text-mist-100">
                        {exp.role}
                      </h3>
                    </div>
                  </div>
                  <span
                    className={`shrink-0 rounded-md border px-2 py-0.5 font-mono text-[10px] font-semibold ${statusStyles[exp.status]}`}
                  >
                    {exp.status}
                  </span>
                </div>

                <div className="font-mono text-xs text-violet-400">
                  {exp.company} · {exp.period}
                  {exp.location ? ` · ${exp.location}` : ""}
                </div>
                <p className="text-sm leading-relaxed text-mist-400">
                  {exp.description}
                </p>
                <div className="mt-auto flex flex-wrap gap-1.5 pt-2">
                  {exp.tags.map((t) => (
                    <span
                      key={t}
                      className="rounded-md border border-line bg-overlay px-2.5 py-0.5 font-mono text-[10px] text-mist-300"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </motion.div>

        {/* Languages strip */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          className="glass-card mt-6 flex flex-col items-start justify-between gap-4 rounded-2xl p-6 sm:flex-row sm:items-center"
        >
          <div className="flex items-center gap-3">
            <span className="flex size-10 items-center justify-center rounded-xl border border-violet-500/30 bg-violet-500/10 text-violet-400">
              <Languages className="size-5" />
            </span>
            <div>
              <div className="font-display text-base font-bold text-mist-100">
                Languages
              </div>
              <div className="font-mono text-xs text-mist-500">
                Communication proficiency
              </div>
            </div>
          </div>
          <div className="flex flex-wrap gap-2.5">
            {languages.map((lang) => (
              <div
                key={lang.name}
                className="inline-flex items-center gap-2 rounded-xl border border-line bg-overlay px-3.5 py-2 font-mono text-xs"
              >
                <span className="font-semibold text-mist-100">{lang.name}</span>
                <span className="text-cyan-400">{lang.level}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
