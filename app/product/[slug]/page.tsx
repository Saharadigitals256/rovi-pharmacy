"use client";
import React, { use, useEffect, useState } from "react";
import Link from "next/link";
import { useStore, fmt } from "@/lib/store";
import { Slider, BRANCHES, AddToCartButton } from "@/components/ui";
import { Heart, MessageCircle, Minus, Plus } from "lucide-react";

export default function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params);
  const { products, wishlist, toggleWishlist } = useStore();
  const [qty, setQty] = useState(1);
  const [fda, setFda] = useState<{ found: boolean; brand?: string; generic?: string; manufacturer?: string; purpose?: string; warnings?: string } | null>(null);
  useEffect(() => { let live = true; fetch(`/api/drug/${slug}`).then(r => r.json()).then(d => { if (live) setFda(d); }).catch(() => {}); return () => { live = false; }; }, [slug]);
  const p = products.find(x => x.slug === slug);
  if (!p) return <div className="max-w-3xl mx-auto p-10 text-center"><p className="font-black text-xl">Product not found.</p><Link href="/shop" className="text-rovi-800 font-bold underline">Back to shop</Link></div>;
  const off = p.compareAt ? Math.round((1 - p.price / p.compareAt) * 100) : 0;
  const related = products.filter(x => x.category === p.category && x.slug !== p.slug);
  const also = [...products].sort((a, b) => b.popularity - a.popularity).filter(x => x.slug !== p.slug).slice(0, 12);
  return (
    <div className="max-w-7xl mx-auto px-3 sm:px-4 py-5">
      <div className="text-xs text-gray-500 mb-3 break-words"><Link href="/" className="hover:text-rovi-800">Home</Link> › <Link href={`/shop?category=${encodeURIComponent(p.category)}`} className="hover:text-rovi-800">{p.category}</Link> › {p.name}</div>
      <div className="bg-white rounded-2xl border border-gray-200 p-4 sm:p-5 grid grid-cols-1 md:grid-cols-2 gap-6 max-w-full hover:shadow-xl transition-shadow">
        <div className="relative group bg-rovi-50 rounded-2xl grid place-items-center overflow-hidden">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={p.image} alt={p.name} className="max-h-[320px] sm:max-h-[420px] w-full aspect-square object-contain bg-white p-4 sm:p-6 transition duration-300 group-hover:scale-110" />
          {off > 0 && <span className="absolute top-3 left-3 bg-red-600 text-white font-black px-2.5 py-1 rounded">-{off}%</span>}
          {p.rx && <span className="absolute top-3 right-3 bg-rovi-900 text-white font-black px-2.5 py-1 rounded">Rx — Prescription</span>}
        </div>
        <div>
          <div className="text-xs font-black text-rovi-700 uppercase tracking-wide">{p.brand} · {p.category}</div>
          <h1 className="text-2xl sm:text-3xl font-black text-rovi-950 mt-1">{p.name}</h1>
          <p className="text-sm text-gray-600 mt-1">{p.genericName} · {p.composition} · Pack: {p.packSize}</p>
          <div className="mt-4"><span className="text-3xl font-black text-rovi-900">{fmt(p.price)}</span>
            {p.compareAt && <span className="text-gray-400 line-through ml-3">{fmt(p.compareAt)}</span>}
            <span className="block text-xs text-gray-500">Demo proposal price — confirmed in store before launch.</span></div>
          <div className="grid grid-cols-2 gap-3 mt-4">
            {BRANCHES.map((b, i) => {
              const stock = i === 0 ? p.stockHighLevel : p.stockPlaza;
              return <div key={b.id} className="border rounded-xl p-3 transition hover:shadow-lg hover:-translate-y-0.5">
                <div className="font-bold text-sm">{b.name}</div>
                <div className={`text-sm ${stock > 0 ? "text-green-700 font-semibold" : "text-red-600 font-bold"}`}>{stock > 0 ? `${stock} in stock (demo)` : "Out of stock"}</div>
              </div>;
            })}
          </div>
          <div className="flex flex-wrap items-center gap-3 mt-5">
            <div className="flex items-center border rounded-lg overflow-hidden">
              <button aria-label="Decrease quantity" onClick={() => setQty(Math.max(1, qty - 1))} className="px-3 py-2.5 hover:bg-rovi-50"><Minus className="w-4 h-4" /></button>
              <span className="px-3 font-bold">{qty}</span>
              <button aria-label="Increase quantity" onClick={() => setQty(qty + 1)} className="px-3 py-2.5 hover:bg-rovi-50"><Plus className="w-4 h-4" /></button>
            </div>
            <AddToCartButton slug={p.slug} qty={qty} stock={p.stockHighLevel + p.stockPlaza} large />
            <button aria-label="wishlist" onClick={() => toggleWishlist(p.slug)} className={`px-4 py-3 rounded-lg border transition hover:scale-110 ${wishlist.includes(p.slug) ? "text-red-600 border-red-300 bg-red-50" : "text-gray-500"}`}><Heart className="w-5 h-5" fill={wishlist.includes(p.slug) ? "currentColor" : "none"} /></button>
          </div>
          <button onClick={() => window.dispatchEvent(new Event("rovi-consult"))} className="mt-3 w-full border-2 border-rovi-800 text-rovi-900 font-bold py-2.5 rounded-lg hover:bg-rovi-50 transition"><span className="inline-flex items-center gap-2"><MessageCircle className="w-4 h-4" />Not sure? Talk to a Pharmacist about this product</span></button>
          <p className="text-sm text-gray-700 mt-5 leading-relaxed">{p.description}</p>
          {fda?.found && (
            <div className="bg-rovi-50 border border-rovi-100 rounded-xl p-4 mt-4 text-sm">
              <div className="font-black text-rovi-950">Drug label information <span className="font-semibold text-gray-500">(live from the openFDA API)</span></div>
              {fda.generic && <p className="mt-1"><b>Generic:</b> {fda.generic}</p>}
              {fda.manufacturer && <p className="mt-1"><b>Manufacturer:</b> {fda.manufacturer}</p>}
              {fda.purpose && <p className="mt-1"><b>Uses:</b> {fda.purpose}</p>}
              {fda.warnings && <p className="mt-1 text-gray-700"><b>Warnings:</b> {fda.warnings}</p>}
              <p className="text-xs text-gray-500 mt-2">Source: U.S. FDA openFDA drug label API. Always read the pack label and follow your pharmacist&apos;s or doctor&apos;s advice.</p>
            </div>
          )}
        </div>
      </div>
      {related.length > 0 && <Slider title={`More in ${p.category}`} products={related} mint />}
      <Slider title="Customers Also Viewed" products={also} />
    </div>
  );
}
