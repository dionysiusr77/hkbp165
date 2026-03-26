"use client";

import { useEffect, useMemo, useState } from "react";

function getTargetDate(daysFromNow: number) {
  const now = new Date();
  now.setHours(0, 0, 0, 0);
  const target = new Date(now);
  target.setDate(target.getDate() + daysFromNow);
  return target;
}

function getTimeLeft(targetDate: Date) {
  const distance = targetDate.getTime() - Date.now();
  const safe = Math.max(distance, 0);

  return {
    days: Math.floor(safe / (1000 * 60 * 60 * 24)),
    hours: Math.floor((safe / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((safe / (1000 * 60)) % 60),
    seconds: Math.floor((safe / 1000) % 60)
  };
}

export default function Countdown({ daysFromNow = 206 }: { daysFromNow?: number }) {
  const targetDate = useMemo(() => getTargetDate(daysFromNow), [daysFromNow]);
  const [timeLeft, setTimeLeft] = useState(() => getTimeLeft(targetDate));

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(getTimeLeft(targetDate));
    }, 1000);

    return () => clearInterval(timer);
  }, [targetDate]);

  const blocks = useMemo(
    () => [
      { label: "Hari", value: timeLeft.days },
      { label: "Jam", value: timeLeft.hours },
      { label: "Menit", value: timeLeft.minutes },
      { label: "Detik", value: timeLeft.seconds }
    ],
    [timeLeft]
  );

  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
      {blocks.map((item) => (
        <div key={item.label} className="rounded-2xl border border-white/20 bg-white/10 p-4 text-center backdrop-blur">
          <p className="text-3xl font-bold sm:text-4xl">{String(item.value).padStart(2, "0")}</p>
          <p className="mt-2 text-sm text-white/80">{item.label}</p>
        </div>
      ))}
    </div>
  );
}
