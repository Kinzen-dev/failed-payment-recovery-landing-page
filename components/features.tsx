"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { easeOutExpo } from "@/lib/animations";

const features = [
  {
    title: "Smart Retry Engine",
    description:
      "Not all failures are equal. We retry expired cards on a 3-14 day cycle, insufficient funds around payday, and skip cards reported lost or stolen.",
    icon: (
      <svg
        width="48"
        height="48"
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        {/* Clock face */}
        <circle
          cx="24"
          cy="24"
          r="14"
          stroke="#059669"
          strokeWidth="2.2"
          fill="none"
        />
        {/* Clock hands */}
        <line
          x1="24"
          y1="24"
          x2="24"
          y2="14"
          stroke="#34d399"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <line
          x1="24"
          y1="24"
          x2="31"
          y2="28"
          stroke="#34d399"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        {/* Circular arrow arc — top-right */}
        <path
          d="M34 10 Q42 16 40 26"
          stroke="#14b8a6"
          strokeWidth="2"
          strokeLinecap="round"
          fill="none"
        />
        {/* Arrow head */}
        <polyline
          points="37,26 40,26 40,23"
          stroke="#14b8a6"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
      </svg>
    ),
  },
  {
    title: "Dunning Email Sequences",
    description:
      "Automated, customizable email sequences. Drag-and-drop builder. Template variables for personalization. Customers update their card without you lifting a finger.",
    icon: (
      <svg
        width="48"
        height="48"
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        {/* Envelope body */}
        <rect
          x="6"
          y="13"
          width="32"
          height="22"
          rx="3"
          stroke="#059669"
          strokeWidth="2.2"
          fill="none"
        />
        {/* Envelope flap / V */}
        <polyline
          points="6,13 22,26 38,13"
          stroke="#059669"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
        {/* Checkmark badge — bottom right */}
        <circle cx="37" cy="33" r="7" fill="#0a0a0a" />
        <circle
          cx="37"
          cy="33"
          r="7"
          stroke="#059669"
          strokeWidth="1.8"
          fill="rgba(5,150,105,0.15)"
        />
        <polyline
          points="33.5,33 36,36 40.5,29.5"
          stroke="#34d399"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
      </svg>
    ),
  },
  {
    title: "Recovery Dashboard",
    description:
      "Real-time metrics: recovery rate, revenue recovered, breakdown by failure reason, which retry attempt works best. Know exactly what's happening with your failed payments.",
    icon: (
      <svg
        width="48"
        height="48"
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        {/* Baseline */}
        <line
          x1="7"
          y1="38"
          x2="41"
          y2="38"
          stroke="#059669"
          strokeWidth="2"
          strokeLinecap="round"
        />
        {/* Bar 1 */}
        <rect x="10" y="26" width="7" height="12" rx="1.5" fill="#059669" opacity="0.6" />
        {/* Bar 2 */}
        <rect x="21" y="18" width="7" height="20" rx="1.5" fill="#059669" opacity="0.8" />
        {/* Bar 3 */}
        <rect x="32" y="10" width="7" height="28" rx="1.5" fill="#34d399" />
      </svg>
    ),
  },
  {
    title: "Instant Stripe Connect",
    description:
      "OAuth connect in 30 seconds. We receive your webhooks, process failures, and handle retries. Zero code changes on your end.",
    icon: (
      <svg
        width="48"
        height="48"
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        {/* Lightning bolt */}
        <path
          d="M28 6 L16 26 H24 L20 42 L34 20 H26 L28 6Z"
          fill="rgba(5,150,105,0.2)"
          stroke="#34d399"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        {/* Inner fill highlight */}
        <path
          d="M26 14 L19 26 H25 L22 36 L31 22 H25 L26 14Z"
          fill="#059669"
          opacity="0.5"
        />
      </svg>
    ),
  },
  {
    title: "Revenue Forecasting",
    description:
      "See predicted recovery based on your current active failed payments. Plan your revenue with confidence.",
    icon: (
      <svg
        width="48"
        height="48"
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        {/* Axes */}
        <line
          x1="8"
          y1="40"
          x2="42"
          y2="40"
          stroke="#059669"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <line
          x1="8"
          y1="40"
          x2="8"
          y2="10"
          stroke="#059669"
          strokeWidth="2"
          strokeLinecap="round"
        />
        {/* Trend line going up */}
        <polyline
          points="8,36 16,30 24,22 32,17 42,10"
          stroke="#34d399"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
        {/* Area fill under trend */}
        <path
          d="M8,36 16,30 24,22 32,17 42,10 42,40 8,40 Z"
          fill="url(#trendFill)"
          opacity="0.18"
        />
        {/* Arrow head at end of trend */}
        <polyline
          points="38,8 42,10 39,13"
          stroke="#34d399"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
        <defs>
          <linearGradient id="trendFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#059669" />
            <stop offset="100%" stopColor="#059669" stopOpacity="0" />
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
      staggerChildren: 0.12,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 32 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: easeOutExpo,
    },
  },
};

