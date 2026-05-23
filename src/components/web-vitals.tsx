"use client";

import { useReportWebVitals } from "next/web-vitals";

export function WebVitalsReporter() {
  useReportWebVitals((metric) => {
    // Send to analytics endpoint (Supabase via /api/analytics)
    const body = JSON.stringify({
      kind: "vitals",
      name: metric.name,
      value: metric.value,
      id: metric.id,
      label: metric.label,
      path: typeof window !== "undefined" ? window.location.pathname : "",
      ts: Date.now(),
    });
    try {
      if (navigator.sendBeacon) {
        navigator.sendBeacon("/api/analytics", body);
      } else {
        fetch("/api/analytics", { method: "POST", body, keepalive: true, headers: { "content-type": "application/json" } });
      }
    } catch {}

    // Also forward to GA4 if configured
    const w = window as any;
    if (w.gtag) {
      w.gtag("event", metric.name, {
        event_category: "Web Vitals",
        value: Math.round(metric.name === "CLS" ? metric.value * 1000 : metric.value),
        event_label: metric.id,
        non_interaction: true,
      });
    }
  });
  return null;
}
