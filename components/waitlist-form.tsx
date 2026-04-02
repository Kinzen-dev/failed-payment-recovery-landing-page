"use client";

import { useRef, useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { easeOutExpo } from "@/lib/animations";

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------
type FormState = "idle" | "submitting" | "success" | "error";

interface FormData {
  name: string;
  email: string;
  company: string;
  mrrRange: string;
  painPoint: string;
  website: string; // honeypot
}

// ---------------------------------------------------------------------------
// Confetti canvas
// ---------------------------------------------------------------------------
interface ConfettiParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  color: string;
  size: number;
  rotation: number;
  rotationSpeed: number;
  shape: "rect" | "circle";
}

const CONFETTI_COLORS = [
  "#059669", // emerald
  "#14b8a6", // teal
  "#f59e0b", // gold/amber
  "#10b981", // green
  "#06b6d4", // cyan
  "#fbbf24", // yellow-gold
  "#34d399", // light emerald
];

function ConfettiCanvas({ active }: { active: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rafRef = useRef<number | null>(null);
  const startTimeRef = useRef<number | null>(null);
  const particlesRef = useRef<ConfettiParticle[]>([]);

  useEffect(() => {
    if (!active) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Size canvas to viewport
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    // Spawn particles
    const PARTICLE_COUNT = 180;
    particlesRef.current = Array.from({ length: PARTICLE_COUNT }, () => ({
      x: Math.random() * canvas.width,
      y: -10 - Math.random() * 100,
      vx: (Math.random() - 0.5) * 3,
      vy: 2 + Math.random() * 4,
      color: CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)],
      size: 6 + Math.random() * 8,
      rotation: Math.random() * Math.PI * 2,
      rotationSpeed: (Math.random() - 0.5) * 0.15,
      shape: Math.random() > 0.4 ? "rect" : "circle",
    }));

    const DURATION = 3000; // ms

    const draw = (timestamp: number) => {
      if (!startTimeRef.current) startTimeRef.current = timestamp;
      const elapsed = timestamp - startTimeRef.current;

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Fade out in last 500 ms
      const globalAlpha = elapsed > DURATION - 500
        ? Math.max(0, 1 - (elapsed - (DURATION - 500)) / 500)
        : 1;

      for (const p of particlesRef.current) {
        p.x += p.vx;
        p.y += p.vy;
        p.rotation += p.rotationSpeed;
        // slight gravity increase
        p.vy += 0.04;

        ctx.save();
        ctx.globalAlpha = globalAlpha;
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);
        ctx.fillStyle = p.color;

        if (p.shape === "rect") {
          ctx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size / 2);
        } else {
          ctx.beginPath();
          ctx.arc(0, 0, p.size / 2, 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.restore();
      }

      if (elapsed < DURATION) {
        rafRef.current = requestAnimationFrame(draw);
      } else {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
      }
    };

    rafRef.current = requestAnimationFrame(draw);

    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
      startTimeRef.current = null;
    };
  }, [active]);

  if (!active) return null;

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-[100]"
      aria-hidden="true"
    />
  );
}

// ---------------------------------------------------------------------------
// Animation variants
// ---------------------------------------------------------------------------
const sectionVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.7, ease: easeOutExpo },
  },
};

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.09,
      delayChildren: 0.15,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: easeOutExpo },
  },
};

