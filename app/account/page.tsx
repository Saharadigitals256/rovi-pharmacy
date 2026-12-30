"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useStore, fmt } from "@/lib/store";
import { Check, Heart } from "lucide-react";

export default function Account() {
  const { orders, wishlist } = useStore();
  const [name, setName] = useState(""); const [phone, setPhone] = useState(""); const [saved, setSaved] = useState(false);
  useEffect(() => {
    try { const a = JSON.parse(localStorage.getItem("rovi-account") || "{}"); setName(a.name || ""); setPhone(a.phone || ""); } catch {}
  }, []);
  return (
    <div className="max-w-4xl mx-auto px-3 py-6 space-y-5">
      <h1 className="font-black text-2xl text-rovi-950">My Account <span className="text-sm text-gray-500 font-semibold">(demo — stored on this device)</span></h1>
      <form className="bg-white rounded-2xl border border-gray-200 p-5 grid sm:grid-cols-2 gap-3 hover:shadow-xl transition-shadow"
        onSubmit={e => { e.preventDefault(); localStorage.setItem("rovi-account", JSON.stringify({ name, phone })); setSaved(true); }}>
        <label className="text-sm font-semibold">Name<input value={name} onChange={e => setName(e.target.value)} className="mt-1 w-full border rounded-lg px-3 py-2.5" /></label>
        <label className="text-sm font-semibold">Phone<input value={phone} onChange={e => setPhone(e.target.value)} placeholder="+234 ..." className="mt-1 w-full border rounded-lg px-3 py-2.5" /></label>
        <div className="sm:col-span-2 flex items-center gap-3">
          <button className="bg-rovi-800 hover:bg-rovi-600 transition text-white font-bold px-5 py-2.5 rounded-lg">Save profile</button>
          {saved && <span className="text-green-700 font-bold text-sm inline-flex items-center gap-1"><Check className="w-4 h-4" />Saved</span>}
          <Link href="/wishlist" className="ml-auto font-bold text-rovi-800 hover:underline inline-flex items-center gap-1.5"><Heart className="w-4 h-4" />Wishlist ({wishlist.length})</Link>
        </div>
      </form>
      <section className="bg-white rounded-2xl border border-gray-200 p-5 hover:shadow-xl transition-shadow">
        <h2 className="font-black text-lg">Order history (this device)</h2>
        {orders.length === 0 ? <p className="text-sm text-gray-600 mt-2">No orders yet. <Link href="/shop" className="text-rovi-800 font-bold underline">Start shopping</Link></p> : (
          <ul className="mt-3 space-y-2">
            {orders.map(o => (
              <li key={o.code} className="flex flex-wrap gap-x-4 gap-y-1 items-center border-b pb-2 text-sm">
                <Link href={`/order/${o.code}`} className="font-mono font-bold text-rovi-800 hover:underline">{o.code}</Link>
                <span>{new Date(o.createdAt).toLocaleDateString()}</span>
                <span className="font-bold">{o.status}</span>
                <span className="ml-auto font-black">{fmt(o.total)}</span>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
