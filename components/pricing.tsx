"use client";

import { motion } from "framer-motion";
import { easeOutExpo } from "@/lib/animations";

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

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: easeOutExpo },
  },
};

interface Plan {
  name: string;
  price: string;
  per: string;
  badge?: string;
  features: string[];
  cta: string;
  href: string;
  highlighted: boolean;
}

const plans: Plan[] = [
  {
    name: "Free",
    price: "$0",
    per: "/mo",
    features: [
      "50 failed payments/mo",
      "1 dunning sequence",
      "Basic retry logic",
    ],
    cta: "Get Started",
    href: "#waitlist",
    highlighted: false,
  },
  {
    name: "Starter",
    price: "$49",
    per: "/mo",
    badge: "Most Popular for Early Stage",
    features: [
      "200 failed payments/mo",
      "3 dunning sequences",
      "Smart retry timing",
    ],
    cta: "Get Started",
    href: "#waitlist",
    highlighted: false,
  },
  {
    name: "Growth",
    price: "$99",
    per: "/mo",
    badge: "Best for Growing SaaS",
    features: [
      "1,000 failed payments/mo",
      "Unlimited sequences",
      "Full analytics + forecasting",
    ],
    cta: "Get Started",
    href: "#waitlist",
    highlighted: true,
  },
  {
    name: "Enterprise",
    price: "$299",
    per: "/mo",
    features: [
      "Unlimited everything",
      "Priority support",
      "Custom integrations",
    ],
    cta: "Contact Us",
    href: "#waitlist",
    highlighted: false,
  },
];

