/*
 * Copyright 2026 Van Trung Thanh (Thanh09Junior)
 * Licensed under the Apache License, Version 2.0 (see LICENSE).
 * Source & project home: https://github.com/Thanh09Junior/Thanh09Junior
 */

"use client";

import { useEffect, useState } from "react";

function formatHcmcTime(): string {
  try {
    return new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Ho_Chi_Minh",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false,
    }).format(new Date());
  } catch {
    return "--:--:--";
  }
}

export function TelemetryClock() {
  const [time, setTime] = useState<string>("--:--:--");

  useEffect(() => {
    const tick = () => setTime(formatHcmcTime());
    const raf = window.requestAnimationFrame(tick);
    const id = window.setInterval(tick, 1000);
    return () => {
      window.cancelAnimationFrame(raf);
      window.clearInterval(id);
    };
  }, []);

  return (
    <span className="font-mono text-xs font-medium text-ink-muted tabular-nums">
      HCMC {time} UTC+7
    </span>
  );
}
