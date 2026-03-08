import { getMonitorsWithStatus, getIncidentsWithMonitors } from "@/lib/data";
import MonitorCard from "@/components/MonitorCard";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export default async function StatusPage() {
  const monitors = await getMonitorsWithStatus();
  const incidents = await getIncidentsWithMonitors();
  const allUp = monitors.length > 0 && monitors.every((m) => m.isUp !== false);

  return (
    <div className="min-h-screen bg-[#fafafa]">
      <div className="max-w-3xl mx-auto px-4 py-12">
        {/* Header */}
        <div className="mb-10">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-8 h-8 bg-gray-900 rounded-lg flex items-center justify-center">
              <span className="text-white text-sm font-bold">S</span>
            </div>
            <h1 className="text-xl font-semibold text-gray-900 tracking-tight">StatusPing</h1>
          </div>
          <p className="text-sm text-gray-500">Service status and uptime monitoring</p>
        </div>

        {/* Overall Status Banner */}
        <div
          className={`rounded-xl p-5 mb-8 border ${
            monitors.length === 0
              ? "bg-gray-50 border-gray-100 text-gray-600"
              : allUp
              ? "bg-green-50 border-green-100 text-green-800"
              : "bg-red-50 border-red-100 text-red-800"
          }`}
        >
          <div className="flex items-center gap-3">
            <div className={`w-3 h-3 rounded-full ${monitors.length === 0 ? "bg-gray-400" : allUp ? "bg-green-500" : "bg-red-500"}`} />
            <span className="font-medium text-sm">
              {monitors.length === 0
                ? "No monitors configured — visit /api/seed to initialize"
                : allUp
                ? "All systems operational"
                : "Some systems are experiencing issues"}
            </span>
          </div>
        </div>

        {/* Monitor Cards */}
        <div className="space-y-4 mb-12">
          {monitors.map((m) => (
            <MonitorCard
              key={m.id}
              name={m.name}
              url={m.url}
              isUp={m.isUp}
              uptimePercent={m.uptimePercent}
              responseTime={m.responseTime}
              bars={m.bars}
              chartData={m.chartData}
            />
          ))}
        </div>

        {/* Incidents */}
        {incidents.length > 0 && (
          <div>
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Recent Incidents</h2>
            <div className="space-y-3">
              {incidents.map((inc) => (
                <div key={inc.id} className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
                  <div className="flex items-center gap-2 mb-1">
                    <span
                      className={`text-xs font-medium px-2 py-0.5 rounded-full ${
                        inc.status === "resolved"
                          ? "bg-green-100 text-green-700"
                          : inc.status === "investigating"
                          ? "bg-yellow-100 text-yellow-700"
                          : "bg-orange-100 text-orange-700"
                      }`}
                    >
                      {inc.status}
                    </span>
                    <span className="text-xs text-gray-400">
                      {new Date(inc.started_at).toLocaleDateString()}
                    </span>
                  </div>
                  <h3 className="font-medium text-gray-900 text-sm">{inc.title}</h3>
                  {inc.message && <p className="text-xs text-gray-500 mt-1">{inc.message}</p>}
                  <p className="text-xs text-gray-400 mt-1">{inc.monitorName}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Footer */}
        <div className="mt-16 pt-6 border-t border-gray-100 text-center">
          <p className="text-xs text-gray-400">
            Powered by StatusPing •{" "}
            <a href="/dashboard" className="text-blue-500 hover:underline">
              Dashboard
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
