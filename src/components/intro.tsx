"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { dict } from "@/lib/i18n";
import { useT } from "./providers";

const STORAGE_KEY = "scc-intro-seen";
const DURATION_MS = 9000; // 9s cinematic intro

/**
 * Cinematic brand intro: leaf draw → tagline → brand reveal → dissolve.
 * Skippable at any time; plays once per session; reduced-motion users skip it.
 */
export function Intro() {
  const t = useT();
  const reduce = useReducedMotion();
  const [phase, setPhase] = useState<"hidden" | "playing" | "done">("hidden");
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);

  useEffect(() => {
    const seen = window.sessionStorage.getItem(STORAGE_KEY);
    if (seen || reduce) {
      setPhase("done");
      return;
    }
    setPhase("playing");
    timers.current.push(setTimeout(finish, DURATION_MS));
    return () => timers.current.forEach(clearTimeout);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reduce]);

  function finish() {
    window.sessionStorage.setItem(STORAGE_KEY, "1");
    setPhase("done");
  }

  if (phase !== "playing") return null;

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-[90] flex flex-col items-center justify-center overflow-hidden bg-forest-deep"
        exit={{ opacity: 0, scale: 1.04 }}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        role="dialog"
        aria-label="Sri Chakra Caterers introduction"
      >
        {/* drifting light beams */}
        <motion.div
          aria-hidden
          className="absolute inset-0 opacity-40"
          initial={{ backgroundPosition: "0% 0%" }}
          animate={{ backgroundPosition: "100% 100%" }}
          transition={{ duration: DURATION_MS / 1000, ease: "linear" }}
          style={{
            background:
              "radial-gradient(ellipse 60% 45% at 30% 20%, rgba(184,149,82,0.18), transparent), radial-gradient(ellipse 50% 40% at 75% 80%, rgba(100,119,71,0.25), transparent)",
          }}
        />

        {/* banana leaf drawing itself */}
        <motion.svg
          viewBox="0 0 200 320"
          className="absolute h-[62vh] max-h-[540px] text-leaf"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2 }}
          aria-hidden
        >
          <motion.path
            d="M100 10 C 150 60, 176 130, 172 210 C 168 280, 132 310, 100 314 C 68 310, 32 280, 28 210 C 24 130, 50 60, 100 10 Z"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 3.2, ease: "easeInOut" }}
          />
          <motion.path
            d="M100 10 L100 314"
            stroke="currentColor"
            strokeWidth="1.2"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 2.6, delay: 0.8, ease: "easeInOut" }}
          />
          {[0.25, 0.45, 0.65, 0.85].map((p, i) => (
            <motion.path
              key={p}
              d={`M100 ${40 + p * 250} Q ${60 + i * 4} ${70 + p * 240} ${34 + i * 3} ${100 + p * 200}`}
              stroke="currentColor"
              strokeWidth="0.8"
              fill="none"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 0.8 }}
              transition={{ duration: 1.6, delay: 1.6 + i * 0.35 }}
            />
          ))}
          {[0.25, 0.45, 0.65, 0.85].map((p, i) => (
            <motion.path
              key={`r${p}`}
              d={`M100 ${40 + p * 250} Q ${140 - i * 4} ${70 + p * 240} ${166 - i * 3} ${100 + p * 200}`}
              stroke="currentColor"
              strokeWidth="0.8"
              fill="none"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 0.8 }}
              transition={{ duration: 1.6, delay: 1.8 + i * 0.35 }}
            />
          ))}
        </motion.svg>

        {/* words */}
        <div className="relative z-10 flex flex-col items-center px-6 text-center">
          <motion.p
            className="eyebrow !text-gold-light"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2, duration: 1 }}
          >
            {t(dict.intro.welcome)}
          </motion.p>
          <motion.h1
            className="display mt-4 text-5xl text-ivory sm:text-7xl"
            initial={{ opacity: 0, y: 28, filter: "blur(8px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ delay: 2, duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
          >
            Sri Chakra
            <span className="mt-1 block text-2xl tracking-[0.35em] text-gold-light sm:text-3xl">
              CATERERS
            </span>
          </motion.h1>
          <motion.div
            className="gold-rule mt-6"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 3.4, duration: 1 }}
          />
          <motion.p
            className="mt-6 max-w-md text-sm text-ivory/75 sm:text-base"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 4.2, duration: 1.1 }}
          >
            {t(dict.intro.line2)}
          </motion.p>
          <motion.p
            className="display mt-8 text-xl italic text-gold-light sm:text-2xl"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 6, duration: 1.4 }}
          >
            {t(dict.hero.headline)}
          </motion.p>
        </div>

        <motion.button
          onClick={finish}
          className="btn btn-outline absolute bottom-8 right-8 !border-ivory/40 !text-ivory"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
        >
          {t(dict.common.skipIntro)}
        </motion.button>

        {/* progress hairline */}
        <motion.div
          aria-hidden
          className="absolute bottom-0 left-0 h-0.5 bg-gold"
          initial={{ width: "0%" }}
          animate={{ width: "100%" }}
          transition={{ duration: DURATION_MS / 1000, ease: "linear" }}
        />
      </motion.div>
    </AnimatePresence>
  );
}
