"use client";
import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { CATEGORIES } from "@/lib/products";
import { useStore, fmt } from "@/lib/store";
import { ProductCard, Slider, MapBlock } from "@/components/ui";
import { BadgeCheck, ChevronLeft, ChevronRight, Lock, MapPin, MessageCircle, Stethoscope, Store, Zap } from "lucide-react";

const SLIDES = [
  { title: "Your Health. Your Pharmacy. Just a Click Away.", sub: "Genuine medicines & health products in Makurdi — order online, pick up in store or get home delivery.", cta: "Shop now", href: "/shop", bg: "from-rovi-900 to-rovi-600", img: "/hero/slide-1.jpg", alt: "Rovi Pharmacy building, Makurdi", pos: "center" },
  { title: "Not sure what to take? Ask a pharmacist first.", sub: "Talk to a Rovi pharmaceutical consultant for general medicine guidance, or request a callback.", cta: "Talk to a Pharmacist", href: "#consult", bg: "from-rovi-800 to-teal-600", img: "/hero/slide-2.jpg", alt: "Rovi pharmacist at the consultation counter", pos: "center 30%" },
  { title: "Flash Sales + QR Pickup", sub: "Daily deals, then collect fast with your QR pickup ticket at 13 or 29 Iorkyaa Ako Street.", cta: "See today's deals", href: "/shop?sort=deals", bg: "from-red-700 to-rovi-800", img: "/hero/slide-3.jpg", alt: "Pharmacist handing medicine to a customer at pickup", pos: "center 35%" },
];

