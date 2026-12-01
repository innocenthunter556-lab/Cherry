"use client";

import { useEffect } from "react";
import Link from "next/link";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("app error", error.digest ?? error.message);
  }, [error]);

  return (
    <section className="grid min-h-[80vh] place-items-center bg-ivory px-6 pt-20 text-center">
      <div>
        <h1 className="display text-4xl text-forest">Something went wrong</h1>
        <p className="mx-auto mt-4 max-w-md text-ink/65">
          An unexpected error occurred. Please try again — if it persists, reach us on WhatsApp.
        </p>
        <div className="mt-8 flex justify-center gap-3">
          <button onClick={reset} className="btn btn-forest">
            Try Again
          </button>
          <Link href="/" className="btn btn-outline !border-forest/30 !text-forest">
            Home
          </Link>
        </div>
      </div>
    </section>
  );
}
