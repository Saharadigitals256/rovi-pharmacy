"use client";
import React, { useState } from "react";
import Link from "next/link";
import { useStore, fmt, Order } from "@/lib/store";

const STEPS = ["Order Placed", "Payment Confirmed", "Awaiting Pharmacy Review", "Processing", "Ready for Pickup", "Collected"];
export default function Track() {
  const { orders } = useStore();
  const [code, setCode] = useState(""); const [phone, setPhone] = useState("");
  const [found, setFound] = useState<Order | null>(null); const [err, setErr] = useState("");
  const search = (e: React.FormEvent) => {
    e.preventDefault(); setErr(""); setFound(null);
    const o = orders.find(x => x.code.toUpperCase() === code.trim().toUpperCase() && x.phone.replace(/\D/g, "").endsWith(phone.replace(/\D/g, "").slice(-7)));
    if (o) setFound(o); else setErr("No order found with that number and phone on this device (demo orders live in this browser).");
  };
  return (
    <div className="max-w-2xl mx-auto px-3 py-6">
      <h1 className="font-black text-2xl text-rovi-950">Track your order</h1>
      <form onSubmit={search} className="bg-white rounded-2xl border border-gray-200 p-5 mt-4 space-y-3 hover:shadow-xl transition-shadow">
        <label className="block text-sm font-semibold">Order number<input required value={code} onChange={e => setCode(e.target.value)} placeholder="ROVI-XXXX-XXXX" className="mt-1 w-full border rounded-lg px-3 py-2.5 font-mono" /></label>
        <label className="block text-sm font-semibold">Phone number used at checkout<input required value={phone} onChange={e => setPhone(e.target.value)} placeholder="+234 ..." className="mt-1 w-full border rounded-lg px-3 py-2.5" /></label>
        {err && <p className="text-red-600 text-sm font-bold">{err}</p>}
        <button className="w-full bg-rovi-800 hover:bg-rovi-600 transition text-white font-black py-3 rounded-lg">Track</button>
      </form>
      {found && (
        <div className="bg-white rounded-2xl border border-gray-200 p-5 mt-4 hover:shadow-xl transition-shadow">
          <div className="flex justify-between flex-wrap gap-2"><span className="font-mono font-black">{found.code}</span>
            <span className="font-black text-rovi-800">{found.status}</span></div>
          <ol className="mt-4 space-y-2">
            {STEPS.filter(s => s !== "Awaiting Pharmacy Review" || found.items.some(i => i.rx)).map(s => {
              const done = STEPS.indexOf(s) <= STEPS.indexOf(found.status === "Delivered" || found.status === "Out for Delivery" ? "Ready for Pickup" : found.status);
              return <li key={s} className={`flex items-center gap-2 text-sm ${done ? "font-bold text-rovi-900" : "text-gray-400"}`}>
                <span className={`w-5 h-5 rounded-full grid place-items-center text-[11px] ${done ? "bg-rovi-700 text-white" : "bg-gray-200"}`}>{done ? "✓" : ""}</span>{s}</li>;
            })}
          </ol>
          <dl className="text-sm space-y-1.5 mt-4 border-t pt-3">
            {found.items.map(i => <div key={i.slug} className="flex justify-between"><dt>{i.name} × {i.qty}</dt><dd className="font-bold">{fmt(i.price * i.qty)}</dd></div>)}
            <div className="flex justify-between"><dt>Pickup fee (every order)</dt><dd className="font-bold">{fmt(found.pickupFee)}</dd></div>
            <div className="flex justify-between font-black"><dt>Total</dt><dd>{fmt(found.total)}</dd></div>
          </dl>
          {found.method === "pickup" && found.status !== "Collected" && <Link href={`/order/${found.code}`} className="inline-block mt-4 bg-rovi-800 text-white font-bold px-4 py-2 rounded-lg hover:bg-rovi-600 transition">View QR pickup ticket</Link>}
        </div>
      )}
    </div>
  );
}
