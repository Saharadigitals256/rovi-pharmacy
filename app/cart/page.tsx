"use client";
import React, { useState } from "react";
import Link from "next/link";
import { useStore, fmt, totals } from "@/lib/store";
import { Minus, Plus, ShoppingCart } from "lucide-react";

export default function Cart() {
  const { cart, products, setQty, removeFromCart } = useStore();
  const [promo, setPromo] = useState(""); const [applied, setApplied] = useState("");
  const [msg, setMsg] = useState("");
  const t = totals(cart, products, applied, "pickup");
  if (!cart.length) return (
    <div className="max-w-2xl mx-auto p-10 text-center">
      <ShoppingCart className="w-16 h-16 text-rovi-800 mx-auto" strokeWidth={1.5} /><h1 className="font-black text-2xl mt-3">Your cart is empty</h1>
      <Link href="/shop" className="inline-block mt-4 bg-rovi-800 text-white font-bold px-6 py-3 rounded-lg hover:bg-rovi-600 transition">Start shopping</Link>
    </div>);
  return (
    <div className="max-w-6xl w-full mx-auto px-3 sm:px-4 py-5 grid grid-cols-1 lg:grid-cols-3 gap-5">
      <div className="lg:col-span-2 space-y-3">
        <h1 className="font-black text-2xl text-rovi-950">Cart ({cart.length} item{cart.length > 1 ? "s" : ""})</h1>
        {t.lines.map(l => (
          <div key={l.slug} className="bg-white rounded-2xl border border-gray-200 p-3 flex gap-3 items-center transition hover:shadow-xl hover:-translate-y-0.5">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={l.product.image} alt={l.product.name} className="w-16 h-16 sm:w-20 sm:h-20 object-contain shrink-0" />
            <div className="flex-1 min-w-0">
              <Link href={`/product/${l.slug}`} className="font-bold text-sm hover:text-rovi-800">{l.product.name}</Link>
              {l.product.rx && <span className="ml-2 bg-rovi-900 text-white text-[10px] font-black px-1.5 py-0.5 rounded">Rx</span>}
              <div className="text-rovi-900 font-black">{fmt(l.product.price)}</div>
              <button onClick={() => removeFromCart(l.slug)} className="text-xs text-red-600 font-semibold hover:underline">Remove</button>
            </div>
            <div className="flex items-center border rounded-lg">
              <button aria-label="Decrease quantity" onClick={() => setQty(l.slug, l.qty - 1)} className="px-2.5 py-1.5 hover:bg-rovi-50"><Minus className="w-4 h-4" /></button>
              <span className="px-2 font-bold text-sm">{l.qty}</span>
              <button aria-label="Increase quantity" onClick={() => setQty(l.slug, l.qty + 1)} className="px-2.5 py-1.5 hover:bg-rovi-50"><Plus className="w-4 h-4" /></button>
            </div>
            <div className="font-black w-24 text-right hidden sm:block">{fmt(l.product.price * l.qty)}</div>
          </div>
        ))}
      </div>
      <aside className="bg-white rounded-2xl border border-gray-200 p-5 h-fit hover:shadow-xl transition-shadow">
        <h2 className="font-black text-lg text-rovi-950">Order Summary</h2>
        <form className="flex gap-2 mt-3" onSubmit={e => {
          e.preventDefault();
          if (promo.trim().toUpperCase() === "ROVI10") { setApplied("ROVI10"); setMsg("ROVI10 applied — 10% off."); }
          else { setApplied(""); setMsg("That promo code is not valid."); }
        }}>
          <input value={promo} onChange={e => setPromo(e.target.value)} placeholder="Promo code (try ROVI10)" className="flex-1 min-w-0 border rounded-lg px-3 py-2 text-sm" />
          <button className="bg-rovi-800 hover:bg-rovi-600 transition text-white font-bold px-3 rounded-lg text-sm">Apply</button>
        </form>
        {msg && <p className="text-xs font-semibold mt-2">{msg}</p>}
        <dl className="text-sm space-y-2 mt-4">
          <div className="flex justify-between"><dt>Subtotal</dt><dd className="font-bold">{fmt(t.subtotal)}</dd></div>
          {t.discount > 0 && <div className="flex justify-between text-green-700"><dt>Promo ROVI10 (−10%)</dt><dd className="font-bold">−{fmt(t.discount)}</dd></div>}
          <div className="flex justify-between"><dt>Pickup fee (every order)</dt><dd className="font-bold">{fmt(t.pickupFee)}</dd></div>
          <div className="flex justify-between border-t pt-2 text-base"><dt className="font-black">Total</dt><dd className="font-black text-rovi-900">{fmt(t.total)}</dd></div>
        </dl>
        <p className="text-xs text-gray-500 mt-2">Home delivery adds {fmt(1500)} at checkout. Demo prices.</p>
        <Link href={`/checkout${applied ? `?promo=${applied}` : ""}`} className="block text-center mt-4 bg-rovi-800 hover:bg-rovi-600 active:scale-95 transition text-white font-black py-3 rounded-lg">Checkout</Link>
        <Link href="/shop" className="block text-center mt-2 text-sm font-bold text-rovi-800 hover:underline">Continue shopping</Link>
      </aside>
    </div>
  );
}
