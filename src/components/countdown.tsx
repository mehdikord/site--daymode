"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { pad2 } from "@/lib/format";
import { cn } from "@/lib/utils";

/** Deterministic mock deadline: the next boundary of an `hours`-long window. */
export const windowEnd = (hours: number, now: number) => {
  const w = hours * 3600_000;
  return Math.ceil((now + 1) / w) * w;
};

export function useNow(interval = 1000) {
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- client clock
    setNow(Date.now());
    const id = setInterval(() => setNow(Date.now()), interval);
    return () => clearInterval(id);
  }, [interval]);
  return now;
}

export function splitTime(ms: number) {
  const s = Math.max(0, Math.floor(ms / 1000));
  return { h: Math.floor(s / 3600), m: Math.floor((s % 3600) / 60), s: s % 60 };
}

function Digit({ value, className }: { value: string; className?: string }) {
  return (
    <span className={cn("relative inline-flex overflow-hidden", className)}>
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={value}
          initial={{ y: "-100%", opacity: 0, filter: "blur(4px)" }}
          animate={{ y: "0%", opacity: 1, filter: "blur(0px)" }}
          exit={{ y: "100%", opacity: 0, filter: "blur(4px)" }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="inline-block tabular-nums"
        >
          {value}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

export function Countdown({ hours, variant = "big" }: { hours: number; variant?: "big" | "small" }) {
  const now = useNow();
  const t = now ? splitTime(windowEnd(hours, now) - now) : { h: 0, m: 0, s: 0 };
  const units = [
    { v: pad2(t.h), l: "ساعت" },
    { v: pad2(t.m), l: "دقیقه" },
    { v: pad2(t.s), l: "ثانیه" },
  ];

  if (variant === "small")
    return (
      <span className="ltr inline-flex items-center gap-1 font-bold tabular-nums" aria-label="زمان باقیمانده">
        {units.map((u, i) => (
          <span key={u.l} className="flex items-center gap-1">
            {i > 0 && <span className="opacity-50">:</span>}
            <span className="rounded-md bg-black/40 px-1.5 py-0.5">
              <Digit value={u.v} />
            </span>
          </span>
        ))}
      </span>
    );

  return (
    <div className="flex items-start gap-2 md:gap-3" aria-label="زمان باقیمانده تا پایان تخفیف" role="timer">
      {units.map((u, i) => (
        <div key={u.l} className="flex items-start gap-2 md:gap-3">
          {i > 0 && <span className="pt-3 text-3xl font-black text-cream/40 md:text-5xl">:</span>}
          <div className="text-center">
            <div className="grid min-w-[4.5rem] place-items-center rounded-2xl border border-white/15 bg-black/30 px-3 py-3 text-4xl font-black backdrop-blur-md md:min-w-[6rem] md:text-6xl">
              <Digit value={u.v} />
            </div>
            <span className="mt-2 block text-xs text-cream/70">{u.l}</span>
          </div>
        </div>
      ))}
    </div>
  );
}
