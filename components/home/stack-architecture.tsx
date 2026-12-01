"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { GlowCard } from "@/components/motion/glow-card";
import { skillCategories } from "@/data/skills";

const bentoSpans: Record<string, string> = {
  frontend: "lg:col-span-6",
  backend: "lg:col-span-6",
  databases: "lg:col-span-4",
  "data-science": "lg:col-span-4",
  "cloud-tools": "lg:col-span-4",
  ai: "lg:col-span-6",
  enterprise: "lg:col-span-6",
};

export function StackArchitecture() {
  return (
    <section className="relative overflow-hidden py-24 md:py-32">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        {[
          { top: "12%", left: "10%", size: 320, delay: "0s", color: "rgba(139,92,246,0.10)" },
          { top: "58%", left: "68%", size: 380, delay: "-4s", color: "rgba(34,211,238,0.08)" },
        ].map((b, i) => (
          <div
            key={i}
            className="animate-aurora absolute rounded-full blur-[120px]"
            style={{
              top: b.top,
              left: b.left,
              width: b.size,
              height: b.size,
              background: b.color,
              animationDelay: b.delay,
            }}
          />
        ))}
      </div>

      <div className="relative mx-auto max-w-7xl px-5 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          className="mb-14 max-w-3xl"
        >
          <div className="mb-4 flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-violet-400">
            <span className="h-px w-8 bg-violet-500/50" />
            {"// technical stack"}
          </div>
          <h2 className="font-display text-4xl font-bold tracking-tight text-mist-100 md:text-5xl">
            The <span className="text-gradient">stack</span> as a system
          </h2>
          <p className="mt-5 text-base leading-relaxed text-mist-400 md:text-lg">
            Seven core domains backed by hands-on projects, university foundations, and
            enterprise ServiceNow training.
          </p>
        </motion.div>

        {/* Bento Grid covering all 7 verified skill categories */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-12">
          {skillCategories.map((group, gi) => (
            <motion.div
              key={group.id}
              initial={{ opacity: 0, scale: 0.97, y: 18 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.55, delay: gi * 0.05 }}
              className={`sm:col-span-1 ${bentoSpans[group.id] ?? "lg:col-span-4"}`}
            >
              <GlowCard color={`${group.color}22`} className="h-full p-6">
                <div className="mb-4 flex items-center justify-between gap-2">
                  <div>
                    <h3
                      className="font-display text-lg font-bold"
                      style={{ color: group.color }}
                    >
                      {group.title}
                    </h3>
                    <p className="font-mono text-[11px] text-mist-500">
                      {group.subtitle}
                    </p>
                  </div>
                  <span className="rounded-md border border-line bg-overlay px-2 py-0.5 font-mono text-[10px] text-mist-500">
                    {group.skills.length} skills
                  </span>
                </div>

                <div className="flex flex-wrap gap-2">
                  {group.skills.map((skill) => {
                    const Icon = skill.icon;
                    return (
                      <span
                        key={skill.name}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-line bg-overlay px-3 py-1.5 font-mono text-xs text-mist-200 transition-colors hover:border-violet-500/40"
                      >
                        <Icon
                          className="size-3.5 shrink-0"
                          style={{ color: skill.color }}
                        />
                        {skill.name}
                      </span>
                    );
                  })}
                </div>
              </GlowCard>
            </motion.div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-6 border-t border-line pt-8 md:flex-row">
          <div className="flex items-center gap-3 font-mono text-xs text-mist-500">
            <span className="relative inline-flex size-2.5 items-center justify-center">
              <span className="absolute inline-flex size-2.5 animate-ping rounded-full bg-violet-400 opacity-60" />
              <span className="relative size-2 rounded-full bg-violet-400" />
            </span>
            Full-Stack · AI &amp; Machine Learning · ServiceNow
          </div>
          <Link
            href="/skills"
            className="group inline-flex items-center gap-2 text-sm font-semibold text-mist-400 transition-colors hover:text-cyan-400"
          >
            Explore the full skills matrix
            <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
