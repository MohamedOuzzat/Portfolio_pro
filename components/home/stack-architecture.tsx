"use client";

import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { skillCategories } from "@/data/skills";
import { cn } from "@/lib/utils";

/** Interactive stack explorer: pick a domain, watch each skill level draw itself. */
export function StackArchitecture() {
  const [active, setActive] = useState(skillCategories[0].id);
  const group = skillCategories.find((g) => g.id === active) ?? skillCategories[0];

  return (
    <section className="relative border-y border-line bg-ink-900/40 py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="mb-14 max-w-3xl">
          <div className="eyebrow mb-5 flex items-center gap-3">
            <span className="h-px w-8 bg-violet-500" />
            Technical stack
          </div>
          <h2 className="font-display text-4xl font-medium tracking-[-0.025em] text-mist-100 md:text-6xl">
            The stack, <span className="serif-accent">in motion</span>
          </h2>
          <p className="mt-5 text-base leading-relaxed text-mist-400 md:text-lg">
            Seven domains backed by hands-on projects and training. Pick one to see how I rate each skill.
          </p>
        </div>

        <div className="grid gap-10 lg:grid-cols-[320px_1fr] lg:gap-16">
          <div
            role="tablist"
            aria-label="Skill domains"
            className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 lg:mx-0 lg:flex-col lg:gap-0 lg:overflow-visible lg:px-0"
          >
            {skillCategories.map((g, i) => {
              const on = g.id === active;
              return (
                <button
                  key={g.id}
                  type="button"
                  role="tab"
                  aria-selected={on}
                  onClick={() => setActive(g.id)}
                  className={cn(
                    "group flex shrink-0 items-baseline gap-3 rounded-full border px-4 py-2.5 text-left transition-colors lg:rounded-none lg:border-0 lg:border-b lg:border-line lg:px-0 lg:py-4",
                    on
                      ? "border-violet-500 text-mist-100"
                      : "border-line text-mist-400 hover:text-mist-100"
                  )}
                >
                  <span className="font-mono text-[11px] text-mist-500">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span
                    className={cn(
                      "font-display text-lg transition-transform lg:text-2xl lg:group-hover:translate-x-1",
                      on && "lg:translate-x-2 lg:text-violet-400"
                    )}
                  >
                    {g.title}
                  </span>
                </button>
              );
            })}
          </div>

          <div role="tabpanel" aria-live="polite" className="min-h-[26rem]">
            <AnimatePresence mode="wait">
              <motion.div
                key={group.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.3 }}
              >
                <p className="font-mono text-xs uppercase tracking-[0.12em] text-mist-400">
                  {group.subtitle}
                </p>
                <ul className="mt-6 divide-y divide-line border-y border-line">
                  {group.skills.map((s, i) => {
                    const Icon = s.icon;
                    return (
                      <li key={s.name} className="grid grid-cols-[1fr_auto] items-center gap-x-4 gap-y-2 py-4 sm:grid-cols-[11rem_1fr_3rem]">
                        <span className="flex items-center gap-2.5 text-sm font-medium text-mist-100">
                          <Icon className="size-4 shrink-0 text-violet-400" />
                          {s.name}
                        </span>
                        <span className="font-mono text-xs text-mist-400 sm:order-3 sm:text-right">
                          {s.pct}%
                        </span>
                        <span
                          role="img"
                          aria-label={`${s.name}: ${s.level}, ${s.pct} percent`}
                          className="col-span-2 h-1.5 overflow-hidden rounded-full bg-overlay-strong sm:col-span-1 sm:order-2"
                        >
                          <span
                            className="block h-full origin-left rounded-full bg-gradient-to-r from-violet-500 to-cyan-400"
                            style={{
                              width: `${s.pct}%`,
                              animation: `bar-grow 0.9s cubic-bezier(0.22,1,0.36,1) ${i * 0.06}s both`,
                            }}
                          />
                        </span>
                      </li>
                    );
                  })}
                </ul>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        <div className="mt-12 flex justify-end">
          <Link
            href="/skills"
            className="group inline-flex items-center gap-2 text-sm font-semibold text-mist-100 hover:text-violet-400"
          >
            Explore the full skills matrix
            <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