// ---------------------------------------------------------------------------
// Small sub-components
// ---------------------------------------------------------------------------
function CheckIcon() {
  return (
    <svg
      className="w-4 h-4 text-emerald-400 flex-shrink-0"
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
    >
      <circle cx="8" cy="8" r="7.25" stroke="currentColor" strokeWidth="1.5" />
      <path
        d="M5 8.5l2 2 4-4"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function Spinner() {
  return (
    <svg
      className="animate-spin h-5 w-5 text-white"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <circle
        className="opacity-25"
        cx="12"
        cy="12"
        r="10"
        stroke="currentColor"
        strokeWidth="4"
      />
      <path
        className="opacity-75"
        fill="currentColor"
        d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
      />
    </svg>
  );
}

// Shared input class builder
const inputBase =
  "w-full rounded-lg px-4 py-3 text-sm text-white placeholder-white/40 " +
  "bg-white/10 border border-white/10 " +
  "outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/30 " +
  "transition-colors duration-200";

// ---------------------------------------------------------------------------
// Main component
// ---------------------------------------------------------------------------
export default function WaitlistForm() {
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    company: "",
    mrrRange: "",
    painPoint: "",
    website: "", // honeypot
  });
  const [formState, setFormState] = useState<FormState>("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [showConfetti, setShowConfetti] = useState(false);

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setFormState("submitting");
    setErrorMessage("");

    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data?.message ?? "Something went wrong. Please try again.");
      }

      setFormState("success");
      setShowConfetti(true);
      // Stop confetti flag after animation duration so canvas unmounts cleanly
      setTimeout(() => setShowConfetti(false), 3200);
    } catch (err) {
      setFormState("error");
      setErrorMessage(err instanceof Error ? err.message : "Unexpected error. Please try again.");
    }
  }

  return (
    <>
      <ConfettiCanvas active={showConfetti} />

      <motion.section
        id="waitlist"
        className="relative py-24 px-4"
        style={{ backgroundColor: "#0a0a0a" }}
        variants={sectionVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-80px" }}
      >
        {/* Subtle radial glow behind card */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 70% 50% at 50% 60%, rgba(5,150,105,0.12) 0%, transparent 70%)",
          }}
          aria-hidden="true"
        />

        <div className="relative max-w-xl mx-auto">
          {/* Headline */}
          <motion.div
            className="text-center mb-10"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
          >
            <motion.h2
              variants={itemVariants}
              className="text-4xl sm:text-5xl font-bold text-white tracking-tight mb-4"
            >
              Stop Losing Revenue{" "}
              <span
                style={{
                  background: "linear-gradient(135deg, #059669, #14b8a6)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                Tonight
              </span>
            </motion.h2>
            <motion.p
              variants={itemVariants}
              className="text-white/60 text-lg leading-relaxed"
            >
              Join the waitlist. Be the first to connect your Stripe account and
              start recovering.
            </motion.p>
          </motion.div>

          {/* Glass card */}
          <motion.div
            className="rounded-2xl p-8 border border-white/10"
            style={{
              backgroundColor: "rgba(255,255,255,0.05)",
              backdropFilter: "blur(24px)",
              WebkitBackdropFilter: "blur(24px)",
            }}
            variants={itemVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
          >
            <AnimatePresence mode="wait">
              {formState === "success" ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.4, ease: easeOutExpo }}
                  className="flex flex-col items-center gap-4 py-8 text-center"
                >
                  <div
                    className="w-16 h-16 rounded-full flex items-center justify-center"
                    style={{ background: "linear-gradient(135deg, #059669, #14b8a6)" }}
                  >
                    <svg
                      className="w-8 h-8 text-white"
                      viewBox="0 0 24 24"
                      fill="none"
                      aria-hidden="true"
                    >
                      <path
                        d="M5 13l4 4L19 7"
                        stroke="currentColor"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>
                  <h3 className="text-2xl font-bold text-white">You&apos;re on the list!</h3>
                  <p className="text-white/60 text-base max-w-sm">
                    We&apos;ll reach out within 24 hours with early access.
                  </p>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  onSubmit={handleSubmit}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  noValidate
                >
                  <motion.div
                    className="flex flex-col gap-5"
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                  >
                    {/* Honeypot — hidden from humans, bots auto-fill it */}
                    <div className="absolute overflow-hidden" style={{ left: "-9999px", top: "-9999px", height: 0, width: 0 }} aria-hidden="true">
                      <label htmlFor="website">Website</label>
                      <input
                        id="website"
                        name="website"
                        type="text"
                        tabIndex={-1}
                        autoComplete="off"
                        value={formData.website}
                        onChange={handleChange}
                      />
                    </div>

                    {/* Name */}
                    <motion.div variants={itemVariants}>
                      <label
                        htmlFor="name"
                        className="block text-sm font-medium text-white/70 mb-1.5"
                      >
                        Name <span className="text-emerald-400">*</span>
                      </label>
                      <input
                        id="name"
                        name="name"
                        type="text"
                        required
                        autoComplete="name"
                        placeholder="Jane Smith"
                        value={formData.name}
                        onChange={handleChange}
                        className={inputBase}
                        disabled={formState === "submitting"}
                      />
                    </motion.div>

                    {/* Email */}
                    <motion.div variants={itemVariants}>
                      <label
                        htmlFor="email"
                        className="block text-sm font-medium text-white/70 mb-1.5"
                      >
                        Email <span className="text-emerald-400">*</span>
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        required
                        autoComplete="email"
                        placeholder="jane@acme.com"
                        value={formData.email}
                        onChange={handleChange}
                        className={inputBase}
                        disabled={formState === "submitting"}
                      />
                    </motion.div>

                    {/* Company */}
                    <motion.div variants={itemVariants}>
                      <label
                        htmlFor="company"
                        className="block text-sm font-medium text-white/70 mb-1.5"
                      >
                        Company / Product name
                        <span className="ml-1.5 text-white/35 text-xs font-normal">optional</span>
                      </label>
                      <input
                        id="company"
                        name="company"
                        type="text"
                        autoComplete="organization"
                        placeholder="Acme Inc."
                        value={formData.company}
                        onChange={handleChange}
                        className={inputBase}
                        disabled={formState === "submitting"}
                      />
                    </motion.div>

                    {/* MRR range */}
                    <motion.div variants={itemVariants}>
                      <label
                        htmlFor="mrrRange"
                        className="block text-sm font-medium text-white/70 mb-1.5"
                      >
                        Monthly recurring revenue
                        <span className="ml-1.5 text-white/35 text-xs font-normal">optional</span>
                      </label>
                      <div className="relative">
                        <select
                          id="mrrRange"
                          name="mrrRange"
                          value={formData.mrrRange}
                          onChange={handleChange}
                          className={
                            inputBase +
                            " appearance-none pr-10 cursor-pointer " +
                            (formData.mrrRange === "" ? "text-white/40" : "text-white")
                          }
                          disabled={formState === "submitting"}
                        >
                          <option value="" disabled>
                            Select a range…
                          </option>
                          <option value="$0-1K">$0–1K</option>
                          <option value="$1K-10K">$1K–10K</option>
                          <option value="$10K-50K">$10K–50K</option>
                          <option value="$50K-100K">$50K–100K</option>
                          <option value="$100K+">$100K+</option>
                        </select>
                        {/* Chevron icon */}
                        <svg
                          className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40 pointer-events-none"
                          viewBox="0 0 16 16"
                          fill="none"
                          aria-hidden="true"
                        >
                          <path
                            d="M4 6l4 4 4-4"
                            stroke="currentColor"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </div>
                    </motion.div>

                    {/* Pain point */}
                    <motion.div variants={itemVariants}>
                      <label
                        htmlFor="painPoint"
                        className="block text-sm font-medium text-white/70 mb-1.5"
                      >
                        What&apos;s your biggest pain with failed payments?
                        <span className="ml-1.5 text-white/35 text-xs font-normal">optional</span>
                      </label>
                      <textarea
                        id="painPoint"
                        name="painPoint"
                        rows={2}
                        maxLength={500}
                        placeholder="e.g. churn spikes at end of month, manual dunning takes hours…"
                        value={formData.painPoint}
                        onChange={handleChange}
                        className={inputBase + " resize-none"}
                        disabled={formState === "submitting"}
                      />
                    </motion.div>

                    {/* Error message */}
                    <AnimatePresence>
                      {formState === "error" && errorMessage && (
                        <motion.p
                          key="error"
                          initial={{ opacity: 0, y: -6 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -6 }}
                          transition={{ duration: 0.25 }}
                          className="text-red-400 text-sm"
                          role="alert"
                        >
                          {errorMessage}
                        </motion.p>
                      )}
                    </AnimatePresence>

                    {/* Submit button */}
                    <motion.div variants={itemVariants}>
                      <motion.button
                        type="submit"
                        disabled={formState === "submitting"}
                        whileHover={formState !== "submitting" ? { scale: 1.02 } : {}}
                        whileTap={formState !== "submitting" ? { scale: 0.98 } : {}}
                        transition={{ type: "spring", stiffness: 400, damping: 20 }}
                        className="w-full flex items-center justify-center gap-2 py-3.5 px-6 rounded-lg text-base font-semibold text-white disabled:opacity-70 disabled:cursor-not-allowed transition-opacity duration-200"
                        style={{
                          background: "linear-gradient(135deg, #059669 0%, #14b8a6 100%)",
                        }}
                      >
                        {formState === "submitting" ? (
                          <>
                            <Spinner />
                            <span>Joining…</span>
                          </>
                        ) : (
                          "Join the Waitlist"
                        )}
                      </motion.button>
                    </motion.div>

                    {/* Trust indicators */}
                    <motion.div
                      variants={itemVariants}
                      className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 pt-1"
                    >
                      {["No credit card required", "Connect in 30 seconds", "Cancel anytime"].map(
                        (label) => (
                          <span
                            key={label}
                            className="flex items-center gap-1.5 text-xs text-white/50"
                          >
                            <CheckIcon />
                            {label}
                          </span>
                        )
                      )}
                    </motion.div>
                  </motion.div>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </motion.section>
    </>
  );
}
