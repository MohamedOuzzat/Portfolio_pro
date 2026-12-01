"use client";

import { motion } from "framer-motion";

export function SkillBar({
  name,
  level,
  pct,
  color,
  gradientTo,
  blurb,
  delay,
}: {
  name: string;
  level: string;
  pct: number;
  color: string;
  gradientTo: string;
  blurb: string;
  delay: number;
}) {
  return (
    <div>
      <div className="mb-1.5 flex items-center justify-between">
        <span className="flex items-center gap-2 text-sm font-medium text-mist-100">
          <span
            className="inline-block size-1.5 rounded-full"
            style={{ background: color, boxShadow: `0 0 8px ${color}` }}
          />
          {name}
        </span>
        <span
          className="rounded border px-1.5 py-0.5 font-mono text-[10px]"
          style={{
            color,
            borderColor: `${color}35`,
            background: `${color}12`,
          }}
        >
          {level}
        </span>
      </div>
      <div className="h-1.5 overflow-hidden rounded-full bg-overlay-strong">
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: pct / 100 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 1.0, delay, ease: [0.22, 1, 0.36, 1] }}
          className="h-full origin-left rounded-full"
          style={{
            background: `linear-gradient(90deg, ${color}, ${gradientTo})`,
            boxShadow: `0 0 12px ${color}55`,
          }}
        />
      </div>
      <p className="mt-1 text-[11px] text-mist-500">{blurb}</p>
    </div>
  );
}
