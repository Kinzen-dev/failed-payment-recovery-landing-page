"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";

const painPoints = [
  {
    stat: "40%",
    accent: "#14b8a6",
    description:
      "of failures are expired cards — retrying in 24h doesn't help, the card is still expired",
  },
  {
    stat: "35%",
    accent: "#059669",
    description:
      "are insufficient funds — you need to retry around payday, not on a fixed schedule",
  },
  {
    stat: "<30%",
    accent: "#f97316",
    description:
      "recovered by Stripe's built-in retry, which treats every failure the same — leaving revenue on the table",
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.18,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" as const },
  },
};

const headlineVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" as const } },
};

export default function Problem() {
  const [lostAmount, setLostAmount] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-80px" });

  useEffect(() => {
    const interval = setInterval(() => {
      setLostAmount((prev) => prev + 0.12);
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section
      id="problem"
      ref={sectionRef}
      className="relative w-full bg-[#0a0a0a] py-24 px-4 overflow-hidden"
    >
      {/* Subtle radial glow background */}
      <div
        className="pointer-events-none absolute inset-0"
        aria-hidden="true"
        style={{
          background:
            "radial-gradient(ellipse 60% 40% at 50% 10%, rgba(5,150,105,0.08) 0%, transparent 70%)",
        }}
      />

      <div className="relative mx-auto max-w-5xl flex flex-col items-center gap-16">
        {/* Headline */}
        <motion.div
          className="text-center"
          variants={headlineVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          <h2 className="text-4xl sm:text-5xl font-bold tracking-tight text-white leading-tight">
            The Revenue Leak{" "}
            <span className="text-[#059669]">You Can&apos;t See</span>
          </h2>
          <p className="mt-4 text-white/50 text-lg max-w-xl mx-auto">
            Most SaaS teams retry failed payments on a schedule. The data shows
            that&apos;s exactly the wrong approach.
          </p>
        </motion.div>

        {/* Pain point cards */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {painPoints.map((point, i) => (
            <motion.div
              key={i}
              variants={cardVariants}
              className="relative flex flex-col gap-4 rounded-2xl border border-white/10 bg-white/5 p-8 backdrop-blur-md"
              style={{
                boxShadow: `0 0 0 1px ${point.accent}18, 0 4px 32px 0 rgba(0,0,0,0.4)`,
              }}
            >
              {/* Accent top bar */}
              <div
                className="absolute top-0 left-8 right-8 h-[2px] rounded-full opacity-70"
                style={{ background: point.accent }}
                aria-hidden="true"
              />

              {/* Stat */}
              <span
                className="text-5xl font-extrabold tracking-tight leading-none"
                style={{ color: point.accent }}
              >
                {point.stat}
              </span>

              {/* Description */}
              <p className="text-white/70 text-base leading-relaxed">
                {point.description}
              </p>
            </motion.div>
          ))}
        </motion.div>

        {/* Animated money counter */}
        <motion.div
          className="flex flex-col items-center gap-3 text-center"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.7, delay: 0.55, ease: "easeOut" }}
        >
          <p className="text-white/40 text-sm uppercase tracking-widest font-semibold">
            Right now, across the SaaS industry
          </p>
          <div
            className="relative rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md px-10 py-7 flex flex-col items-center gap-1"
            style={{
              boxShadow:
                "0 0 0 1px rgba(239,68,68,0.15), 0 4px 48px 0 rgba(239,68,68,0.08)",
            }}
          >
            <span
              className="text-5xl sm:text-6xl font-black tabular-nums tracking-tighter"
              style={{
                color: "#ef4444",
                textShadow: "0 0 32px rgba(239,68,68,0.45)",
              }}
            >
              ${lostAmount.toFixed(2)}
              <span className="text-2xl font-bold opacity-80">/sec</span>
            </span>
            <span className="text-white/50 text-sm mt-1">
              lost to failed payments that could have been recovered
            </span>
          </div>
          <p className="text-white/25 text-xs max-w-xs">
            Based on industry estimates: $48B annual SaaS revenue lost to
            involuntary churn.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
