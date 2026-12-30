"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, type ReactNode } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { ArrowUpRight, Download, Mail } from "lucide-react";
import { Counter } from "@/components/motion/counter";
import { Magnetic } from "@/components/motion/magnetic";
import { PrismShader } from "@/components/motion/prism-shader";
// import { SunsetGradient } from "@/components/motion/sunset-gradient"; // alternate hero background
import { site, heroStats } from "@/data/site";
import { projects } from "@/data/projects";

const featuredCount = projects.filter((p) => p.featured).length;
const ease = [0.22, 1, 0.36, 1] as const;

const rise = (delay: number) => ({
  initial: { opacity: 0, y: 18 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay, ease },
});

/** One masked line: the text slides up from behind its own baseline. */
function Line({ children, delay }: { children: ReactNode; delay: number }) {
  return (
    <span className="block overflow-hidden pb-[0.1em]">
      <motion.span
        className="block"
        initial={{ y: "108%" }}
        animate={{ y: 0 }}
        transition={{ duration: 0.95, delay, ease }}
      >
        {children}
      </motion.span>
    </span>
  );
}

const ticker = ["Full-Stack", "AI & Machine Learning", "ServiceNow", "Next.js", "Python", "Laravel"];

/** Editorial hero with scroll-driven depth: title, portrait and ticker move at different speeds. */
export function BootSequence() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const r = reduce ? 0 : 1;
  const titleY = useTransform(scrollYProgress, [0, 1], [0, -90 * r]);
  const imgY = useTransform(scrollYProgress, [0, 1], [0, 70 * r]);
  const imgScale = useTransform(scrollYProgress, [0, 1], [1, 1 + 0.07 * r]);
  const tickerX = useTransform(scrollYProgress, [0, 1], ["0%", `${-18 * r}%`]);
  const fade = useTransform(scrollYProgress, [0, 0.75], [1, reduce ? 1 : 0]);

  return (
    <section ref={ref} className="relative overflow-hidden pt-28 md:pt-32">
      <PrismShader />
      {/* <SunsetGradient /> */}

      <div className="relative mx-auto grid w-full max-w-7xl gap-12 px-5 pb-16 md:px-8 lg:grid-cols-[1.35fr_0.65fr] lg:items-end lg:gap-16 lg:pb-24">
        <motion.div style={{ y: titleY, opacity: fade }}>
          <motion.p
            {...rise(0.05)}
            className="eyebrow inline-flex flex-wrap items-center gap-x-3 gap-y-1"
          >
            <span className="inline-flex items-center gap-2">
              <span className="relative flex size-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-70" />
                <span className="relative inline-flex size-2 rounded-full bg-emerald-400" />
              </span>
              Available for work
            </span>
            <span aria-hidden="true">·</span>
            <span>{site.location}</span>
          </motion.p>

          <h1 className="mt-6 font-display text-[clamp(3rem,9.5vw,8rem)] font-medium leading-[0.92] tracking-[-0.035em] text-mist-100">
            <Line delay={0.1}>Mohamed</Line>
            <Line delay={0.22}>
              <span className="serif-accent">Ouzzat</span>
              <span className="text-violet-500">.</span>
            </Line>
          </h1>

          <motion.p
            {...rise(0.45)}
            className="mt-8 max-w-xl text-lg leading-relaxed text-mist-200 md:text-xl"
          >
            I build web products and intelligent systems: full-stack apps,
            machine learning, and enterprise workflows on ServiceNow.
          </motion.p>
          <motion.p
            {...rise(0.52)}
            className="mt-3 font-mono text-xs uppercase tracking-[0.12em] text-mist-200"
          >
            Full-Stack Developer · AI &amp; ML Enthusiast · ServiceNow Developer
          </motion.p>

          <motion.div
            {...rise(0.62)}
            className="mt-9 flex flex-wrap items-center gap-3"
          >
            <Magnetic strength={0.2}>
              <Link
                href="/projects"
                className="btn-accent group inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold"
              >
                See my work
                <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </Magnetic>
            <Magnetic strength={0.15}>
              <a
                href={site.cv}
                download
                className="group inline-flex items-center gap-2 rounded-full border border-line-strong px-6 py-3.5 text-sm font-semibold text-mist-100 transition-colors hover:bg-overlay-strong"
              >
                Download CV
                <Download className="size-4 transition-transform group-hover:translate-y-0.5" />
              </a>
            </Magnetic>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-3 py-3.5 text-sm font-semibold text-mist-300 transition-colors hover:text-violet-400"
            >
              <Mail className="size-4" />
              <span className="link-underline">Get in touch</span>
            </Link>
          </motion.div>
        </motion.div>

        <motion.figure
          style={{ y: imgY }}
          className="relative mx-auto w-full max-w-[340px] lg:mx-0 lg:ml-auto"
        >
          <motion.div
            initial={{ clipPath: "inset(100% 0 0 0 round 28px)", opacity: 1 }}
            animate={{ clipPath: "inset(0% 0 0 0 round 28px)" }}
            transition={{ duration: 1.1, delay: 0.25, ease }}
            className="overflow-hidden rounded-[1.75rem] border border-line-strong bg-ink-900"
          >
            <motion.div style={{ scale: imgScale }}>
              <Image
                src="/images/profile.jpg"
                alt="Mohamed Ouzzat — Full-Stack Developer, AI & Machine Learning Enthusiast, and ServiceNow Developer from Marrakech, Morocco"
                width={480}
                height={520}
                sizes="340px"
                priority
                className="h-auto w-full object-cover"
              />
            </motion.div>
          </motion.div>
          <figcaption className="mt-3 flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.12em] text-mist-400">
            <span>{site.name}</span>
            <span className="text-violet-400">CSA · 2026</span>
          </figcaption>
        </motion.figure>
      </div>

      {/* Scroll-linked outlined ticker */}
      <motion.div
        aria-hidden="true"
        style={{ x: tickerX }}
        className="relative select-none whitespace-nowrap pb-8 font-display text-[clamp(3rem,8vw,6.5rem)] font-medium leading-none tracking-tight"
      >
        {[...ticker, ...ticker].map((t, i) => (
          <span key={i} className="mr-8 inline-flex items-center gap-8">
            <span className={i % 3 === 0 ? "text-mist-100" : "outline-text"}>{t}</span>
            <span className="text-violet-500">✦</span>
          </span>
        ))}
      </motion.div>

      {/* Facts strip */}
      <motion.div {...rise(0.8)} className="relative border-y border-line">
        <dl className="mx-auto grid max-w-7xl grid-cols-2 divide-x divide-line md:grid-cols-4 md:px-8">
          {heroStats.map((s) => (
            <div key={s.label} className="px-5 py-6 md:px-8 md:first:pl-0">
              <dt className="eyebrow">{s.label}</dt>
              <dd className="mt-1 font-display text-4xl font-medium tracking-tight text-mist-100">
                <Counter
                  target={s.label === "Featured Projects" ? featuredCount : s.value}
                  suffix={s.suffix}
                />
              </dd>
            </div>
          ))}
        </dl>
      </motion.div>
    </section>
  );
}