function Hero() {
  const [i, setI] = useState(0); const [paused, setPaused] = useState(false);
  const touchX = useRef<number | null>(null);
  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => setI(v => (v + 1) % SLIDES.length), 5000);
    return () => clearInterval(t);
  }, [paused]);
  const s = SLIDES[i];
  return (
    <div className={`relative flex-1 min-w-0 w-full rounded-2xl overflow-hidden bg-gradient-to-br ${s.bg} text-white min-h-[250px] sm:min-h-[300px] flex items-center transition-shadow hover:shadow-2xl`}
      onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}
      onTouchStart={e => { touchX.current = e.touches[0].clientX; setPaused(true); }}
      onTouchEnd={e => { if (touchX.current !== null) { const d = e.changedTouches[0].clientX - touchX.current; if (Math.abs(d) > 40) setI(v => (v + (d < 0 ? 1 : SLIDES.length - 1)) % SLIDES.length); } touchX.current = null; }}>
      {SLIDES.map((sl, d) => (
        // eslint-disable-next-line @next/next/no-img-element
        <img key={sl.img} src={sl.img} alt={sl.alt} width={1600} height={900} loading={d === 0 ? "eager" : "lazy"}
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ${d === i ? "opacity-100" : "opacity-0"}`}
          style={{ objectPosition: sl.pos }} aria-hidden={d !== i} />
      ))}
      <div className="absolute inset-0 bg-gradient-to-r from-rovi-950/85 via-rovi-900/65 to-rovi-900/25" aria-hidden="true" />
      <div className="absolute inset-0 bg-black/15" aria-hidden="true" />
      <div className="relative z-10 p-5 pr-12 sm:p-10 max-w-xl min-w-0">
        <h1 className="text-2xl sm:text-4xl font-black leading-tight break-words [text-shadow:0_2px_12px_rgba(0,0,0,0.55)]">{s.title}</h1>
        <p className="mt-3 text-mint [text-shadow:0_1px_8px_rgba(0,0,0,0.6)]">{s.sub}</p>
        {s.href === "#consult"
          ? <button onClick={() => window.dispatchEvent(new Event("rovi-consult"))} className="mt-5 bg-white text-rovi-900 font-black px-6 py-3 rounded-lg hover:scale-105 active:scale-95 transition">{s.cta}</button>
          : <Link href={s.href} className="inline-block mt-5 bg-white text-rovi-900 font-black px-6 py-3 rounded-lg hover:scale-105 active:scale-95 transition">{s.cta}</Link>}
      </div>
      <button aria-label="Previous slide" onClick={() => setI(v => (v + SLIDES.length - 1) % SLIDES.length)} className="absolute z-10 left-2 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white/90 text-rovi-900 grid place-items-center hover:scale-110 transition"><ChevronLeft className="w-5 h-5" /></button>
      <button aria-label="Next slide" onClick={() => setI(v => (v + 1) % SLIDES.length)} className="absolute z-10 right-2 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white/90 text-rovi-900 grid place-items-center hover:scale-110 transition"><ChevronRight className="w-5 h-5" /></button>
      <div className="absolute z-10 bottom-3 left-1/2 -translate-x-1/2 flex gap-2">
        {SLIDES.map((_, d) => <button key={d} aria-label={`Slide ${d + 1}`} onClick={() => setI(d)} className={`h-2.5 rounded-full transition-all ${d === i ? "w-7 bg-white" : "w-2.5 bg-white/50"}`} />)}
      </div>
    </div>
  );
}

function FlashSales() {
  const { products } = useStore();
  const deals = useMemo(() => products.filter(p => p.compareAt).sort((a, b) => (1 - b.price / b.compareAt!) - (1 - a.price / a.compareAt!)).slice(0, 12), [products]);
  const [left, setLeft] = useState("");
  useEffect(() => {
    const tick = () => {
      const now = new Date(); const end = new Date(now); end.setHours(23, 59, 59, 999);
      const ms = Math.max(0, end.getTime() - now.getTime());
      const h = Math.floor(ms / 3.6e6), m = Math.floor(ms % 3.6e6 / 6e4), s = Math.floor(ms % 6e4 / 1e3);
      setLeft(`${String(h).padStart(2, "0")}h : ${String(m).padStart(2, "0")}m : ${String(s).padStart(2, "0")}s`);
    };
    tick(); const t = setInterval(tick, 1000); return () => clearInterval(t);
  }, []);
  const ref = useRef<HTMLDivElement>(null);
  return (
    <section className="rounded-2xl overflow-hidden my-6 bg-white border border-gray-200 hover:shadow-xl transition-shadow">
      <div className="bg-red-600 text-white flex flex-wrap items-center gap-x-4 gap-y-1 px-4 py-3">
        <h2 className="font-black text-lg flex items-center gap-1.5"><Zap className="w-5 h-5" />Flash Sales</h2>
        <span className="text-sm font-bold">Ends in {left}</span>
        <Link href="/shop?sort=deals" className="ml-auto text-sm font-bold underline hover:text-yellow-200">See all deals</Link>
        <div className="flex gap-2">
          <button aria-label="Slide Flash Sales left" onClick={() => ref.current?.scrollBy({ left: -640, behavior: "smooth" })} className="w-8 h-8 rounded-full bg-white text-red-700 grid place-items-center hover:scale-110 transition"><ChevronLeft className="w-4 h-4" /></button>
          <button aria-label="Slide Flash Sales right" onClick={() => ref.current?.scrollBy({ left: 640, behavior: "smooth" })} className="w-8 h-8 rounded-full bg-white text-red-700 grid place-items-center hover:scale-110 transition"><ChevronRight className="w-4 h-4" /></button>
        </div>
      </div>
      <div ref={ref} className="flex gap-3 overflow-x-auto scroll-smooth p-3 sm:p-4 snap-x max-w-full">
        {deals.map(p => {
          const stock = p.stockHighLevel + p.stockPlaza;
          const pct = Math.min(95, Math.max(8, 100 - stock));
          return (
            <div key={p.slug} className="w-[68vw] max-w-52 sm:w-52 shrink-0 snap-start">
              <ProductCard p={p} />
              <div className="mt-2">
                <div className="h-2 rounded-full bg-orange-100 overflow-hidden"><div className="h-full bg-orange-500 rounded-full" style={{ width: pct + "%" }} /></div>
                <div className="text-[11px] font-bold text-orange-700 mt-1">{stock} items left</div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default function Home() {
  const { products } = useStore();
  const byPop = useMemo(() => [...products].sort((a, b) => b.popularity - a.popularity), [products]);
  const wellness = products.filter(p => ["Vitamins & Supplements", "Beauty & Wellness"].includes(p.category));
  const newArrivals = useMemo(() => [...products].reverse().slice(0, 12), [products]);
  const alsoViewed = byPop.slice(12, 24);
  const catImage = (c: string) => products.find(p => p.category === c)?.image || "";
  return (
    <div className="max-w-7xl w-full mx-auto px-3 sm:px-4 overflow-x-clip">
      <div className="flex gap-4 mt-4 max-w-full">
        <aside className="hidden lg:block w-60 shrink-0 bg-white rounded-2xl border border-gray-200 p-3 h-fit hover:shadow-xl transition-shadow">
          <h2 className="font-black text-rovi-950 px-2 pb-2">Categories</h2>
          {CATEGORIES.map(c => (
            <Link key={c} href={`/shop?category=${encodeURIComponent(c)}`} className="flex justify-between px-2 py-2 rounded-lg text-sm font-semibold text-gray-700 hover:bg-rovi-50 hover:text-rovi-800 hover:translate-x-1 transition">
              <span>{c}</span><ChevronRight className="w-4 h-4 text-gray-400" />
            </Link>
          ))}
        </aside>
        <Hero />
        <div className="hidden xl:flex flex-col gap-4 w-64 shrink-0">
          <button onClick={() => window.dispatchEvent(new Event("rovi-consult"))} className="flex-1 text-left bg-mint rounded-2xl p-5 transition hover:shadow-xl hover:-translate-y-1">
            <Stethoscope className="w-8 h-8 text-rovi-800" /><div className="font-black text-rovi-950 mt-1">Talk to a Pharmacist</div>
            <p className="text-sm text-gray-700">Need help choosing? Chat now or request a callback.</p>
          </button>
          <Link href="/locations" className="flex-1 bg-white border border-gray-200 rounded-2xl p-5 transition hover:shadow-xl hover:-translate-y-1">
            <MapPin className="w-8 h-8 text-rovi-800" /><div className="font-black text-rovi-950 mt-1">2 Makurdi Branches</div>
            <p className="text-sm text-gray-700">13 & 29 Iorkyaa Ako Street, High Level. Open 7 AM–11 PM daily.</p>
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-2 sm:gap-3 mt-4">
        {[{ Icon: BadgeCheck, t: "Genuine Products", s: "Sourced from registered suppliers" }, { Icon: Lock, t: "Secure Payments", s: "Demo checkout on this proposal" }, { Icon: Store, t: "Store Pickup", s: "QR ticket, fast collection" }, { Icon: MessageCircle, t: "Professional Support", s: "Pharmacist guidance daily" }].map(({ Icon, t, s }) => (
          <div key={t} className="bg-white rounded-2xl border border-gray-200 p-4 transition hover:shadow-xl hover:-translate-y-1">
            <Icon className="w-7 h-7 text-rovi-800" strokeWidth={1.75} /><div className="font-black text-rovi-950 text-sm mt-1">{t}</div><p className="text-xs text-gray-600">{s}</p>
          </div>
        ))}
      </div>

      <FlashSales />

      <section className="bg-white rounded-2xl border border-gray-200 p-3 sm:p-5 my-6 max-w-full overflow-hidden hover:shadow-xl transition-shadow">
        <h2 className="text-xl font-black text-rovi-950 text-center">Shop by Category</h2>
        <div className="flex flex-wrap justify-center gap-4 mt-4">
          {CATEGORIES.map(c => (
            <Link key={c} href={`/shop?category=${encodeURIComponent(c)}`} className="group w-[29%] max-w-32 sm:w-32 text-center">
              <span className="block bg-rovi-50 rounded-2xl border border-gray-200 overflow-hidden transition group-hover:shadow-xl group-hover:-translate-y-1">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={catImage(c)} alt={c} className="w-full h-20 sm:h-24 aspect-square object-contain bg-white p-2 transition duration-300 group-hover:scale-110" loading="eager" decoding="async" width={560} height={560} />
              </span>
              <span className="block text-xs font-bold text-gray-700 mt-2 group-hover:text-rovi-800">{c}</span>
            </Link>
          ))}
        </div>
      </section>

      <Slider title="Top Selling Items" products={byPop.slice(0, 12)} dark />
      <Slider title="Wellness Picks" products={wellness} mint />
      <Slider title="New Arrivals" products={newArrivals} dark />
      <Slider title="Customers Also Viewed" products={alsoViewed} mint />

      <section className="bg-rovi-900 text-white rounded-2xl p-6 sm:p-8 my-6 flex flex-wrap items-center gap-4 hover:shadow-2xl transition-shadow">
        <div className="flex-1 min-w-0">
          <h2 className="text-2xl font-black">Need help with a medicine?</h2>
          <p className="text-mint mt-1">Our pharmaceutical consultant can explain general medicine questions and arrange a callback.</p>
        </div>
        <button onClick={() => window.dispatchEvent(new Event("rovi-consult"))} className="w-full sm:w-auto bg-white text-rovi-900 font-black px-6 py-3 rounded-lg hover:scale-105 active:scale-95 transition">Talk to a Pharmacist</button>
      </section>

      <section className="my-6">
        <h2 className="text-xl font-black text-rovi-950 mb-3">Visit Us in Makurdi</h2>
        <MapBlock />
      </section>
      <p className="text-xs text-gray-500 pb-4">Demo proposal catalogue: {products.length} products. Prices from {fmt(Math.min(...products.map(p => p.price)))} are demo values to be confirmed with Rovi Pharmacy before launch.</p>
    </div>
  );
}
