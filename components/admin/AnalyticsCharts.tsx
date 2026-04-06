"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

const COLORS = ["#25d366", "#ffb800", "#38bdf8", "#a78bfa", "#f472b6", "#94a3b8"];

type Props = {
  byInterest: { label: string; count: number }[];
  byVolume: { whatsAppVolume: string | null; _count: { _all: number } }[];
};

export function AnalyticsCharts({ byInterest, byVolume }: Props) {
  const volData = byVolume
    .filter((v) => v.whatsAppVolume)
    .map((v) => ({
      name: v.whatsAppVolume as string,
      value: v._count._all,
    }));

  const pieData = byInterest.map((i) => ({ name: i.label, value: i.count }));

  return (
    <div className="grid gap-8 lg:grid-cols-2">
      <div className="rounded-xl border border-border bg-card/40 p-4">
        <h3 className="mb-4 text-sm font-semibold">Intérêts automation</h3>
        <div className="h-[320px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={pieData}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                outerRadius={100}
                label
              >
                {pieData.map((_, i) => (
                  <Cell key={i} fill={COLORS[i % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
      <div className="rounded-xl border border-border bg-card/40 p-4">
        <h3 className="mb-4 text-sm font-semibold">Volume WhatsApp</h3>
        <div className="h-[320px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={volData} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
              <XAxis type="number" tick={{ fill: "#94a3b8", fontSize: 11 }} />
              <YAxis
                type="category"
                dataKey="name"
                width={120}
                tick={{ fill: "#94a3b8", fontSize: 10 }}
              />
              <Tooltip
                contentStyle={{
                  background: "#0f172a",
                  border: "1px solid #334155",
                }}
              />
              <Bar dataKey="value" fill="#25d366" radius={[0, 4, 4, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
