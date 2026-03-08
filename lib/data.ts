import { getMonitors, getChecks, getIncidents as fetchIncidents, type Check, type Monitor } from "./supabase";

export async function getMonitorsWithStatus() {
  const monitors = await getMonitors();
  const allChecks = await getChecks();
  if (!monitors.length) return [];

  return monitors.map((m) => {
    const monitorChecks = allChecks.filter((c) => c.monitor_id === m.id);
    const latest = monitorChecks.length > 0
      ? monitorChecks.reduce((a, b) => (a.checked_at > b.checked_at ? a : b))
      : null;

    const totalCount = monitorChecks.length;
    const upCount = monitorChecks.filter((c) => c.is_up).length;
    const uptimePercent = totalCount > 0 ? (upCount / totalCount) * 100 : null;

    // 90-day bars
    const bars = [];
    for (let i = 89; i >= 0; i--) {
      const d = new Date(Date.now() - i * 24 * 60 * 60 * 1000);
      const dateStr = d.toISOString().slice(0, 10);
      const dayChecks = monitorChecks.filter((c) => c.checked_at.startsWith(dateStr));
      const dayUp = dayChecks.length === 0 || dayChecks.every((c) => c.is_up);
      bars.push({ date: dateStr, up: dayUp, count: dayChecks.length });
    }

    // 24h chart data
    const since24h = new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString();
    const recentChecks = monitorChecks
      .filter((c) => c.checked_at >= since24h)
      .sort((a, b) => a.checked_at.localeCompare(b.checked_at));

    const chartData = recentChecks.map((c) => ({
      time: new Date(c.checked_at).toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" }),
      ms: c.response_time_ms,
    }));

    return {
      ...m,
      isUp: latest?.is_up ?? null,
      responseTime: latest?.response_time_ms ?? null,
      uptimePercent,
      bars,
      chartData,
    };
  });
}

export async function getIncidentsWithMonitors() {
  const incidents = await fetchIncidents();
  const monitors = await getMonitors();
  return incidents.map((inc) => ({
    ...inc,
    monitorName: monitors.find((m) => m.id === inc.monitor_id)?.name || "Unknown",
  }));
}
