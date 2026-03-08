import { getMonitors, setMonitors } from "@/lib/supabase";
import { NextResponse } from "next/server";

const defaultMonitors = [
  { id: "m1", name: "PacePro", url: "https://pacepro.vercel.app" },
  { id: "m2", name: "Command Center", url: "https://command.compute.casa" },
  { id: "m3", name: "Voice Service", url: "https://voice.compute.casa" },
  { id: "m4", name: "DevKit", url: "https://devkit-omega.vercel.app" },
  { id: "m5", name: "GitPulse", url: "https://gitpulse-five.vercel.app" },
];

export async function GET() {
  try {
    await setMonitors(defaultMonitors);
    return NextResponse.json({ ok: true, monitors: defaultMonitors });
  } catch (e: any) {
    return NextResponse.json({ error: e.message }, { status: 500 });
  }
}
