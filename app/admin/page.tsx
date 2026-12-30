"use client";
import React, { useMemo, useState } from "react";
import { useStore, fmt } from "@/lib/store";
import { PasscodeGate } from "@/components/ui";

const STATUSES = ["Order Placed", "Payment Confirmed", "Awaiting Pharmacy Review", "Processing", "Ready for Pickup", "Out for Delivery", "Collected", "Delivered", "Cancelled"];

function AdminInner() {
  const { orders, consultations, products, updateOrder, updateConsultation, setOverride } = useStore();
  const [tab, setTab] = useState<"orders" | "consultations" | "products">("orders");
  const sales = orders.filter(o => o.status !== "Cancelled").reduce((a, o) => a + o.total, 0);
  const low = useMemo(() => products.filter(p => p.stockHighLevel + p.stockPlaza <= 10), [products]);
  return (
    <div className="max-w-7xl mx-auto px-3 sm:px-4 py-6">
      <h1 className="font-black text-2xl text-rovi-950">Admin Dashboard <span className="text-sm text-gray-500 font-semibold">(demo data, this browser)</span></h1>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-4">
        {[["Total sales (demo)", fmt(sales)], ["Orders", String(orders.length)], ["Awaiting review", String(orders.filter(o => o.status === "Awaiting Pharmacy Review").length)], ["New consultations", String(consultations.filter(c => c.status === "New").length)]].map(([t, v]) => (
          <div key={t} className="bg-white rounded-2xl border border-gray-200 p-4 transition hover:shadow-xl hover:-translate-y-0.5">
            <div className="text-xs font-bold text-gray-500 uppercase">{t}</div><div className="font-black text-2xl text-rovi-900 mt-1">{v}</div>
          </div>
        ))}
      </div>
      <div className="flex gap-2 mt-5">
        {(["orders", "consultations", "products"] as const).map(t => (
          <button key={t} onClick={() => setTab(t)} className={`px-4 py-2 rounded-lg font-bold capitalize transition hover:scale-105 ${tab === t ? "bg-rovi-800 text-white" : "bg-white border border-gray-300"}`}>
            {t}{t === "consultations" && consultations.some(c => c.status === "New") ? ` (${consultations.filter(c => c.status === "New").length} new)` : ""}
          </button>
        ))}
      </div>

      {tab === "orders" && (
        <div className="space-y-3 mt-4">
          {orders.length === 0 && <p className="bg-white rounded-2xl border p-6 text-gray-600">No orders yet on this device.</p>}
          {orders.map(o => (
            <div key={o.code} className="bg-white rounded-2xl border border-gray-200 p-4 transition hover:shadow-xl">
              <div className="flex flex-wrap gap-x-4 gap-y-1 items-center">
                <span className="font-mono font-black">{o.code}</span><span className="font-bold">{o.name}</span><span className="text-sm text-gray-600">{o.phone}</span>
                <span className="text-sm">{o.method === "pickup" ? `🏪 ${o.branch}` : `🛵 ${o.address}`}</span>
                <span className="ml-auto font-black text-rovi-900">{fmt(o.total)}</span>
              </div>
              <div className="text-sm text-gray-700 mt-1">{o.items.map(i => `${i.name} × ${i.qty}${i.rx ? " (Rx)" : ""}`).join(" · ")} · pickup fee {fmt(o.pickupFee)}{o.deliveryFee ? ` · delivery ${fmt(o.deliveryFee)}` : ""}</div>
              {o.prescriptionNote && <div className="text-sm bg-amber-50 border border-amber-200 rounded-lg p-2 mt-2">📋 Prescription: {o.prescriptionNote}</div>}
              <div className="flex flex-wrap gap-2 mt-3 items-center">
                <span className={`font-black text-sm ${o.status === "Awaiting Pharmacy Review" ? "text-amber-700" : "text-rovi-800"}`}>{o.status}</span>
                {o.status === "Awaiting Pharmacy Review" && (
                  <button onClick={() => updateOrder(o.code, { status: o.method === "pickup" ? "Ready for Pickup" : "Processing" })}
                    className="bg-green-700 hover:bg-green-600 transition text-white text-sm font-bold px-3 py-1.5 rounded-lg">✓ Approve prescription</button>
                )}
                <select value={o.status} onChange={e => updateOrder(o.code, { status: e.target.value })} className="border rounded-lg px-2 py-1.5 text-sm font-semibold">
                  {STATUSES.map(s => <option key={s}>{s}</option>)}
                </select>
              </div>
            </div>
          ))}
        </div>
      )}

      {tab === "consultations" && (
        <div className="space-y-3 mt-4">
          {consultations.length === 0 && <p className="bg-white rounded-2xl border p-6 text-gray-600">No callback requests yet. They appear here when a customer uses “Talk to a Pharmacist → Request a callback”.</p>}
          {consultations.map(c => (
            <div key={c.id} className="bg-white rounded-2xl border border-gray-200 p-4 transition hover:shadow-xl">
              <div className="flex flex-wrap gap-x-4 items-center"><b>{c.name}</b><span className="text-sm">{c.phone}</span>
                <span className="text-sm bg-mint text-rovi-900 font-bold px-2 py-0.5 rounded">{c.topic}</span>
                <span className={`ml-auto font-black text-sm ${c.status === "New" ? "text-red-600" : "text-gray-500"}`}>{c.status}</span></div>
              <p className="text-sm text-gray-700 mt-1">{c.message}</p>
              <p className="text-xs text-gray-400">{new Date(c.createdAt).toLocaleString()}</p>
              <div className="flex gap-2 mt-2">
                {["Contacted", "Closed"].map(s => (
                  <button key={s} onClick={() => updateConsultation(c.id, s)} className="border border-rovi-700 text-rovi-900 text-sm font-bold px-3 py-1.5 rounded-lg hover:bg-rovi-50 transition">Mark {s.toLowerCase()}</button>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {tab === "products" && (
        <div className="mt-4 space-y-4">
          <div className="bg-amber-50 border border-amber-300 rounded-2xl p-4">
            <h2 className="font-black">⚠️ Low stock (≤10 across branches): {low.length}</h2>
            <p className="text-sm mt-1">{low.map(p => `${p.name} (${p.stockHighLevel + p.stockPlaza})`).join(" · ") || "None"}</p>
          </div>
          <div className="bg-white rounded-2xl border border-gray-200 overflow-x-auto hover:shadow-lg transition-shadow">
            <table className="w-full text-sm min-w-[720px]">
              <thead><tr className="text-left border-b bg-rovi-50"><th className="p-3">Product</th><th className="p-3">Price ₦</th><th className="p-3">Stock 13 Iorkyaa Ako</th><th className="p-3">Stock Rovi Plaza</th><th className="p-3">Rx</th></tr></thead>
              <tbody>
                {products.map(p => (
                  <tr key={p.slug} className="border-b hover:bg-rovi-50 transition">
                    <td className="p-3 font-semibold">{p.name}<span className="block text-xs text-gray-500">{p.category}</span></td>
                    <td className="p-3"><input type="number" min={0} defaultValue={p.price} className="w-28 border rounded px-2 py-1"
                      onBlur={e => setOverride(p.slug, { price: Math.max(0, +e.target.value || p.price) })} /></td>
                    <td className="p-3"><input type="number" min={0} defaultValue={p.stockHighLevel} className="w-20 border rounded px-2 py-1"
                      onBlur={e => setOverride(p.slug, { stockHighLevel: Math.max(0, +e.target.value || 0) })} /></td>
                    <td className="p-3"><input type="number" min={0} defaultValue={p.stockPlaza} className="w-20 border rounded px-2 py-1"
                      onBlur={e => setOverride(p.slug, { stockPlaza: Math.max(0, +e.target.value || 0) })} /></td>
                    <td className="p-3">{p.rx ? "Rx" : "—"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-gray-500">Edits save to this browser (demo). A live launch stores catalogue, orders and staff accounts in a database.</p>
        </div>
      )}
    </div>
  );
}
export default function Admin() { return <PasscodeGate title="Admin Dashboard"><AdminInner /></PasscodeGate>; }
