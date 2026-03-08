import { createClient } from "@supabase/supabase-js";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;
const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY!;

export const supabase = createClient(url, anonKey);
export const supabaseAdmin = createClient(url, serviceKey);

const BUCKET = "statusping";

export type Monitor = {
  id: string;
  name: string;
  url: string;
};

export type Check = {
  monitor_id: string;
  status: number;
  response_time_ms: number;
  is_up: boolean;
  checked_at: string;
};

export type Incident = {
  id: string;
  monitor_id: string;
  title: string;
  status: "investigating" | "identified" | "monitoring" | "resolved";
  message: string;
  started_at: string;
  resolved_at: string | null;
};

// JSON Storage helpers using Supabase Storage
async function readJSON<T>(path: string, fallback: T): Promise<T> {
  try {
    const { data, error } = await supabaseAdmin.storage.from(BUCKET).download(path);
    if (error || !data) return fallback;
    const text = await data.text();
    return JSON.parse(text) as T;
  } catch {
    return fallback;
  }
}

async function writeJSON(path: string, data: unknown): Promise<void> {
  const blob = new Blob([JSON.stringify(data)], { type: "application/json" });
  // Try update first, then upsert
  await supabaseAdmin.storage.from(BUCKET).upload(path, blob, {
    cacheControl: "0",
    upsert: true,
  });
}

// Monitors
export async function getMonitors(): Promise<Monitor[]> {
  return readJSON<Monitor[]>("data/monitors.json", []);
}

export async function setMonitors(monitors: Monitor[]): Promise<void> {
  await writeJSON("data/monitors.json", monitors);
}

// Checks - stored by date for efficient access
export async function getChecks(): Promise<Check[]> {
  return readJSON<Check[]>("data/checks.json", []);
}

export async function addChecks(newChecks: Check[]): Promise<void> {
  const existing = await getChecks();
  // Keep last 30 days of checks (roughly)
  const cutoff = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString();
  const filtered = existing.filter((c) => c.checked_at > cutoff);
  filtered.push(...newChecks);
  await writeJSON("data/checks.json", filtered);
}

// Incidents
export async function getIncidents(): Promise<Incident[]> {
  return readJSON<Incident[]>("data/incidents.json", []);
}

export async function setIncidents(incidents: Incident[]): Promise<void> {
  await writeJSON("data/incidents.json", incidents);
}
