"use client";

import { Reveal } from "./reveal";

/** Banner for inner pages. */
export function PageHero({
  eyebrow,
  title,
  sub,
}: {
  eyebrow: string;
  title: string;
  sub?: string;
}) {
  return (
    <section className="relative overflow-hidden bg-forest-deep pb-16 pt-36 text-center sm:pb-20">
      <div
        aria-hidden
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 70% 55% at 50% 115%, rgba(100,119,71,0.4), transparent), radial-gradient(ellipse 55% 40% at 80% -5%, rgba(184,149,82,0.14), transparent)",
        }}
      />
      <div className="container-x relative">
        <Reveal>
          <p className="eyebrow !text-gold-light">{eyebrow}</p>
          <h1 className="display mx-auto mt-5 max-w-3xl text-5xl text-ivory sm:text-6xl">
            {title}
          </h1>
          <div className="gold-rule mx-auto mt-6" aria-hidden />
          {sub && (
            <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-ivory/70">
              {sub}
            </p>
          )}
        </Reveal>
      </div>
    </section>
  );
}
