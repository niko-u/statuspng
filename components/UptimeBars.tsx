"use client";

type Bar = { date: string; up: boolean; count: number };

export default function UptimeBars({ bars }: { bars: Bar[] }) {
  // Show last 90 bars, pad if needed
  const padded = Array.from({ length: 90 }, (_, i) => bars[i] || { date: "", up: true, count: 0 });

  return (
    <div className="flex gap-[2px] items-end h-8">
      {padded.map((b, i) => (
        <div
          key={i}
          className="flex-1 rounded-sm min-w-[2px] h-full transition-colors"
          style={{
            backgroundColor: b.count === 0 ? "#e5e7eb" : b.up ? "#22c55e" : "#ef4444",
            opacity: b.count === 0 ? 0.4 : 1,
          }}
          title={b.date ? `${b.date}: ${b.up ? "Up" : "Down"}` : "No data"}
        />
      ))}
    </div>
  );
}
