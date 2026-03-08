"use client";

import UptimeBars from "./UptimeBars";
import ResponseChart from "./ResponseChart";

type Props = {
  name: string;
  url: string;
  isUp: boolean | null;
  uptimePercent: number | null;
  responseTime: number | null;
  bars: { date: string; up: boolean; count: number }[];
  chartData: { time: string; ms: number }[];
  showChart?: boolean;
};

export default function MonitorCard({ name, url, isUp, uptimePercent, responseTime, bars, chartData, showChart }: Props) {
  return (
    <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6 space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div
            className={`w-2.5 h-2.5 rounded-full ${
              isUp === null ? "bg-gray-300" : isUp ? "bg-green-500" : "bg-red-500"
            }`}
          />
          <div>
            <h3 className="font-semibold text-gray-900">{name}</h3>
            <p className="text-xs text-gray-400">{url}</p>
          </div>
        </div>
        <div className="text-right">
          <div className="text-sm font-medium text-gray-900">
            {uptimePercent !== null ? `${uptimePercent.toFixed(2)}%` : "—"}
          </div>
          <div className="text-xs text-gray-400">
            {responseTime !== null ? `${responseTime}ms` : "—"}
          </div>
        </div>
      </div>

      <UptimeBars bars={bars} />

      {showChart && <ResponseChart data={chartData} label={name} />}
    </div>
  );
}
