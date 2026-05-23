import { TrafficChart } from "@/components/admin/traffic-chart";
import { StatCard } from "@/components/admin/stat-card";
import { Activity, MousePointerClick, Users, Zap } from "lucide-react";

export default function AdminAnalyticsPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Analytics</h1>
        <p className="mt-1 text-sm text-muted-foreground">Combined view of GA4, Search Console, and Web Vitals.</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Sessions" value="148,920" delta="+12.4%" positive icon={Users} />
        <StatCard label="Avg session" value="2m 38s" delta="+11s" positive icon={Activity} />
        <StatCard label="Bounce rate" value="38.2%" delta="-2.1%" positive icon={MousePointerClick} />
        <StatCard label="Conversions" value="9,488" delta="+18.0%" positive icon={Zap} />
      </div>

      <TrafficChart />

      <div className="rounded-2xl border border-border bg-card p-5">
        <h3 className="mb-3 text-sm font-semibold">Top search queries (Search Console)</h3>
        <table className="w-full text-sm">
          <thead className="text-left text-xs text-muted-foreground">
            <tr>
              <th className="py-2">Query</th>
              <th>Clicks</th>
              <th>Impr.</th>
              <th>CTR</th>
              <th>Position</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {[
              ["compress pdf", 18241, 240120, "7.6%", 4.2],
              ["merge pdf", 9342, 121120, "7.7%", 5.4],
              ["pdf to word", 7821, 102120, "7.7%", 6.1],
              ["jpg to pdf", 5443, 73210, "7.4%", 7.8],
              ["protect pdf", 3412, 50120, "6.8%", 8.4],
            ].map((row) => (
              <tr key={row[0] as string} className="py-2">
                <td className="py-2 font-medium">{row[0]}</td>
                <td>{row[1].toLocaleString()}</td>
                <td>{row[2].toLocaleString()}</td>
                <td>{row[3]}</td>
                <td>{row[4]}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="mt-3 text-xs text-muted-foreground">Connect Search Console API in <code className="rounded bg-secondary px-1">/api/admin/search-console</code> to swap mock data for live numbers.</p>
      </div>
    </div>
  );
}
