"use client";

import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";

type Point = { time: string; ms: number };

export default function ResponseChart({ data, label }: { data: Point[]; label?: string }) {
  if (!data.length) return <div className="text-sm text-gray-400 py-8 text-center">No data yet</div>;

  return (
    <div className="w-full h-48">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
          <XAxis dataKey="time" tick={{ fontSize: 11 }} stroke="#94a3b8" />
          <YAxis tick={{ fontSize: 11 }} stroke="#94a3b8" unit="ms" />
          <Tooltip
            contentStyle={{ fontSize: 12, borderRadius: 8, border: "1px solid #e5e7eb" }}
            labelStyle={{ fontWeight: 600 }}
          />
          <Line
            type="monotone"
            dataKey="ms"
            stroke="#3b82f6"
            strokeWidth={2}
            dot={false}
            name={label || "Response Time"}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
