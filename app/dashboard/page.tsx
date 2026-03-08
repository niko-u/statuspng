import { getMonitorsWithStatus, getIncidentsWithMonitors } from "@/lib/data";
import MonitorCard from "@/components/MonitorCard";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export default async function Dashboard() {
  const monitors = await getMonitorsWithStatus();
  const incidents = await getIncidentsWithMonitors();
  const upCount = monitors.filter((m) => m.isUp === true).length;

  return (
    <div className="min-h-screen bg-[#fafafa]">
      <div className="max-w-5xl mx-auto px-4 py-12">
        {/* Header */}
        <div className="flex items-center justify-between mb-10">
          <div>
            <h1 className="text-2xl font-semibold text-gray-900 tracking-tight">Dashboard</h1>
            <p className="text-sm text-gray-500 mt-1">Uptime monitoring overview</p>
          </div>
          <a href="/" className="text-sm text-gray-500 hover:text-gray-900 transition-colors">
            ← Status Page
          </a>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 mb-8">
          {[
            { label: "Monitors", value: monitors.length, color: "text-gray-900" },
            { label: "Up", value: upCount, color: "text-green-600" },
            { label: "Down", value: monitors.length - upCount, color: "text-red-600" },
          ].map((s) => (
            <div key={s.label} className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
              <p className="text-xs text-gray-400 font-medium uppercase tracking-wider mb-1">{s.label}</p>
              <p className={`text-3xl font-semibold ${s.color}`}>{s.value}</p>
            </div>
          ))}
        </div>

        {/* Monitor Cards with Charts */}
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
              showChart={true}
            />
          ))}
        </div>

        {/* Incidents */}
        <div>
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Incident Log</h2>
          {incidents.length === 0 ? (
            <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-8 text-center text-sm text-gray-400">
              No incidents recorded
            </div>
          ) : (
            <div className="space-y-3">
              {incidents.map((inc) => (
                <div key={inc.id} className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
                  <div className="flex items-center justify-between mb-1">
                    <div className="flex items-center gap-2">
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
                      <span className="text-xs text-gray-400">{inc.monitorName}</span>
                    </div>
                    <span className="text-xs text-gray-400">
                      {new Date(inc.started_at).toLocaleString()}
                    </span>
                  </div>
                  <h3 className="font-medium text-gray-900 text-sm">{inc.title}</h3>
                  {inc.message && <p className="text-xs text-gray-500 mt-1">{inc.message}</p>}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
