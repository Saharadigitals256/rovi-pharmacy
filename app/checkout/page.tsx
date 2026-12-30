"use client";
import React, { Suspense, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useStore, fmt, totals, makeCode, Order } from "@/lib/store";
import { BRANCHES } from "@/components/ui";
import { Store, Truck, Minus, Plus, Trash2, ShoppingCart } from "lucide-react";

function CheckoutInner() {
  const params = useSearchParams();
  const router = useRouter();
  const { cart, products, addOrder, clearCart, setQty, removeFromCart } = useStore();
  const [method, setMethod] = useState<"pickup" | "delivery">("pickup");
  const [form, setForm] = useState({ name: "", phone: "", branch: BRANCHES[0].name, window: "Today, within 2 hours", address: "" });
  const [err, setErr] = useState(""); const [paying, setPaying] = useState(false);
  const promo = params.get("promo") || "";
  const t = totals(cart, products, promo, method);
  if (!cart.length) return <div className="max-w-2xl mx-auto p-10 text-center"><h1 className="font-black text-2xl">Nothing to check out</h1><Link href="/shop" className="text-rovi-800 font-bold underline">Go shopping</Link></div>;
  const submit = (e: React.FormEvent) => {
    e.preventDefault(); setErr("");
    if (method === "delivery" && form.address.trim().length < 8) { setErr("Please enter a full delivery address."); return; }
    setPaying(true);
    setTimeout(() => {
      const order: Order = {
        code: makeCode(), createdAt: new Date().toISOString(), name: form.name, phone: form.phone,
        method, branch: form.branch, window: method === "pickup" ? form.window : undefined,
        address: method === "delivery" ? form.address : undefined,
        items: t.lines.map(l => ({ slug: l.slug, name: l.product.name, qty: l.qty, price: l.product.price, rx: l.product.rx })),
        subtotal: t.subtotal, discount: t.discount, pickupFee: t.pickupFee, deliveryFee: t.deliveryFee, total: t.total,
        promo: promo || undefined,
        status: method === "pickup" ? "Ready for Pickup" : "Processing",
      };
      addOrder(order); clearCart();
      router.push(`/order/${order.code}`);
    }, 900);
  };
  const input = "mt-1 w-full border rounded-lg px-3 py-2.5 text-sm";
  return (
    <form onSubmit={submit} className="max-w-6xl w-full mx-auto px-3 sm:px-4 py-5 grid grid-cols-1 lg:grid-cols-3 gap-5">
      <div className="lg:col-span-2 space-y-4 min-w-0 w-full">
        <h1 className="font-black text-2xl text-rovi-950">Checkout</h1>
        <section className="bg-white rounded-2xl border border-gray-200 p-4 sm:p-5 hover:shadow-xl transition-shadow max-w-full">
          <h2 className="font-black">1 · Your details</h2>
          <div className="grid sm:grid-cols-2 gap-3 mt-3">
            <label className="text-sm font-semibold">Full name<input required value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} className={input} /></label>
            <label className="text-sm font-semibold">Phone number<input required value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} placeholder="+234 ..." className={input} /></label>
          </div>
        </section>
        <section className="bg-white rounded-2xl border border-gray-200 p-4 sm:p-5 hover:shadow-xl transition-shadow max-w-full">
          <h2 className="font-black">2 · Pickup or delivery</h2>
          <div className="grid grid-cols-1 min-[420px]:grid-cols-2 gap-3 mt-3">
            {(["pickup", "delivery"] as const).map(m => (
              <button type="button" key={m} onClick={() => setMethod(m)}
                className={`rounded-xl border-2 p-4 font-black capitalize transition hover:shadow-lg hover:-translate-y-0.5 ${method === m ? "border-rovi-700 bg-rovi-50 text-rovi-900" : "border-gray-200 text-gray-600"}`}>
                <span className="inline-flex items-center gap-2">{m === "pickup" ? <Store className="w-5 h-5" /> : <Truck className="w-5 h-5" />}{m === "pickup" ? "Store Pickup" : "Home Delivery"}</span>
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
        <section className="bg-white rounded-2xl border border-gray-200 p-4 sm:p-5 hover:shadow-xl transition-shadow max-w-full">
          <h2 className="font-black">3 · Payment (demo)</h2>
          <p className="text-sm text-gray-600 mt-1">This proposal site uses a <b>demo payment step</b> — no real card is charged. A live launch connects Paystack/Flutterwave with server-side verification.</p>
          {err && <p className="text-red-600 text-sm font-bold mt-3">{err}</p>}
          <button disabled={paying} className="mt-4 w-full bg-rovi-800 hover:bg-rovi-600 active:scale-95 transition disabled:opacity-60 text-white font-black py-3.5 rounded-lg">
            {paying ? "Processing demo payment..." : `Pay ${fmt(t.total)} (Demo)`}
          </button>
        </section>
      </div>
      <aside className="bg-white rounded-2xl border border-gray-200 p-4 sm:p-5 h-fit w-full min-w-0 max-w-full hover:shadow-xl transition-shadow">
        <h2 className="font-black text-lg text-rovi-950">Order Summary</h2>
        <p className="text-xs text-gray-500 mt-1">You can edit your cart here — quantities and totals update instantly.</p>
        <ul className="text-sm space-y-3 mt-3">
          {t.lines.map(l => (
            <li key={l.slug} className="flex gap-3 border border-gray-100 rounded-xl p-2">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={l.product.image} alt={l.product.name} width={56} height={56} loading="eager" className="w-14 h-14 object-contain bg-white rounded-lg shrink-0" />
              <div className="flex-1 min-w-0">
                <div className="flex justify-between gap-2">
                  <span className="font-semibold leading-snug break-words min-w-0">{l.product.name}{l.product.rx ? " (Rx)" : ""}</span>
                  <b className="shrink-0">{fmt(l.product.price * l.qty)}</b>
                </div>
                <div className="text-xs text-gray-500">{fmt(l.product.price)} each</div>
                <div className="flex items-center gap-2 mt-1.5">
                  <button type="button" aria-label={`Decrease quantity of ${l.product.name}`} onClick={() => setQty(l.slug, l.qty - 1)}
                    className="w-7 h-7 grid place-items-center rounded-lg border border-gray-300 hover:border-rovi-600 hover:text-rovi-800 transition active:scale-95"><Minus className="w-4 h-4" /></button>
                  <span className="font-black w-6 text-center" aria-label="Quantity">{l.qty}</span>
                  <button type="button" aria-label={`Increase quantity of ${l.product.name}`} onClick={() => setQty(l.slug, l.qty + 1)}
                    className="w-7 h-7 grid place-items-center rounded-lg border border-gray-300 hover:border-rovi-600 hover:text-rovi-800 transition active:scale-95"><Plus className="w-4 h-4" /></button>
                  <button type="button" aria-label={`Remove ${l.product.name} from cart`} onClick={() => removeFromCart(l.slug)}
                    className="ml-auto shrink-0 inline-flex items-center gap-1 text-xs font-bold text-red-600 hover:text-red-800 transition"><Trash2 className="w-4 h-4" />Remove</button>
                </div>
              </div>
            </li>
          ))}
        </ul>
        <Link href="/shop" className="inline-flex items-center gap-1.5 mt-3 text-sm font-bold text-rovi-800 hover:text-rovi-600"><ShoppingCart className="w-4 h-4" />Add more items</Link>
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
