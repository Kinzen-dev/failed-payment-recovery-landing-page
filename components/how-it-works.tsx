"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { easeOutQuad } from "@/lib/animations";

const steps = [
  {
    number: "01",
    title: "Connect Stripe",
    description:
      "One-click OAuth. No code changes. Takes 30 seconds.",
    icon: (
      <svg
        width="48"
        height="48"
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <path
          d="M30 6L42 18L30 30"
          stroke="url(#plug-gradient)"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M42 18H20C13.373 18 8 23.373 8 30V36"
          stroke="url(#plug-gradient)"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <rect
          x="4"
          y="36"
          width="8"
          height="6"
          rx="1"
          stroke="url(#plug-gradient)"
          strokeWidth="2.5"
        />
        <line
          x1="7"
          y1="34"
          x2="7"
          y2="36"
          stroke="url(#plug-gradient)"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <line
          x1="11"
          y1="34"
          x2="11"
          y2="36"
          stroke="url(#plug-gradient)"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <defs>
          <linearGradient id="plug-gradient" x1="4" y1="6" x2="42" y2="42" gradientUnits="userSpaceOnUse">
            <stop stopColor="#10b981" />
            <stop offset="1" stopColor="#14b8a6" />
          </linearGradient>
        </defs>
      </svg>
    ),
  },
  {
    number: "02",
    title: "We Classify & Retry",
    description:
      "Our engine categorizes every failure and applies the optimal retry strategy. Expired cards, insufficient funds, bank declines — each gets different timing.",
    icon: (
      <svg
        width="48"
        height="48"
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <ellipse
          cx="24"
          cy="20"
          rx="14"
          ry="10"
          stroke="url(#brain-gradient)"
          strokeWidth="2.5"
        />
        <path
          d="M10 20c0 2-2 4-2 7s2 5 5 5"
          stroke="url(#brain-gradient)"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <path
          d="M38 20c0 2 2 4 2 7s-2 5-5 5"
          stroke="url(#brain-gradient)"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <path
          d="M24 30v8"
          stroke="url(#brain-gradient)"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <path
          d="M18 38h12"
          stroke="url(#brain-gradient)"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <path
          d="M17 16c0 0 3 3 7 3s7-3 7-3"
          stroke="url(#brain-gradient)"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M24 10v4"
          stroke="url(#brain-gradient)"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <circle cx="24" cy="8" r="2" fill="url(#brain-gradient)" />
        <defs>
          <linearGradient id="brain-gradient" x1="8" y1="8" x2="40" y2="40" gradientUnits="userSpaceOnUse">
            <stop stopColor="#10b981" />
            <stop offset="1" stopColor="#14b8a6" />
          </linearGradient>
        </defs>
      </svg>
    ),
  },
  {
    number: "03",
    title: "Revenue Comes Back",
    description:
      "Failed payments recovered automatically. Dunning emails handle the rest. Watch your recovery dashboard grow.",
    icon: (
      <svg
        width="48"
        height="48"
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <polyline
          points="6,36 16,24 24,28 36,14 42,18"
          stroke="url(#chart-gradient)"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M38 10l4 4-4 4"
          stroke="url(#chart-gradient)"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M6 42h36"
          stroke="url(#chart-gradient)"
          strokeWidth="2"
          strokeLinecap="round"
          opacity="0.4"
        />
        <text
          x="18"
          y="46"
          fontSize="10"
          fill="url(#chart-gradient)"
          fontFamily="sans-serif"
          fontWeight="bold"
        >
          $
        </text>
        <circle cx="8" cy="35" r="2" fill="url(#chart-gradient)" />
        <circle cx="24" cy="27" r="2" fill="url(#chart-gradient)" />
        <circle cx="36" cy="15" r="2" fill="url(#chart-gradient)" />
        <defs>
          <linearGradient id="chart-gradient" x1="6" y1="10" x2="42" y2="42" gradientUnits="userSpaceOnUse">
            <stop stopColor="#10b981" />
            <stop offset="1" stopColor="#14b8a6" />
          </linearGradient>
        </defs>
      </svg>
    ),
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, x: -40 },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.6,
      ease: easeOutQuad,
    },
  },
};

const lineVariants = {
  hidden: { scaleX: 0, scaleY: 0 },
  visible: {
    scaleX: 1,
    scaleY: 1,
    transition: {
      duration: 0.8,
      ease: "easeOut" as const,
      delay: 0.3,
    },
  },
};

