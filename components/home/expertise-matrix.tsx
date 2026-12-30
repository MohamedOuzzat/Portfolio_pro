"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Boxes, Cpu, Workflow } from "lucide-react";
import { expertisePillars } from "@/data/site";
import { Counter } from "@/components/motion/counter";
import { Spotlight } from "@/components/motion/spotlight";

const meta = {
  fullstack: { icon: Boxes, href: "/skills", area: "lg:col-span-3" },
  ai: { icon: Cpu, href: "/about", area: "lg:col-span-3" },
  servicenow: { icon: Workflow, href: "/servicenow", area: "lg:col-span-4" },
} as const;

const pop = (i: number) => ({
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-60px" },
  transition: { duration: 0.6, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] as const },
});

/** Bento grid: one big card, one tall card, one wide card, one stat tile. */
export function ExpertiseMatrix() {
  const total = expertisePillars.reduce((n, p) => n + p.projectCount, 0);

  return (
    <section id="expertise" className="relative overflow-hidden py-24 md:py-32">
      <div aria-hidden="true">
        <div className="glow-shape glow-indigo -left-40 top-10 size-[30rem]" />
        <div className="glow-shape glow-apricot -right-32 bottom-10 size-[24rem]" />
      </div>
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <motion.div {...pop(0)} className="mb-14 max-w-3xl">
          <div className="eyebrow mb-5 flex items-center gap-3">
            <span className="h-px w-8 bg-violet-500" />
            Expertise
          </div>
          <h2 className="font-display text-4xl font-medium tracking-[-0.025em] text-mist-100 md:text-6xl">
            Three things I do <span className="serif-accent">well</span>
          </h2>
          <p className="mt-5 text-base leading-relaxed text-mist-400 md:text-lg">
            Building the interfaces, wiring the intelligence, and automating the enterprise.
          </p>
        </motion.div>

        <div className="grid gap-4 lg:grid-cols-6">
          {expertisePillars.map((p, i) => {
            const m = meta[p.id as keyof typeof meta];
            const Icon = m.icon;
            const big = p.id === "servicenow";
            return (
              <motion.div key={p.id} {...pop(i + 1)} className={m.area}>
                <Spotlight className="group flex h-full flex-col p-7 md:p-9">
                  <div className="flex items-center justify-between">
                    <span className="flex size-12 items-center justify-center rounded-2xl border border-line bg-overlay text-violet-400">
                      <Icon className="size-5" />
                    </span>
                    <span className="eyebrow">{p.projectCount} projects</span>
                  </div>

                  <h3
                    className={`mt-8 font-display font-medium leading-tight tracking-tight text-mist-100 ${
                      "text-3xl md:text-4xl"
                    }`}
                  >
                    {p.title}
                  </h3>
                  <p className="mt-4 max-w-xl text-sm leading-relaxed text-mist-400 md:text-base">
                    {p.description}
                  </p>

                  <ul
                    className={`mt-6 gap-x-8 gap-y-2 text-sm text-mist-200 ${
                      big ? "grid sm:grid-cols-2" : "space-y-2"
                    }`}
                  >
                    {p.capabilities.map((c) => (
                      <li key={c} className="flex gap-2.5">
                        <span aria-hidden="true" className="mt-2 size-1 shrink-0 rounded-full bg-violet-500" />
                        {c}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-auto flex flex-wrap items-end justify-between gap-4 pt-8">
                    <div className="flex flex-wrap gap-1.5">
                      {p.tools.map((t) => (
                        <span
                          key={t}
                          className="rounded-full border border-line px-2.5 py-0.5 font-mono text-[10.5px] text-mist-300"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                    <Link
                      href={m.href}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-mist-100 transition-colors hover:text-violet-400"
                    >
                      Explore
                      <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </Link>
                  </div>
                </Spotlight>
              </motion.div>
            );
          })}

          <motion.div {...pop(4)} className="lg:col-span-2">
            <Spotlight className="flex h-full items-center justify-between gap-6 p-7 md:p-9">
              <div className="min-w-0">
                <div className="eyebrow">Shipped across all three</div>
                <div className="mt-2 font-display text-6xl font-medium tracking-tight text-mist-100">
                  <Counter target={total} />
                  <span className="serif-accent">+</span>
                </div>
                <p className="mt-2 text-sm text-mist-400">project deliverables, from internship to ML models.</p>
              </div>
              <Link
                href="/projects"
                aria-label="Browse all projects"
                className="flex size-14 shrink-0 items-center justify-center rounded-full bg-violet-500 text-[color:var(--on-accent)] transition-transform hover:scale-105 hover:-rotate-12"
              >
                <ArrowUpRight className="size-7" />
              </Link>
            </Spotlight>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
