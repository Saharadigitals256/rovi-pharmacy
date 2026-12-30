"use client";
import React, { useState } from "react";
import { useStore, fmt, Order } from "@/lib/store";
import { PasscodeGate } from "@/components/ui";

function StaffInner() {
  const { orders, updateOrder } = useStore();
  const [code, setCode] = useState("");
  const [result, setResult] = useState<{ ok: boolean; msg: string; order?: Order } | null>(null);
  const verify = (e: React.FormEvent) => {
    e.preventDefault();
    const o = orders.find(x => x.code.toUpperCase() === code.trim().toUpperCase());
    if (!o) { setResult({ ok: false, msg: "❌ ORDER NOT FOUND — check the code and try again." }); return; }
    if (o.status === "Collected") { setResult({ ok: false, msg: "❌ ALREADY COLLECTED — this code has been used and is invalid.", order: o }); return; }
    if (o.status === "Cancelled") { setResult({ ok: false, msg: "❌ ORDER CANCELLED — do not release.", order: o }); return; }
    if (o.status === "Awaiting Pharmacy Review") { setResult({ ok: false, msg: "⛔ AWAITING PHARMACY REVIEW — prescription not yet approved. Do not release until an admin approves it.", order: o }); return; }
    if (o.method !== "pickup") { setResult({ ok: false, msg: "❌ This is a delivery order, not a pickup order.", order: o }); return; }
    setResult({ ok: true, msg: "✅ ORDER VERIFIED – READY FOR COLLECTION", order: o });
  };
  const collect = () => {
    if (!result?.order) return;
    updateOrder(result.order.code, { status: "Collected", collectedAt: new Date().toISOString() });
    setResult({ ok: false, msg: "📦 COLLECTED — code invalidated. Thank the customer!", order: { ...result.order, status: "Collected" } });
  };
  return (
    <div className="max-w-2xl mx-auto px-3 py-6">
      <h1 className="font-black text-2xl text-rovi-950">Staff Pickup Verification</h1>
      <p className="text-sm text-gray-600 mt-1">Scan the customer's QR with a camera where supported, or type the pickup code below. Demo orders are stored in this browser.</p>
      <form onSubmit={verify} className="bg-white rounded-2xl border border-gray-200 p-5 mt-4 flex gap-2 hover:shadow-xl transition-shadow">
        <input required value={code} onChange={e => setCode(e.target.value)} placeholder="ROVI-XXXX-XXXX" className="flex-1 min-w-0 border rounded-lg px-3 py-3 font-mono font-bold uppercase" />
        <button className="bg-rovi-800 hover:bg-rovi-600 transition text-white font-black px-5 rounded-lg">Verify</button>
      </form>
      {result && (
        <div className={`rounded-2xl border-2 p-5 mt-4 ${result.ok ? "bg-green-50 border-green-500" : "bg-red-50 border-red-400"}`}>
          <div className={`font-black text-lg ${result.ok ? "text-green-800" : "text-red-700"}`}>{result.msg}</div>
          {result.order && (
            <dl className="text-sm space-y-1.5 mt-3">
              <div className="flex justify-between"><dt>Order</dt><dd className="font-mono font-bold">{result.order.code}</dd></div>
              <div className="flex justify-between"><dt>Customer</dt><dd className="font-bold">{result.order.name} · {result.order.phone}</dd></div>
              <div className="flex justify-between"><dt>Branch</dt><dd className="font-bold">{result.order.branch}</dd></div>
              <div className="flex justify-between"><dt>Status</dt><dd className="font-bold">{result.order.status}</dd></div>
              {result.order.items.map(i => <div key={i.slug} className="flex justify-between"><dt>{i.name} × {i.qty}{i.rx ? " (Rx)" : ""}</dt><dd className="font-bold">{fmt(i.price * i.qty)}</dd></div>)}
              <div className="flex justify-between border-t pt-2 font-black"><dt>Total (incl. {fmt(result.order.pickupFee)} pickup fee)</dt><dd>{fmt(result.order.total)}</dd></div>
            </dl>
          )}
          {result.ok && <button onClick={collect} className="mt-4 w-full bg-green-700 hover:bg-green-600 active:scale-95 transition text-white font-black py-3 rounded-lg">Mark as COLLECTED</button>}
        </div>
      )}
      <div className="bg-white rounded-2xl border border-gray-200 p-5 mt-4 hover:shadow-lg transition-shadow">
        <h2 className="font-black">Pickup orders on this device ({orders.filter(o => o.method === "pickup").length})</h2>
        <ul className="text-sm mt-2 space-y-1.5">
          {orders.filter(o => o.method === "pickup").map(o => (
            <li key={o.code} className="flex justify-between gap-2"><span className="font-mono font-semibold">{o.code}</span><span>{o.name}</span><b className={o.status === "Collected" ? "text-gray-400" : "text-rovi-800"}>{o.status}</b></li>
          ))}
          {orders.length === 0 && <li className="text-gray-500">No orders yet — place a test order from the shop.</li>}
        </ul>
      </div>
    </div>
  );
}
export default function Staff() { return <PasscodeGate title="Staff Pickup Verification"><StaffInner /></PasscodeGate>; }