export default function Pricing() {
  return (
    <section
      id="pricing"
      className="relative py-24 overflow-hidden"
      style={{ backgroundColor: "#0a0a0a" }}
    >
      {/* Subtle radial glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 80% 50% at 50% 0%, rgba(5,150,105,0.08) 0%, transparent 70%)",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Headline */}
        <motion.div
          className="text-center mb-6"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={fadeUp}
        >
          <h2
            className="text-4xl sm:text-5xl font-bold tracking-tight"
            style={{ color: "#f9fafb" }}
          >
            Pays for Itself on{" "}
            <span
              style={{
                background:
                  "linear-gradient(135deg, #10b981 0%, #34d399 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Day One
            </span>
          </h2>
          <p
            className="mt-4 text-lg max-w-2xl mx-auto"
            style={{ color: "rgba(249,250,251,0.55)" }}
          >
            If you have $10K MRR, we recover ~$520/mo. The tool costs $49–99/mo.
            Do the math.
          </p>
        </motion.div>

        {/* Early-bird banner */}
        <motion.div
          className="flex justify-center mb-12"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={fadeUp}
        >
          <div
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold"
            style={{
              background:
                "linear-gradient(135deg, rgba(16,185,129,0.18) 0%, rgba(52,211,153,0.10) 100%)",
              border: "1px solid rgba(52,211,153,0.35)",
              color: "#34d399",
            }}
          >
            <span>🔥</span>
            <span>
              First 50 users: Growth features at Starter price — forever
            </span>
          </div>
        </motion.div>

        {/* Cards grid */}
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          variants={containerVariants}
        >
          {plans.map((plan) =>
            plan.highlighted ? (
              /* Growth card — gradient border wrapper */
              <motion.div
                key={plan.name}
                variants={cardVariants}
                className="relative rounded-2xl p-[1.5px]"
                style={{
                  background:
                    "linear-gradient(135deg, #10b981 0%, #34d399 50%, #059669 100%)",
                  transform: "scale(1.04)",
                  boxShadow:
                    "0 0 40px rgba(16,185,129,0.25), 0 20px 60px rgba(0,0,0,0.5)",
                }}
                whileHover={{ scale: 1.07 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
              >
                <div
                  className="relative flex flex-col h-full rounded-[calc(1rem-1.5px)] p-7"
                  style={{
                    background:
                      "linear-gradient(160deg, rgba(16,185,129,0.10) 0%, rgba(10,10,10,0.95) 50%)",
                    backdropFilter: "blur(16px)",
                  }}
                >
                  {/* Badge */}
                  {plan.badge && (
                    <div className="mb-4">
                      <span
                        className="inline-block text-xs font-semibold px-3 py-1 rounded-full"
                        style={{
                          background:
                            "linear-gradient(135deg, rgba(16,185,129,0.3) 0%, rgba(52,211,153,0.15) 100%)",
                          border: "1px solid rgba(52,211,153,0.4)",
                          color: "#34d399",
                        }}
                      >
                        {plan.badge}
                      </span>
                    </div>
                  )}

                  <h3
                    className="text-xl font-bold mb-1"
                    style={{ color: "#f9fafb" }}
                  >
                    {plan.name}
                  </h3>

                  <div className="flex items-baseline gap-1 mb-6">
                    <span
                      className="text-4xl font-extrabold"
                      style={{
                        background:
                          "linear-gradient(135deg, #10b981 0%, #34d399 100%)",
                        WebkitBackgroundClip: "text",
                        WebkitTextFillColor: "transparent",
                        backgroundClip: "text",
                      }}
                    >
                      {plan.price}
                    </span>
                    <span
                      className="text-sm"
                      style={{ color: "rgba(249,250,251,0.5)" }}
                    >
                      {plan.per}
                    </span>
                  </div>

                  <ul className="flex flex-col gap-3 mb-8 flex-1">
                    {plan.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-2 text-sm"
                        style={{ color: "rgba(249,250,251,0.8)" }}
                      >
                        <span
                          className="mt-px flex-shrink-0 font-bold"
                          style={{ color: "#34d399" }}
                        >
                          ✓
                        </span>
                        {feature}
                      </li>
                    ))}
                  </ul>

                  <a
                    href={plan.href}
                    className="block text-center py-3 px-6 rounded-xl text-sm font-semibold transition-all duration-200"
                    style={{
                      background:
                        "linear-gradient(135deg, #10b981 0%, #059669 100%)",
                      color: "#fff",
                      boxShadow: "0 4px 16px rgba(16,185,129,0.35)",
                    }}
                    onMouseEnter={(e) => {
                      (e.currentTarget as HTMLAnchorElement).style.transform =
                        "scale(1.04)";
                      (e.currentTarget as HTMLAnchorElement).style.boxShadow =
                        "0 6px 24px rgba(16,185,129,0.5)";
                    }}
                    onMouseLeave={(e) => {
                      (e.currentTarget as HTMLAnchorElement).style.transform =
                        "scale(1)";
                      (e.currentTarget as HTMLAnchorElement).style.boxShadow =
                        "0 4px 16px rgba(16,185,129,0.35)";
                    }}
                  >
                    {plan.cta}
                  </a>
                </div>
              </motion.div>
            ) : (
              /* Standard cards */
              <motion.div
                key={plan.name}
                variants={cardVariants}
                className="relative flex flex-col rounded-2xl p-7"
                style={{
                  background: "rgba(255,255,255,0.04)",
                  backdropFilter: "blur(16px)",
                  border: "1px solid rgba(255,255,255,0.09)",
                }}
                whileHover={{
                  scale: 1.02,
                  borderColor: "rgba(52,211,153,0.25)",
                }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
              >
                {/* Badge */}
                {plan.badge && (
                  <div className="mb-4">
                    <span
                      className="inline-block text-xs font-semibold px-3 py-1 rounded-full"
                      style={{
                        background: "rgba(255,255,255,0.07)",
                        border: "1px solid rgba(255,255,255,0.15)",
                        color: "rgba(249,250,251,0.7)",
                      }}
                    >
                      {plan.badge}
                    </span>
                  </div>
                )}

                <h3
                  className="text-xl font-bold mb-1"
                  style={{ color: "#f9fafb" }}
                >
                  {plan.name}
                </h3>

                <div className="flex items-baseline gap-1 mb-6">
                  <span
                    className="text-4xl font-extrabold"
                    style={{ color: "#f9fafb" }}
                  >
                    {plan.price}
                  </span>
                  <span
                    className="text-sm"
                    style={{ color: "rgba(249,250,251,0.5)" }}
                  >
                    {plan.per}
                  </span>
                </div>

                <ul className="flex flex-col gap-3 mb-8 flex-1">
                  {plan.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-2 text-sm"
                      style={{ color: "rgba(249,250,251,0.65)" }}
                    >
                      <span
                        className="mt-px flex-shrink-0 font-bold"
                        style={{ color: "#10b981" }}
                      >
                        ✓
                      </span>
                      {feature}
                    </li>
                  ))}
                </ul>

                <a
                  href={plan.href}
                  className="block text-center py-3 px-6 rounded-xl text-sm font-semibold transition-all duration-200"
                  style={{
                    background: "rgba(255,255,255,0.07)",
                    border: "1px solid rgba(255,255,255,0.12)",
                    color: "rgba(249,250,251,0.85)",
                  }}
                  onMouseEnter={(e) => {
                    const el = e.currentTarget as HTMLAnchorElement;
                    el.style.transform = "scale(1.04)";
                    el.style.background =
                      "linear-gradient(135deg, #10b981 0%, #059669 100%)";
                    el.style.color = "#fff";
                    el.style.borderColor = "transparent";
                    el.style.boxShadow = "0 4px 16px rgba(16,185,129,0.3)";
                  }}
                  onMouseLeave={(e) => {
                    const el = e.currentTarget as HTMLAnchorElement;
                    el.style.transform = "scale(1)";
                    el.style.background = "rgba(255,255,255,0.07)";
                    el.style.color = "rgba(249,250,251,0.85)";
                    el.style.borderColor = "rgba(255,255,255,0.12)";
                    el.style.boxShadow = "none";
                  }}
                >
                  {plan.cta}
                </a>
              </motion.div>
            )
          )}
        </motion.div>
      </div>
    </section>
  );
}
