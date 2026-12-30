"use client";
import React, { use, useEffect, useState } from "react";
import Link from "next/link";
import QRCode from "qrcode";
import { useStore, fmt } from "@/lib/store";
import { BadgeCheck, Ticket } from "lucide-react";

export default function OrderPage({ params }: { params: Promise<{ code: string }> }) {
  const { code } = use(params);
  const { orders } = useStore();
  const [qr, setQr] = useState("");
  const order = orders.find(o => o.code === decodeURIComponent(code));
  useEffect(() => {
    if (order) QRCode.toDataURL(order.code, { width: 260, margin: 2 }).then(setQr).catch(() => {});
  }, [order?.code]); // eslint-disable-line react-hooks/exhaustive-deps
  if (!order) return <div className="max-w-2xl mx-auto p-10 text-center"><h1 className="font-black text-2xl">Order not found on this device</h1>
    <p className="text-sm text-gray-600 mt-2">Demo orders are stored in this browser. Use Track Order with your order number and phone.</p>
    <Link href="/track" className="text-rovi-800 font-bold underline">Track order</Link></div>;
  return (
    <div className="max-w-2xl mx-auto px-3 py-6">
      <div className="bg-white rounded-2xl border border-gray-200 p-6 text-center hover:shadow-xl transition-shadow">
        <BadgeCheck className="w-14 h-14 text-rovi-700 mx-auto" />
        <h1 className="font-black text-2xl text-rovi-950 mt-2">Order placed{order.paymentMethod ? ` · ${order.paymentMethod}` : " (demo payment)"}</h1>
        <p className="text-sm text-gray-600">Status: <b className="text-green-700">{order.status}</b></p>
        {order.method === "pickup" && (
          <div className="mt-5 inline-block border-2 border-dashed border-rovi-700 rounded-2xl p-5 bg-rovi-50">
            <div className="font-black text-rovi-950 flex items-center justify-center gap-2"><Ticket className="w-5 h-5" />Pickup Ticket</div>
            {qr && /* eslint-disable-next-line @next/next/no-img-element */ <img src={qr} alt={`QR code for order ${order.code}`} className="mx-auto my-3 w-52 h-52" />}
            <div className="font-mono font-black text-xl tracking-wider">{order.code}</div>
            <p className="text-xs text-gray-600 mt-1">Show this QR / code at {order.branch}<br />{order.window} · Keep it private — it collects your order once.</p>
          </div>
        )}
        <dl className="text-sm text-left space-y-2 mt-6 border-t pt-4">
          {order.items.map(i => <div key={i.slug} className="flex justify-between"><dt>{i.name} × {i.qty}{i.rx ? " (Rx)" : ""}</dt><dd className="font-bold">{fmt(i.price * i.qty)}</dd></div>)}
          <div className="flex justify-between"><dt>Subtotal</dt><dd className="font-bold">{fmt(order.subtotal)}</dd></div>
          {order.discount > 0 && <div className="flex justify-between text-green-700"><dt>Promo discount</dt><dd className="font-bold">−{fmt(order.discount)}</dd></div>}
          <div className="flex justify-between"><dt>Pickup fee (every order)</dt><dd className="font-bold">{fmt(order.pickupFee)}</dd></div>
          {order.deliveryFee > 0 && <div className="flex justify-between"><dt>Delivery fee</dt><dd className="font-bold">{fmt(order.deliveryFee)}</dd></div>}
          {order.paymentMethod && <div className="flex justify-between"><dt>Payment</dt><dd className="font-bold text-right">{order.paymentMethod}{order.cardLast4 ? ` ···· ${order.cardLast4}` : ""}{order.paymentStatus ? ` — ${order.paymentStatus}` : ""}</dd></div>}
          <div className="flex justify-between border-t pt-2 text-base"><dt className="font-black">{order.paymentStatus?.startsWith("Payment Confirmed") ? "Total paid (simulated)" : "Total (demo)"}</dt><dd className="font-black text-rovi-900">{fmt(order.total)}</dd></div>
          <div className="flex justify-between"><dt>{order.method === "pickup" ? "Pickup branch" : "Delivery to"}</dt><dd className="font-bold text-right">{order.method === "pickup" ? order.branch : order.address}</dd></div>
        </dl>
        <div className="flex gap-3 justify-center mt-6">
          <Link href="/track" className="bg-rovi-800 hover:bg-rovi-600 transition text-white font-bold px-5 py-2.5 rounded-lg">Track order</Link>
          <Link href="/shop" className="border-2 border-rovi-800 text-rovi-900 font-bold px-5 py-2.5 rounded-lg hover:bg-rovi-50 transition">Keep shopping</Link>
        </div>
      </div>
    </div>
  );
}
