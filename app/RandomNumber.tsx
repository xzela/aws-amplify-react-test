"use client";

import { useEffect, useState } from "react";

export default function RandomNumber() {
  const [value, setValue] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    async function load() {
      try {
        const res = await fetch("/api/random-number", {
          signal: controller.signal,
          cache: "no-store",
        });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data: { value: number } = await res.json();
        setValue(data.value);
      } catch (err) {
        if (!controller.signal.aborted) setError(String(err));
      }
    }

    load();
    return () => controller.abort();
  }, []);

  return (
    <section className="flex w-full items-center justify-between rounded border border-black/10 px-4 py-3 dark:border-white/15">
      <h2 className="text-xl font-semibold">Random number</h2>
      <span className="font-mono text-2xl">
        {error ? `Error: ${error}` : value ?? "…"}
      </span>
    </section>
  );
}
