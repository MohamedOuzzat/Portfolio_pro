"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { AnimatePresence, motion, useMotionValue, useSpring } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { projects } from "@/data/projects";

/** Selected work as a numbered index: every featured project visible at once. */
export function CaseStudies() {
  const featured = projects.filter((p) => p.featured);
  const rest = Math.max(0, projects.length - featured.length);
  const [hover, setHover] = useState<string | null>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const x = useSpring(mx, { stiffness: 260, damping: 28, mass: 0.4 });
  const y = useSpring(my, { stiffness: 260, damping: 28, mass: 0.4 });
  const preview = featured.find((p) => p.slug === hover && p.image);

  return (
    <section className="relative py-24 md:py-32" aria-labelledby="work-heading">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <div className="eyebrow mb-5 flex items-center gap-3">
              <span className="h-px w-8 bg-violet-500" />
              Selected work
            </div>
            <h2
              id="work-heading"
              className="font-display text-4xl font-medium tracking-[-0.025em] text-mist-100 md:text-6xl"
            >
              Things I&apos;ve <span className="serif-accent">built</span>
            </h2>
          </div>
          <p className="max-w-sm text-base leading-relaxed text-mist-400">
            Full-stack platforms, machine learning, computer vision, NLP and
            forecasting, mostly shipped in 2026.
          </p>
        </div>

        <ol
          className="mt-14 border-t border-line"
          onMouseMove={(e) => {
            mx.set(e.clientX + 28);
            my.set(e.clientY - 120);
          }}
          onMouseLeave={() => setHover(null)}
        >
          {featured.map((p, i) => (
            <motion.li
              key={p.slug}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.45, delay: Math.min(i, 4) * 0.04 }}
              className="border-b border-line"
            >
              <Link
                href={`/projects/${p.slug}`}
                onMouseEnter={() => setHover(p.slug)}
                onFocus={() => setHover(p.slug)}
                onBlur={() => setHover(null)}
                className="project-row group grid grid-cols-[auto_1fr_auto] items-start gap-x-4 gap-y-3 py-6 md:grid-cols-[4rem_1.2fr_1fr_auto] md:items-center md:gap-x-8 md:px-3 md:py-7"
              >
                <span className="pt-1.5 font-mono text-xs text-mist-500 md:pt-0">
                  {String(i + 1).padStart(2, "0")}
                </span>

                <div className="min-w-0">
                  <h3 className="font-display text-2xl font-medium tracking-tight text-mist-100 transition-[color,transform] duration-500 group-hover:translate-x-2 group-hover:text-violet-400 md:text-3xl">
                    {p.name.split(" – ")[0]}
                  </h3>
                  <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-mist-400">
                    {p.name.includes(" – ") ? p.name.split(" – ")[1] + ". " : ""}
                    {p.description}
                  </p>
                </div>

                <div className="col-span-2 col-start-2 flex flex-wrap gap-1.5 md:col-span-1 md:col-start-auto">
                  {p.stack.slice(0, 4).map((s) => (
                    <span
                      key={s}
                      className="rounded-full border border-line px-2.5 py-0.5 font-mono text-[10.5px] text-mist-300"
                    >
                      {s}
                    </span>
                  ))}
                </div>

                <div className="col-start-3 row-start-1 flex items-center gap-4 md:col-start-auto md:row-start-auto">
                  <span className="hidden font-mono text-xs text-mist-500 lg:inline">
                    {p.year}
                  </span>
                  <span className="flex size-10 items-center justify-center rounded-full border border-line text-mist-300 transition-all group-hover:border-violet-500 group-hover:bg-violet-500 group-hover:text-[color:var(--on-accent)]">
                    <ArrowUpRight className="size-4" />
                  </span>
                </div>
              </Link>
            </motion.li>
          ))}
        </ol>

        {/* Cursor-following preview (fine pointers only) */}
        <motion.div
          aria-hidden="true"
          style={{ x, y }}
          className="pointer-events-none fixed left-0 top-0 z-40 hidden h-[215px] w-[340px] [@media(pointer:fine)]:block"
        >
          <AnimatePresence mode="wait">
            {preview?.image && (
              <motion.div
                key={preview.slug}
                initial={{ opacity: 0, scale: 0.92, rotate: -2 }}
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.25 }}
                className="relative h-full w-full overflow-hidden rounded-2xl border border-line-strong shadow-2xl"
              >
                <Image src={preview.image} alt="" fill sizes="340px" className="object-cover" />
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        <div className="mt-10 flex justify-end">
          <Link
            href="/projects"
            className="group inline-flex items-center gap-2 text-sm font-semibold text-mist-100 hover:text-violet-400"
          >
            Browse all {projects.length} projects{rest ? ` (+${rest} more)` : ""}
            <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
