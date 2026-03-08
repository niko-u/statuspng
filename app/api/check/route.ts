import { getMonitors, addChecks } from "@/lib/supabase";
import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";
export const maxDuration = 30;

async function ping(url: string): Promise<{ status: number; ms: number; up: boolean }> {
  const start = Date.now();
  try {
    const res = await fetch(url, {
      method: "HEAD",
      redirect: "follow",
      signal: AbortSignal.timeout(10000),
    });
    return { status: res.status, ms: Date.now() - start, up: res.ok };
  } catch {
    return { status: 0, ms: Date.now() - start, up: false };
  }
}

export async function GET() {
  try {
    const monitors = await getMonitors();
    if (!monitors.length) return NextResponse.json({ error: "No monitors. Call /api/seed first." }, { status: 404 });

    const now = new Date().toISOString();
    const results = await Promise.all(
      monitors.map(async (m) => {
        const r = await ping(m.url);
        return {
          monitor_id: m.id,
          status: r.status,
          response_time_ms: r.ms,
          is_up: r.up,
          checked_at: now,
        };
      })
    );

    await addChecks(results);
    return NextResponse.json({ ok: true, checked: results.length, results });
  } catch (e: any) {
    return NextResponse.json({ error: e.message }, { status: 500 });
  }
}