export default function HowItWorks() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  return (
    <section
      id="how-it-works"
      ref={sectionRef}
      className="relative py-24 bg-[#0a0a0a] overflow-hidden"
    >
      {/* Subtle background gradient orbs */}
      <div
        className="absolute top-0 left-1/4 w-[500px] h-[500px] rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(16,185,129,0.05) 0%, transparent 70%)",
          transform: "translateY(-50%)",
        }}
      />
      <div
        className="absolute bottom-0 right-1/4 w-[400px] h-[400px] rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(20,184,166,0.05) 0%, transparent 70%)",
          transform: "translateY(50%)",
        }}
      />

      <div className="relative mx-auto max-w-6xl px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="text-center mb-20"
        >
          <p
            className="text-sm font-semibold uppercase tracking-widest mb-4"
            style={{ color: "#10b981" }}
          >
            How It Works
          </p>
          <h2
            className="text-4xl font-bold tracking-tight text-white md:text-5xl"
            style={{ letterSpacing: "-0.02em" }}
          >
            Three Steps to Recover{" "}
            <span
              style={{
                background: "linear-gradient(90deg, #10b981, #14b8a6)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Lost Revenue
            </span>
          </h2>
        </motion.div>

        {/* Steps grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="relative grid grid-cols-1 md:grid-cols-3 gap-0"
        >
          {steps.map((step, index) => (
            <div key={step.number} className="relative flex flex-col items-center md:items-stretch">
              {/* Step card */}
              <motion.div
                variants={cardVariants}
                className="relative flex-1 flex flex-col p-8 mx-0 md:mx-3 rounded-2xl group"
                style={{
                  background:
                    "linear-gradient(135deg, rgba(255,255,255,0.04) 0%, rgba(255,255,255,0.01) 100%)",
                  border: "1px solid rgba(255,255,255,0.07)",
                  backdropFilter: "blur(12px)",
                  WebkitBackdropFilter: "blur(12px)",
                  boxShadow:
                    "0 4px 24px rgba(0,0,0,0.3), inset 0 1px 0 rgba(255,255,255,0.05)",
                }}
              >
                {/* Hover glow */}
                <div
                  className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                  style={{
                    background:
                      "linear-gradient(135deg, rgba(16,185,129,0.06) 0%, rgba(20,184,166,0.04) 100%)",
                    border: "1px solid rgba(16,185,129,0.15)",
                  }}
                />

                {/* Faded step number */}
                <div
                  className="absolute top-4 right-6 text-7xl font-black select-none pointer-events-none leading-none"
                  style={{
                    color: "rgba(255,255,255,0.03)",
                    fontSize: "5.5rem",
                    fontVariantNumeric: "tabular-nums",
                  }}
                >
                  {step.number}
                </div>

                {/* Icon */}
                <div
                  className="relative mb-6 flex items-center justify-center w-16 h-16 rounded-xl"
                  style={{
                    background:
                      "linear-gradient(135deg, rgba(16,185,129,0.12) 0%, rgba(20,184,166,0.08) 100%)",
                    border: "1px solid rgba(16,185,129,0.2)",
                  }}
                >
                  {step.icon}
                </div>

                {/* Step label */}
                <div
                  className="text-xs font-bold uppercase tracking-widest mb-2"
                  style={{ color: "#10b981" }}
                >
                  Step {step.number}
                </div>

                {/* Title */}
                <h3 className="text-xl font-bold text-white mb-3">
                  {step.title}
                </h3>

                {/* Description */}
                <p
                  className="text-sm leading-relaxed"
                  style={{ color: "rgba(255,255,255,0.5)" }}
                >
                  {step.description}
                </p>
              </motion.div>

              {/* Connector line — horizontal on desktop (between cards), vertical on mobile */}
              {index < steps.length - 1 && (
                <>
                  {/* Desktop: horizontal connector (absolutely positioned between cards) */}
                  <div className="hidden md:flex absolute top-[4.5rem] right-0 translate-x-1/2 z-10 items-center justify-center w-6">
                    <motion.div
                      variants={lineVariants}
                      className="flex flex-col items-center gap-1"
                      style={{ originX: 0 }}
                    >
                      <div
                        className="w-[1px] h-6"
                        style={{
                          background:
                            "linear-gradient(180deg, #10b981, #14b8a6)",
                        }}
                      />
                      <svg
                        width="14"
                        height="14"
                        viewBox="0 0 14 14"
                        fill="none"
                        style={{ flexShrink: 0 }}
                      >
                        <path
                          d="M7 1v12M7 13l-4-4M7 13l4-4"
                          stroke="url(#arrow-grad)"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                        <defs>
                          <linearGradient
                            id="arrow-grad"
                            x1="7"
                            y1="1"
                            x2="7"
                            y2="13"
                            gradientUnits="userSpaceOnUse"
                          >
                            <stop stopColor="#10b981" />
                            <stop offset="1" stopColor="#14b8a6" />
                          </linearGradient>
                        </defs>
                      </svg>
                    </motion.div>
                  </div>

                  {/* Mobile: vertical connector between cards */}
                  <div className="md:hidden flex flex-col items-center my-4 h-12">
                    <motion.div
                      variants={lineVariants}
                      className="flex flex-col items-center gap-1"
                      style={{ originY: 0 }}
                    >
                      <div
                        className="w-[2px] h-8 rounded-full"
                        style={{
                          background:
                            "linear-gradient(180deg, #10b981, #14b8a6)",
                        }}
                      />
                      <svg
                        width="14"
                        height="10"
                        viewBox="0 0 14 10"
                        fill="none"
                      >
                        <path
                          d="M7 0v8M7 8L3 4M7 8l4-4"
                          stroke="url(#arrow-grad-mobile)"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                        <defs>
                          <linearGradient
                            id="arrow-grad-mobile"
                            x1="7"
                            y1="0"
                            x2="7"
                            y2="8"
                            gradientUnits="userSpaceOnUse"
                          >
                            <stop stopColor="#10b981" />
                            <stop offset="1" stopColor="#14b8a6" />
                          </linearGradient>
                        </defs>
                      </svg>
                    </motion.div>
                  </div>
                </>
              )}
            </div>
          ))}
        </motion.div>

        {/* Bottom CTA hint */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.8 }}
          className="mt-16 text-center"
        >
          <p
            className="text-sm"
            style={{ color: "rgba(255,255,255,0.35)" }}
          >
            Average setup time:{" "}
            <span style={{ color: "#10b981" }} className="font-semibold">
              under 2 minutes
            </span>
            . No engineering required.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
