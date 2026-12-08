"use client";

import { useEffect, useState } from "react";

/** Current seasonal sale: Christmas offer, ends 31 December, Finnish time (EET, UTC+2). */
export const SALE_ENDS = new Date("2026-12-31T23:59:59+02:00").getTime();
export const SALE_DISCOUNT = 0.2;

export type TimeLeft = { days: number; hours: number; minutes: number; seconds: number };

const getTimeLeft = (): TimeLeft | null => {
  const diff = SALE_ENDS - Date.now();
  if (diff <= 0) return null;
  return {
    days: Math.floor(diff / 86_400_000),
    hours: Math.floor((diff / 3_600_000) % 24),
    minutes: Math.floor((diff / 60_000) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
};

export const pad = (n: number) => String(n).padStart(2, "0");

/** True on the client while the sale runs; false during SSR and after it ends. */
export const useSaleActive = () => {
  const [active, setActive] = useState(false);
  useEffect(() => {
    const check = () => setActive(Date.now() < SALE_ENDS);
    const first = setTimeout(check, 0);
    const timer = setInterval(check, 60_000);
    return () => {
      clearTimeout(first);
      clearInterval(timer);
    };
  }, []);
  return active;
};

/** Live countdown: undefined until mounted (avoids a server/client clock mismatch), null once the sale ends. */
export const useSaleCountdown = () => {
  const [timeLeft, setTimeLeft] = useState<TimeLeft | null | undefined>(undefined);
  useEffect(() => {
    const tick = () => setTimeLeft(getTimeLeft());
    const first = setTimeout(tick, 0);
    const timer = setInterval(tick, 1000);
    return () => {
      clearTimeout(first);
      clearInterval(timer);
    };
  }, []);
  return timeLeft;
};
