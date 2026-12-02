"use client";

import Link from "next/link";
import { dict } from "@/lib/i18n";
import { useT } from "@/components/providers";

export default function NotFound() {
  const t = useT();
  return (
    <section className="grid min-h-[80vh] place-items-center bg-forest-deep px-6 pt-20 text-center">
      <div>
        <p className="display text-8xl text-gold/40">404</p>
        <h1 className="display mt-4 text-4xl text-ivory">{t(dict.notFound.title)}</h1>
        <p className="mx-auto mt-4 max-w-md text-ivory/70">{t(dict.notFound.body)}</p>
        <Link href="/" className="btn btn-gold mt-8">
          {t(dict.notFound.home)}
        </Link>
      </div>
    </section>
  );
}
