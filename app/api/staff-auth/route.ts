import { NextResponse } from "next/server";

// Staff/admin passcode is read from the STAFF_PASSCODE environment variable
// (set in Vercel project settings). The fallback below is a documented DEMO
// value for local proposal testing only — always set STAFF_PASSCODE in
// production so the real passcode never lives in the repository.
const DEMO_FALLBACK = "rovi-demo-staff";

export async function POST(req: Request) {
  const { passcode } = await req.json().catch(() => ({ passcode: "" }));
  const expected = process.env.STAFF_PASSCODE || DEMO_FALLBACK;
  if (typeof passcode === "string" && passcode.length > 0 && passcode === expected) {
    return NextResponse.json({ ok: true });
  }
  return NextResponse.json({ ok: false }, { status: 401 });
}
