"use client";

import { motion } from "framer-motion";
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
  return (
    <section className="relative overflow-hidden border-t border-line bg-ink-900/25 py-24 md:py-32">
      <div aria-hidden="true" className="data-stream absolute inset-y-0 left-1/2 hidden lg:block" />

      <div className="relative mx-auto max-w-5xl px-5 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          className="mb-16 max-w-3xl md:mb-20"
        >
          <div className="mb-4 flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-cyan-400">
            <span className="h-px w-8 bg-cyan-500/50" />
            {"// verified timeline"}
          </div>
          <h2 className="font-display text-4xl font-bold tracking-tight text-mist-100 md:text-5xl">
            Education, experience &amp; <span className="text-gradient">milestones</span>
          </h2>
          <p className="mt-5 text-base leading-relaxed text-mist-400 md:text-lg">
            A clear, accurate overview of my academic background, completed internship and
            bootcamp training, certification, and AI/ML projects.
          </p>
        </motion.div>

        <div className="relative">
          {/* Vertical rail */}
          <div
            aria-hidden="true"
            className="absolute left-4 top-0 h-full w-px bg-gradient-to-b from-violet-500/60 via-indigo-500/30 to-cyan-500/40 md:left-1/2 md:-translate-x-1/2"
          />

          {journey.map((item, i) => {
            const Icon = categoryIcon[item.category];
            const left = i % 2 === 0;
            return (
              <motion.div
                key={`${item.date}-${item.title}`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                className={`relative mb-10 flex items-start md:mb-12 ${
                  left ? "md:justify-start" : "md:justify-end"
                }`}
              >
                <div
                  aria-hidden="true"
                  className="absolute left-4 top-5 z-10 -translate-x-1/2 md:left-1/2"
                >
                  <div className="relative flex size-5 items-center justify-center">
                    <span className="absolute inline-flex size-5 animate-ping rounded-full bg-violet-400 opacity-25" />
                    <span className="relative size-3 rounded-full bg-gradient-to-br from-violet-500 to-cyan-400 ring-4 ring-ink-950" />
                  </div>
                </div>

                <div
                  className={`ml-11 w-full md:ml-0 md:w-[calc(50%-2.25rem)] ${
                    left ? "md:text-right" : ""
                  }`}
                >
                  <div className="glass-card rounded-2xl p-6 transition-colors hover:border-violet-500/35">
                    <div
                      className={`flex flex-wrap items-center gap-2 ${
                        left ? "md:justify-end" : ""
                      }`}
                    >
                      <span className="rounded-md border border-line bg-overlay px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-mist-300">
                        {item.category}
                      </span>
                      <span
                        className={`rounded-md border px-2 py-0.5 font-mono text-[10px] font-semibold ${statusStyles[item.status]}`}
                      >
                        {item.status}
                      </span>
                    </div>

                    <div
                      className={`mt-4 flex items-center gap-3 ${
                        left ? "md:flex-row-reverse" : ""
                      }`}
                    >
                      <div className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-violet-500/12 text-violet-400">
                        <Icon className="size-4" />
                      </div>
                      <div>
                        <span className="font-mono text-xs font-bold text-cyan-400">
                          {item.date}
                        </span>
                        <h3 className="font-display text-lg font-bold text-mist-100">
                          {item.title}
                        </h3>
                      </div>
                    </div>

                    <div className="mt-1 font-mono text-[11px] text-mist-500">
                      {item.organization}
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-mist-400">
                      {item.desc}
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Experience & Training Breakdown */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          className="mt-14 grid gap-5 md:grid-cols-2"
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
