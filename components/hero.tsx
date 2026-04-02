"use client";

import { motion } from "framer-motion";
import { easeOutExpo } from "@/lib/animations";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (delay: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      ease: easeOutExpo,
      delay,
    },
  }),
};

export default function Hero() {
  return (
    <section
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{ backgroundColor: "#0a0a0a" }}
    >
      {/* Animated grid background */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `
            linear-gradient(rgba(5, 150, 105, 0.07) 1px, transparent 1px),
            linear-gradient(90deg, rgba(5, 150, 105, 0.07) 1px, transparent 1px)
          `,
          backgroundSize: "64px 64px",
        }}
      />

      {/* Radial glow — bottom fade for grid */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 50% 100%, rgba(5, 150, 105, 0.12) 0%, transparent 70%)",
        }}
      />

      {/* Floating emerald glow behind headline */}
      <motion.div
        className="absolute pointer-events-none"
        style={{
          top: "50%",
          left: "50%",
          width: "640px",
          height: "320px",
          transform: "translate(-50%, -55%)",
          background:
            "radial-gradient(ellipse at center, rgba(20, 184, 166, 0.18) 0%, rgba(5, 150, 105, 0.12) 40%, transparent 70%)",
          borderRadius: "50%",
          filter: "blur(48px)",
        }}
        animate={{
          scale: [1, 1.08, 1],
          opacity: [0.7, 1, 0.7],
        }}
        transition={{
          duration: 5,
          ease: "easeInOut",
          repeat: Infinity,
        }}
      />

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-4xl px-6 py-32 text-center">
        {/* Badge */}
        <motion.div
          custom={0}
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          className="inline-flex items-center gap-2 mb-8"
        >
          <span
            className="inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-sm font-medium"
            style={{
              borderColor: "rgba(5, 150, 105, 0.35)",
              backgroundColor: "rgba(5, 150, 105, 0.08)",
              color: "#34d399",
            }}
          >
            <span
              className="inline-block w-1.5 h-1.5 rounded-full"
              style={{ backgroundColor: "#34d399" }}
            />
            Now in early access — limited spots
          </span>
        </motion.div>

        {/* Headline */}
        <motion.h1
          custom={0.1}
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          className="text-5xl sm:text-6xl md:text-7xl font-bold tracking-tight leading-[1.08] mb-6"
          style={{ color: "#f9fafb" }}
        >
          Stop Losing Revenue
          <br />
          <span
            style={{
              background: "linear-gradient(90deg, #059669 0%, #14b8a6 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            to Failed Payments
          </span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          custom={0.2}
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          className="max-w-2xl mx-auto text-lg sm:text-xl leading-relaxed mb-12"
          style={{ color: "rgba(249, 250, 251, 0.55)" }}
        >
          SaaS companies lose 5–10% of MRR every month from expired cards and
          bank declines. RecoverPay brings it back&nbsp;—&nbsp;automatically.
        </motion.p>

        {/* CTA buttons */}
        <motion.div
          custom={0.3}
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          {/* Primary CTA */}
          <motion.a
            href="#waitlist"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            transition={{ type: "spring", stiffness: 350, damping: 22 }}
            className="relative inline-flex items-center justify-center rounded-xl px-7 py-3.5 text-base font-semibold text-white shadow-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2"
            style={{
              background:
                "linear-gradient(135deg, #059669 0%, #14b8a6 100%)",
              boxShadow:
                "0 0 0 1px rgba(5,150,105,0.4), 0 4px 24px rgba(5,150,105,0.35)",
            }}
          >
            Get Early Access&nbsp;—&nbsp;First 50 Get Lifetime Discount
          </motion.a>

          {/* Secondary CTA */}
          <motion.a
            href="#roi-calculator"
            whileHover={{ x: 3 }}
            transition={{ type: "spring", stiffness: 400, damping: 25 }}
            className="inline-flex items-center gap-1.5 text-base font-medium transition-colors"
            style={{ color: "rgba(249, 250, 251, 0.65)" }}
            onMouseEnter={(e) =>
              (e.currentTarget.style.color = "rgba(249, 250, 251, 0.95)")
            }
            onMouseLeave={(e) =>
              (e.currentTarget.style.color = "rgba(249, 250, 251, 0.65)")
            }
          >
            See How Much You&apos;re Losing
            <span aria-hidden="true" style={{ color: "#14b8a6" }}>
              →
            </span>
          </motion.a>
        </motion.div>

        {/* Social proof micro-line */}
        <motion.p
          custom={0.42}
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          className="mt-10 text-sm"
          style={{ color: "rgba(249, 250, 251, 0.3)" }}
        >
          No credit card required &middot; Setup in under 5 minutes &middot; Cancel anytime
        </motion.p>
      </div>

      {/* Bottom fade to blend into next section */}
      <div
        className="absolute bottom-0 inset-x-0 h-32 pointer-events-none"
        style={{
          background:
            "linear-gradient(to bottom, transparent, #0a0a0a)",
        }}
      />
    </section>
  );
}
