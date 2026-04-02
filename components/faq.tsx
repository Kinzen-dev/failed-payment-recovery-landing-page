"use client";

import { useState, useRef } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";
import { easeOutExpo } from "@/lib/animations";

const faqs = [
  {
    question: "How does RecoverPay connect to my Stripe account?",
    answer:
      "One-click OAuth. We register as a Stripe Connect platform. Your data stays in Stripe — we just read events and trigger retries on your behalf.",
  },
  {
    question: "Will this cause duplicate charges?",
    answer:
      "No. We use atomic claim mechanisms and Stripe's idempotency keys. Each failed payment is retried exactly once per scheduled attempt.",
  },
  {
    question: "What happens if the retry fails?",
    answer:
      "We classify the failure, schedule the next retry with optimal timing, and if all retries exhaust, trigger your dunning email sequence to ask the customer to update their payment method.",
  },
  {
    question: "How is this different from Stripe's built-in retry?",
    answer:
      "Stripe retries all failures on the same fixed schedule. We classify each failure (expired card vs insufficient funds vs bank decline) and apply different retry timing per category. This alone recovers 30-40% more.",
  },
  {
    question: "Can I customize the retry timing and dunning emails?",
    answer:
      "Yes. Full control over retry intervals per failure type, max retry attempts, and drag-and-drop dunning sequence builder with template variables.",
  },
];

function ChevronIcon({ open }: { open: boolean }) {
  return (
    <motion.svg
      xmlns="http://www.w3.org/2000/svg"
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      animate={{ rotate: open ? 180 : 0 }}
      transition={{ duration: 0.28, ease: easeOutExpo }}
      style={{ flexShrink: 0, color: open ? "#34d399" : "rgba(249,250,251,0.4)" }}
    >
      <polyline points="6 9 12 15 18 9" />
    </motion.svg>
  );
}

function FaqItem({
  question,
  answer,
  isOpen,
  onToggle,
  index,
}: {
  question: string;
  answer: string;
  isOpen: boolean;
  onToggle: () => void;
  index: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.5,
        ease: easeOutExpo,
        delay: index * 0.07,
      }}
      style={{ borderBottom: "1px solid rgba(255,255,255,0.08)" }}
    >
      <button
        onClick={onToggle}
        aria-expanded={isOpen}
        className="w-full flex items-center justify-between gap-4 py-5 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0a0a0a]"
        style={
          {
            "--tw-ring-color": "#059669",
          } as React.CSSProperties
        }
      >
        <span
          className="text-base sm:text-lg font-semibold leading-snug"
          style={{ color: isOpen ? "#f9fafb" : "rgba(249,250,251,0.85)" }}
        >
          {question}
        </span>
        <ChevronIcon open={isOpen} />
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            key="answer"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.32, ease: easeOutExpo }}
            style={{ overflow: "hidden" }}
          >
            <p
              className="pb-5 text-sm sm:text-base leading-relaxed"
              style={{ color: "rgba(249,250,251,0.5)" }}
            >
              {answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-80px" });

  const toggle = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section
      id="faq"
      ref={sectionRef}
      style={{ backgroundColor: "#0a0a0a" }}
      className="py-24 sm:py-32 px-6"
    >
      <motion.div
        className="max-w-3xl mx-auto"
        initial={{ opacity: 0, y: 24 }}
        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
        transition={{ duration: 0.65, ease: easeOutExpo }}
      >
        {/* Heading */}
        <div className="text-center mb-12">
          <h2
            className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight"
            style={{ color: "#f9fafb" }}
          >
            Frequently Asked Questions
          </h2>
        </div>

        {/* FAQ accordion */}
        <div
          style={{ borderTop: "1px solid rgba(255,255,255,0.08)" }}
        >
          {faqs.map((faq, index) => (
            <FaqItem
              key={index}
              index={index}
              question={faq.question}
              answer={faq.answer}
              isOpen={openIndex === index}
              onToggle={() => toggle(index)}
            />
          ))}
        </div>
      </motion.div>
    </section>
  );
}