function FeatureCard({
  title,
  description,
  icon,
}: {
  title: string;
  description: string;
  icon: React.ReactNode;
}) {
  return (
    <motion.div
      variants={cardVariants}
      whileHover={{ scale: 1.02 }}
      transition={{ type: "spring", stiffness: 320, damping: 24 }}
      className="group relative flex flex-col gap-4 rounded-2xl border p-6 cursor-default"
      style={{
        backgroundColor: "rgba(255,255,255,0.04)",
        backdropFilter: "blur(12px)",
        WebkitBackdropFilter: "blur(12px)",
        borderColor: "rgba(255,255,255,0.08)",
        transition: "border-color 0.25s ease",
      }}
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLDivElement).style.borderColor =
          "rgba(5,150,105,0.55)";
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLDivElement).style.borderColor =
          "rgba(255,255,255,0.08)";
      }}
    >
      {/* Subtle inner glow on hover */}
      <div
        className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 50% 0%, rgba(5,150,105,0.07) 0%, transparent 70%)",
          transition: "opacity 0.3s ease",
        }}
      />

      {/* Icon */}
      <div className="relative z-10 flex-shrink-0">{icon}</div>

      {/* Text */}
      <div className="relative z-10 flex flex-col gap-2">
        <h3
          className="text-lg font-semibold leading-snug"
          style={{ color: "#f9fafb" }}
        >
          {title}
        </h3>
        <p
          className="text-sm leading-relaxed"
          style={{ color: "rgba(249,250,251,0.55)" }}
        >
          {description}
        </p>
      </div>
    </motion.div>
  );
}

export default function Features() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="features"
      className="relative py-24 sm:py-32 overflow-hidden"
      style={{ backgroundColor: "#0a0a0a" }}
    >
      {/* Subtle top border fade */}
      <div
        className="absolute top-0 inset-x-0 h-px pointer-events-none"
        style={{
          background:
            "linear-gradient(90deg, transparent, rgba(5,150,105,0.25) 50%, transparent)",
        }}
      />

      {/* Background radial glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 70% 50% at 50% 0%, rgba(5,150,105,0.07) 0%, transparent 65%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-6xl px-6">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
          transition={{ duration: 0.65, ease: easeOutExpo }}
          className="text-center mb-16"
        >
          <h2
            className="text-4xl sm:text-5xl font-bold tracking-tight leading-tight mb-4"
            style={{ color: "#f9fafb" }}
          >
            Everything You Need to{" "}
            <span
              style={{
                background: "linear-gradient(90deg, #059669 0%, #14b8a6 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Stop Revenue Leaks
            </span>
          </h2>
          <p
            className="max-w-2xl mx-auto text-lg leading-relaxed"
            style={{ color: "rgba(249,250,251,0.5)" }}
          >
            A complete toolkit that works silently in the background, recovering
            revenue so you can focus on building.
          </p>
        </motion.div>

        {/* Cards grid */}
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
        >
          {/* First 4 cards — fill the grid normally */}
          {features.slice(0, 4).map((feature) => (
            <FeatureCard
              key={feature.title}
              title={feature.title}
              description={feature.description}
              icon={feature.icon}
            />
          ))}

          {/* 5th card — centered / spans wider on tablet, normal on desktop */}
          <div className="sm:col-span-2 lg:col-span-1">
            <FeatureCard
              title={features[4].title}
              description={features[4].description}
              icon={features[4].icon}
            />
          </div>
        </motion.div>
      </div>

      {/* Bottom fade into next section */}
      <div
        className="absolute bottom-0 inset-x-0 h-24 pointer-events-none"
        style={{
          background: "linear-gradient(to bottom, transparent, #0a0a0a)",
        }}
      />
    </section>
  );
}
