"use client";
import React, { Suspense, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useStore, fmt, totals, makeCode, Order } from "@/lib/store";
import { BRANCHES } from "@/components/ui";

function CheckoutInner() {
  const params = useSearchParams();
  const router = useRouter();
  const { cart, products, addOrder, clearCart } = useStore();
  const [method, setMethod] = useState<"pickup" | "delivery">("pickup");
  const [form, setForm] = useState({ name: "", phone: "", branch: BRANCHES[0].name, window: "Today, within 2 hours", address: "", prescription: "" });
  const [err, setErr] = useState(""); const [paying, setPaying] = useState(false);
  const promo = params.get("promo") || "";
  const t = totals(cart, products, promo, method);
  const hasRx = t.lines.some(l => l.product.rx);
  if (!cart.length) return <div className="max-w-2xl mx-auto p-10 text-center"><h1 className="font-black text-2xl">Nothing to check out</h1><Link href="/shop" className="text-rovi-800 font-bold underline">Go shopping</Link></div>;
  const submit = (e: React.FormEvent) => {
    e.preventDefault(); setErr("");
    if (hasRx && form.prescription.trim().length < 8) { setErr("This order contains prescription-only items. Please add your prescription details (prescriber, medicine, date) — a pharmacist must verify them before collection or delivery."); return; }
    if (method === "delivery" && form.address.trim().length < 8) { setErr("Please enter a full delivery address."); return; }
    setPaying(true);
    setTimeout(() => {
      const order: Order = {
        code: makeCode(), createdAt: new Date().toISOString(), name: form.name, phone: form.phone,
        method, branch: form.branch, window: method === "pickup" ? form.window : undefined,
        address: method === "delivery" ? form.address : undefined,
        items: t.lines.map(l => ({ slug: l.slug, name: l.product.name, qty: l.qty, price: l.product.price, rx: l.product.rx })),
        subtotal: t.subtotal, discount: t.discount, pickupFee: t.pickupFee, deliveryFee: t.deliveryFee, total: t.total,
        promo: promo || undefined, prescriptionNote: hasRx ? form.prescription : undefined,
        status: hasRx ? "Awaiting Pharmacy Review" : method === "pickup" ? "Ready for Pickup" : "Processing",
      };
      addOrder(order); clearCart();
      router.push(`/order/${order.code}`);
    }, 900);
  };
  const input = "mt-1 w-full border rounded-lg px-3 py-2.5 text-sm";
  return (
    <form onSubmit={submit} className="max-w-6xl mx-auto px-3 sm:px-4 py-5 grid lg:grid-cols-3 gap-5">
      <div className="lg:col-span-2 space-y-4">
        <h1 className="font-black text-2xl text-rovi-950">Checkout</h1>
        <section className="bg-white rounded-2xl border border-gray-200 p-5 hover:shadow-xl transition-shadow">
          <h2 className="font-black">1 · Your details</h2>
          <div className="grid sm:grid-cols-2 gap-3 mt-3">
            <label className="text-sm font-semibold">Full name<input required value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} className={input} /></label>
            <label className="text-sm font-semibold">Phone number<input required value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} placeholder="+234 ..." className={input} /></label>
          </div>
        </section>
        <section className="bg-white rounded-2xl border border-gray-200 p-5 hover:shadow-xl transition-shadow">
          <h2 className="font-black">2 · Pickup or delivery</h2>
          <div className="grid grid-cols-2 gap-3 mt-3">
            {(["pickup", "delivery"] as const).map(m => (
              <button type="button" key={m} onClick={() => setMethod(m)}
                className={`rounded-xl border-2 p-4 font-black capitalize transition hover:shadow-lg hover:-translate-y-0.5 ${method === m ? "border-rovi-700 bg-rovi-50 text-rovi-900" : "border-gray-200 text-gray-600"}`}>
                {m === "pickup" ? "🏪 Store Pickup" : "🛵 Home Delivery"}
                <span className="block text-xs font-semibold mt-1">{m === "pickup" ? "QR ticket collection" : `+${fmt(1500)} delivery fee`}</span>
              </button>
            ))}
          </div>
          {method === "pickup" ? (
            <div className="grid sm:grid-cols-2 gap-3 mt-4">
              <label className="text-sm font-semibold">Pickup branch<select value={form.branch} onChange={e => setForm({ ...form, branch: e.target.value })} className={input}>
                {BRANCHES.map(b => <option key={b.id} value={b.name}>{b.name} — {b.address}</option>)}</select></label>
              <label className="text-sm font-semibold">Pickup window<select value={form.window} onChange={e => setForm({ ...form, window: e.target.value })} className={input}>
                {["Today, within 2 hours", "Today, evening", "Tomorrow morning", "Tomorrow evening"].map(w => <option key={w}>{w}</option>)}</select></label>
            </div>
          ) : (
            <label className="block text-sm font-semibold mt-4">Delivery address (Makurdi)<textarea required rows={3} value={form.address} onChange={e => setForm({ ...form, address: e.target.value })} className={input} placeholder="House/street, area, landmark" /></label>
          )}
        </section>
        {hasRx && (
          <section className="bg-amber-50 rounded-2xl border border-amber-300 p-5 hover:shadow-xl transition-shadow">
            <h2 className="font-black">3 · Prescription details (required)</h2>
            <p className="text-sm mt-1">Your order contains prescription-only items. Add the prescriber's name, medicine and date. A pharmacist verifies before collection/delivery; the order is held as <b>Awaiting Pharmacy Review</b> until approved.</p>
            <textarea rows={3} value={form.prescription} onChange={e => setForm({ ...form, prescription: e.target.value })} className={input} placeholder="e.g. Dr. A. Bello, FMC Makurdi — Augmentin Duo, prescribed 28 Dec 2026" />
          </section>
        )}
        <section className="bg-white rounded-2xl border border-gray-200 p-5 hover:shadow-xl transition-shadow">
          <h2 className="font-black">{hasRx ? "4" : "3"} · Payment (demo)</h2>
          <p className="text-sm text-gray-600 mt-1">This proposal site uses a <b>demo payment step</b> — no real card is charged. A live launch connects Paystack/Flutterwave with server-side verification.</p>
          {err && <p className="text-red-600 text-sm font-bold mt-3">{err}</p>}
          <button disabled={paying} className="mt-4 w-full bg-rovi-800 hover:bg-rovi-600 active:scale-95 transition disabled:opacity-60 text-white font-black py-3.5 rounded-lg">
            {paying ? "Processing demo payment..." : `Pay ${fmt(t.total)} (Demo)`}
          </button>
        </section>
      </div>
      <aside className="bg-white rounded-2xl border border-gray-200 p-5 h-fit hover:shadow-xl transition-shadow">
        <h2 className="font-black text-lg text-rovi-950">Order Summary</h2>
        <ul className="text-sm space-y-2 mt-3">
          {t.lines.map(l => <li key={l.slug} className="flex justify-between gap-2"><span>{l.product.name} × {l.qty}{l.product.rx ? " (Rx)" : ""}</span><b>{fmt(l.product.price * l.qty)}</b></li>)}
        </ul>
        <dl className="text-sm space-y-2 mt-4 border-t pt-3">
          <div className="flex justify-between"><dt>Subtotal</dt><dd className="font-bold">{fmt(t.subtotal)}</dd></div>
          {t.discount > 0 && <div className="flex justify-between text-green-700"><dt>Promo {promo.toUpperCase()} (−10%)</dt><dd className="font-bold">−{fmt(t.discount)}</dd></div>}
          <div className="flex justify-between"><dt>Pickup fee (every order)</dt><dd className="font-bold">{fmt(t.pickupFee)}</dd></div>
          {method === "delivery" && <div className="flex justify-between"><dt>Delivery fee</dt><dd className="font-bold">{fmt(t.deliveryFee)}</dd></div>}
          <div className="flex justify-between border-t pt-2 text-base"><dt className="font-black">Total</dt><dd className="font-black text-rovi-900">{fmt(t.total)}</dd></div>
        </dl>
      </aside>
    </form>
  );
}
export default function Checkout() { return <Suspense><CheckoutInner /></Suspense>; }
