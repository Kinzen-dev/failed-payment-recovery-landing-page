"use client";

import { useState, useCallback } from "react";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const MIN_MRR = 1000;
const MAX_MRR = 500000;
const DEFAULT_MRR = 25000;

const FAILED_PAYMENT_RATE = 0.08;
const STRIPE_RECOVERY_RATE = 0.30;
const RECOVERPAY_RECOVERY_RATE = 0.65;

function formatCurrency(value: number): string {
  return "$" + Math.round(value).toLocaleString("en-US");
}

function parseCurrencyInput(raw: string): number {
  const cleaned = raw.replace(/[^0-9]/g, "");
  return parseInt(cleaned, 10) || 0;
}

interface AnimatedValueProps {
  value: number;
  className?: string;
  prefix?: string;
  suffix?: string;
}

function AnimatedValue({ value, className, prefix = "$", suffix = "" }: AnimatedValueProps) {
  return (
    <motion.span
      key={value}
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 8 }}
      transition={{ duration: 0.25, ease: "easeOut" }}
      className={className}
    >
      {prefix}
      {Math.round(value).toLocaleString("en-US")}
      {suffix}
    </motion.span>
  );
}

export default function RoiCalculator() {
  const [mrr, setMrr] = useState(DEFAULT_MRR);
  const [inputValue, setInputValue] = useState(DEFAULT_MRR.toLocaleString("en-US"));

  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-80px" });

  const failedPayments = mrr * FAILED_PAYMENT_RATE;
  const stripeRecovered = failedPayments * STRIPE_RECOVERY_RATE;
  const recoverPayRecovered = failedPayments * RECOVERPAY_RECOVERY_RATE;
  const additionalMonthly = recoverPayRecovered - stripeRecovered;
  const additionalAnnual = additionalMonthly * 12;

  const handleSliderChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const val = Number(e.target.value);
    setMrr(val);
    setInputValue(val.toLocaleString("en-US"));
  }, []);

  const handleTextChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const raw = e.target.value;
    setInputValue(raw.replace(/[^0-9,]/g, ""));
    const parsed = parseCurrencyInput(raw);
    if (!isNaN(parsed)) {
      const clamped = Math.min(Math.max(parsed, MIN_MRR), MAX_MRR);
      setMrr(clamped);
    }
  }, []);

  const handleTextBlur = useCallback(() => {
    setInputValue(mrr.toLocaleString("en-US"));
  }, [mrr]);

  const sliderPercent = ((mrr - MIN_MRR) / (MAX_MRR - MIN_MRR)) * 100;

  return (
    <section
      id="roi-calculator"
      ref={sectionRef}
      className="bg-[#0a0a0a] py-24 px-4"
    >
      <style>{`
        .roi-slider {
          -webkit-appearance: none;
          appearance: none;
          width: 100%;
          height: 6px;
          border-radius: 9999px;
          outline: none;
          cursor: pointer;
          background: linear-gradient(
            to right,
            #059669 0%,
            #0d9488 ${sliderPercent}%,
            rgba(255,255,255,0.1) ${sliderPercent}%,
            rgba(255,255,255,0.1) 100%
          );
        }

        .roi-slider::-webkit-slider-thumb {
          -webkit-appearance: none;
          appearance: none;
          width: 22px;
          height: 22px;
          border-radius: 50%;
          background: linear-gradient(135deg, #059669, #0d9488);
          border: 2px solid rgba(255,255,255,0.2);
          box-shadow: 0 0 12px rgba(5, 150, 105, 0.5);
          cursor: pointer;
          transition: box-shadow 0.2s ease;
        }

        .roi-slider::-webkit-slider-thumb:hover {
          box-shadow: 0 0 20px rgba(5, 150, 105, 0.8);
        }

        .roi-slider::-moz-range-thumb {
          width: 22px;
          height: 22px;
          border-radius: 50%;
          background: linear-gradient(135deg, #059669, #0d9488);
          border: 2px solid rgba(255,255,255,0.2);
          box-shadow: 0 0 12px rgba(5, 150, 105, 0.5);
          cursor: pointer;
        }
      `}</style>

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="max-w-3xl mx-auto"
      >
        {/* Headline */}
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4 tracking-tight">
            How Much Revenue Are You Losing?
          </h2>
          <p className="text-white/50 text-lg">
            Adjust your MRR to see exactly what failed payments are costing you.
          </p>
        </div>

        {/* Glass card */}
        <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-8 md:p-10">

          {/* MRR Input area */}
          <div className="mb-8">
            <label className="block text-white/70 text-sm font-medium mb-3 uppercase tracking-wider">
              Your Monthly Recurring Revenue
            </label>

            {/* Text input */}
            <div className="flex items-center bg-white/5 border border-white/10 rounded-xl px-4 py-3 mb-5 focus-within:border-[#059669]/60 transition-colors duration-200">
              <span className="text-white/40 text-xl font-semibold mr-1">$</span>
              <input
                type="text"
                inputMode="numeric"
                value={inputValue}
                onChange={handleTextChange}
                onBlur={handleTextBlur}
                className="flex-1 bg-transparent text-white text-2xl font-bold outline-none placeholder-white/20"
                placeholder="25,000"
                aria-label="Monthly Recurring Revenue"
              />
            </div>

            {/* Slider */}
            <input
              type="range"
              min={MIN_MRR}
              max={MAX_MRR}
              step={1000}
              value={mrr}
              onChange={handleSliderChange}
              className="roi-slider"
              aria-label="MRR Slider"
            />

            {/* Range labels */}
            <div className="flex justify-between mt-1.5">
              <span className="text-white/30 text-xs">$1,000</span>
              <span className="text-white/30 text-xs">$500,000</span>
            </div>
          </div>

          {/* Divider */}
          <div className="border-t border-white/10 mb-8" />

          {/* Results grid */}
          <div className="space-y-5">

            <ResultRow
              label="Estimated monthly failed payments"
              value={failedPayments}
            />

            <ResultRow
              label="Recovered with Stripe alone"
              value={stripeRecovered}
              sublabel="~30% recovery rate"
            />

            <ResultRow
              label="Recovered with RecoverPay"
              value={recoverPayRecovered}
              sublabel="~65% recovery rate"
              highlight="teal"
            />

            {/* Divider before the big number */}
            <div className="border-t border-white/10 pt-5">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                <span className="text-white font-semibold text-lg">
                  Additional revenue recovered
                </span>
                <div className="flex items-baseline gap-1">
                  <motion.span
                    key={`monthly-${additionalMonthly}`}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.3, ease: "easeOut" }}
                    className="text-4xl md:text-5xl font-extrabold text-[#059669]"
                    style={{
                      textShadow: "0 0 30px rgba(5, 150, 105, 0.5), 0 0 60px rgba(5, 150, 105, 0.25)",
                    }}
                  >
                    {formatCurrency(additionalMonthly)}
                  </motion.span>
                  <span className="text-white/40 text-lg font-medium">/mo</span>
                </div>
              </div>

              {/* Annual callout */}
              <motion.p
                key={`annual-${additionalAnnual}`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.3, delay: 0.1 }}
                className="mt-3 text-white/50 text-sm sm:text-base"
              >
                That&apos;s{" "}
                <span className="text-[#059669] font-semibold">
                  {formatCurrency(additionalAnnual)}/year
                </span>{" "}
                you&apos;re leaving on the table.
              </motion.p>
            </div>
          </div>

          {/* CTA */}
          <div className="mt-10 flex justify-center">
            <a
              href="#waitlist"
              className="inline-flex items-center gap-2 bg-[#059669] hover:bg-[#047857] text-white font-semibold text-lg px-8 py-4 rounded-xl transition-all duration-200 shadow-[0_0_30px_rgba(5,150,105,0.35)] hover:shadow-[0_0_45px_rgba(5,150,105,0.55)] hover:-translate-y-0.5"
            >
              Start Recovering &rarr; Join the Waitlist
            </a>
          </div>
        </div>
      </motion.div>
    </section>
  );
}

interface ResultRowProps {
  label: string;
  value: number;
  sublabel?: string;
  highlight?: "teal";
}

function ResultRow({ label, value, sublabel, highlight }: ResultRowProps) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
      <div>
        <span className="text-white/70 text-sm sm:text-base">{label}</span>
        {sublabel && (
          <span className="ml-2 text-white/30 text-xs">{sublabel}</span>
        )}
      </div>
      <motion.span
        key={value}
        initial={{ opacity: 0, x: 8 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.25, ease: "easeOut" }}
        className={
          highlight === "teal"
            ? "text-[#0d9488] font-bold text-lg sm:text-xl"
            : "text-white font-semibold text-lg sm:text-xl"
        }
      >
        {formatCurrency(value)}
      </motion.span>
    </div>
  );
}
