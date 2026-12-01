"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import Link from "next/link";
import { useRef } from "react";
import { dict } from "@/lib/i18n";
import { useT } from "./providers";
import { LeafCanvas } from "./leaf-canvas";

export function Hero() {
  const t = useT();
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const contentY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 120]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0]);

  return (
    <section
      ref={ref}
      className="relative flex min-h-[100svh] items-center justify-center overflow-hidden bg-forest-deep"
    >
      {/* base gradient */}
      <div
        aria-hidden
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 90% 60% at 50% 110%, rgba(100,119,71,0.35), transparent), radial-gradient(ellipse 70% 50% at 50% -10%, rgba(184,149,82,0.12), transparent)",
        }}
      />
      <LeafCanvas />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-forest-deep to-transparent"
      />

      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="container-x relative z-10 flex flex-col items-center pb-24 pt-32 text-center"
      >
        <motion.p
          className="eyebrow !text-gold-light"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.9 }}
        >
          {t(dict.hero.eyebrow)}
        </motion.p>
        <motion.h1
          className="display mt-6 max-w-4xl text-5xl leading-[0.98] text-ivory sm:text-6xl lg:text-7xl"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
        >
          {t(dict.hero.headline)}
        </motion.h1>
        <motion.div
          className="gold-rule mt-7"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ delay: 0.9, duration: 0.8 }}
        />
        <motion.p
          className="mt-7 max-w-xl text-base leading-relaxed text-ivory/75 sm:text-lg"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.9 }}
        >
          {t(dict.hero.sub)}
        </motion.p>
        <motion.div
          className="mt-10 flex flex-col gap-4 sm:flex-row"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.9 }}
        >
          <Link href="/menu" className="btn btn-gold">
            {t(dict.common.exploreMenu)}
          </Link>
          <Link href="/book" className="btn btn-outline !text-ivory">
            {t(dict.common.planEvent)}
          </Link>
        </motion.div>
      </motion.div>

      {/* scroll cue */}
      <motion.div
        aria-hidden
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
      >
        <motion.div
          className="h-12 w-px bg-gradient-to-b from-transparent via-gold to-transparent"
          animate={reduce ? undefined : { scaleY: [1, 1.25, 1], opacity: [0.6, 1, 0.6] }}
          transition={{ duration: 2.4, repeat: Infinity }}
        />
      </motion.div>
    </section>
  );
}
