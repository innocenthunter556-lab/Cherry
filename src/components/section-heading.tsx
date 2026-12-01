"use client";

import { Reveal } from "./reveal";

export function SectionHeading({
  eyebrow,
  title,
  sub,
  align = "center",
  dark = false,
}: {
  eyebrow: string;
  title: string;
  sub?: string;
  align?: "center" | "left";
  dark?: boolean;
}) {
  return (
    <Reveal
      className={
        align === "center"
          ? "mx-auto max-w-2xl text-center"
          : "max-w-2xl text-left"
      }
    >
      <p className="eyebrow">{eyebrow}</p>
      <h2
        className={`display mt-4 text-4xl sm:text-5xl ${
          dark ? "text-ivory" : "text-forest"
        }`}
      >
        {title}
      </h2>
      <div
        className={`gold-rule mt-5 ${align === "center" ? "mx-auto" : ""}`}
        aria-hidden
      />
      {sub && (
        <p
          className={`mt-5 text-base leading-relaxed ${
            dark ? "text-ivory/70" : "text-ink/70"
          }`}
        >
          {sub}
        </p>
      )}
    </Reveal>
  );
}
