"use client";

import { Area, AreaChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

const data = Array.from({ length: 14 }, (_, i) => ({
  day: `Day ${i + 1}`,
  visits: Math.round(8000 + Math.random() * 5000 + i * 350),
  conversions: Math.round(800 + Math.random() * 400 + i * 50),
}));

export function TrafficChart() {
  return (
    <div className="rounded-2xl border border-border bg-card p-5">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h3 className="text-sm font-semibold">Traffic (last 14 days)</h3>
          <p className="text-xs text-muted-foreground">Page views and tool conversions</p>
        </div>
        <div className="flex items-center gap-3 text-xs">
          <span className="inline-flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-indigo-500" />Visits</span>
          <span className="inline-flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-fuchsia-500" />Conversions</span>
        </div>
      </div>
      <div className="h-72">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data}>
            <defs>
              <linearGradient id="cv" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#6366f1" stopOpacity={0.4} />
                <stop offset="100%" stopColor="#6366f1" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="cn" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#d946ef" stopOpacity={0.4} />
                <stop offset="100%" stopColor="#d946ef" stopOpacity={0} />
              </linearGradient>
            </defs>
            <XAxis dataKey="day" stroke="currentColor" strokeOpacity={0.4} fontSize={11} />
            <YAxis stroke="currentColor" strokeOpacity={0.4} fontSize={11} />
            <Tooltip contentStyle={{ background: "hsl(var(--popover))", border: "1px solid hsl(var(--border))", borderRadius: 12 }} />
            <Area type="monotone" dataKey="visits" stroke="#6366f1" strokeWidth={2} fill="url(#cv)" />
            <Area type="monotone" dataKey="conversions" stroke="#d946ef" strokeWidth={2} fill="url(#cn)" />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
