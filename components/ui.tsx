"use client";
import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { BadgeCheck, Check, ChevronLeft, ChevronRight, Heart, Lock, MapPin, MessageCircle, Navigation, Plus, Search, ShoppingCart, Store, Truck, User, X, Zap } from "lucide-react";
import { Product, CATEGORIES } from "@/lib/products";
import { useStore, fmt, Consultation } from "@/lib/store";

export const BRANCHES = [
  { id: "high-level", name: "High Level Branch", address: "13 Iorkyaa Ako Street, High Level, Makurdi, Benue State" },
  { id: "plaza", name: "Rovi Plaza Branch", address: "29 Iorkyaa Ako Street (Rovi Plaza), High Level, Makurdi, Benue State" },
];
export const PHONE = "+234 803 795 2714";

export function Header() {
  const { cartCount } = useStore();
  const router = useRouter();
  const [q, setQ] = useState("");
  return (
    <header className="sticky top-0 z-40 shadow">
      <div className="bg-rovi-950 text-white text-center text-xs sm:text-sm py-1.5 px-2">
        Proposal launch: use code <b>ROVI10</b> for 10% off · Open daily 7:00 AM–11:00 PM · {PHONE}
      </div>
      <div className="bg-white">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center gap-x-3 gap-y-2 px-3 py-3">
          <Link href="/" className="flex items-center gap-2 shrink-0 hover:opacity-90 transition">
            <span className="w-10 h-10 rounded-xl bg-rovi-800 text-white grid place-items-center"><Plus className="w-6 h-6" strokeWidth={2.5} /></span>
            <span className="leading-tight"><span className="block font-black text-rovi-900 text-lg">ROVI</span><span className="block text-[11px] tracking-widest text-rovi-700 font-bold">PHARMACY</span></span>
          </Link>
          <form className="order-3 w-full flex sm:order-none sm:w-auto sm:flex-1 min-w-0" onSubmit={e => { e.preventDefault(); router.push(`/shop?q=${encodeURIComponent(q)}`); }}>
            <input value={q} onChange={e => setQ(e.target.value)} placeholder="Search medicines and more..."
              className="flex-1 border-2 border-rovi-800 rounded-l-lg px-3 py-2.5 text-sm outline-none min-w-0" />
            <button className="bg-rovi-800 hover:bg-rovi-700 transition text-white font-bold px-3 sm:px-6 rounded-r-lg text-sm inline-flex items-center gap-1.5 shrink-0"><Search className="w-4 h-4" />SEARCH</button>
          </form>
          <nav className="hidden md:flex items-center gap-5 text-sm font-semibold text-gray-700">
            <Link href="/account" className="hover:text-rovi-800 inline-flex items-center gap-1.5"><User className="w-4 h-4" />Account</Link>
            <button onClick={() => window.dispatchEvent(new Event("rovi-consult"))} className="hover:text-rovi-800 inline-flex items-center gap-1.5"><MessageCircle className="w-4 h-4" />Help</button>
            <Link href="/wishlist" className="hover:text-rovi-800 inline-flex items-center gap-1.5"><Heart className="w-4 h-4" />Wishlist</Link>
            <Link href="/cart" className="relative hover:text-rovi-800 inline-flex items-center gap-1.5"><ShoppingCart className="w-4 h-4" />Cart
              {cartCount > 0 && <span className="absolute -top-2 -right-4 bg-red-600 text-white text-[11px] font-bold rounded-full px-1.5 py-0.5">{cartCount}</span>}
            </Link>
          </nav>
          <Link href="/cart" aria-label="Cart" className="md:hidden relative text-rovi-900 ml-auto"><ShoppingCart className="w-6 h-6" />{cartCount > 0 && <span className="absolute -top-2 -right-3 bg-red-600 text-white text-[11px] font-bold rounded-full px-1.5">{cartCount}</span>}</Link>
        </div>
        <nav className="bg-rovi-900 text-white text-[13px] font-semibold overflow-x-auto whitespace-nowrap">
          <div className="max-w-7xl mx-auto px-3 flex gap-5 py-2">
            <Link href="/" className="hover:text-mint">Home</Link>
            <Link href="/shop" className="hover:text-mint">Medicines</Link>
            {CATEGORIES.slice(2, 6).map(c => <Link key={c} href={`/shop?category=${encodeURIComponent(c)}`} className="hover:text-mint">{c}</Link>)}
            <Link href="/shop?sort=deals" className="text-yellow-300 hover:text-yellow-100 inline-flex items-center gap-1"><Zap className="w-3.5 h-3.5" />Offers</Link>
            <Link href="/track" className="hover:text-mint">Track Order</Link>
            <Link href="/locations" className="hover:text-mint">Store Locations</Link>
          </div>
        </nav>
      </div>
    </header>
  );
}

export function Footer() {
  const [email, setEmail] = useState(""); const [done, setDone] = useState(false);
  return (
    <footer className="bg-rovi-950 text-gray-200 mt-12">
      <div className="max-w-7xl mx-auto px-4 py-10 grid grid-cols-1 sm:grid-cols-2 gap-8 md:grid-cols-4">
        <div>
          <div className="font-black text-white text-xl">ROVI PHARMACY</div>
          <p className="text-sm mt-2">Rovi Pharmaceuticals Ltd<br />High Level, Makurdi, Benue State, Nigeria<br />{PHONE}<br />Open daily 7:00 AM–11:00 PM</p>
        </div>
        <div><h4 className="font-bold text-white mb-2">Shop</h4><ul className="text-sm space-y-1">{CATEGORIES.slice(0, 6).map(c => <li key={c}><Link className="hover:text-mint" href={`/shop?category=${encodeURIComponent(c)}`}>{c}</Link></li>)}</ul></div>
        <div><h4 className="font-bold text-white mb-2">Help</h4><ul className="text-sm space-y-1">
          <li><Link className="hover:text-mint" href="/info/faq">FAQ</Link></li>
          <li><Link className="hover:text-mint" href="/info/returns">Returns & Refunds</Link></li>
          <li><Link className="hover:text-mint" href="/track">Track your order</Link></li>
          <li><Link className="hover:text-mint" href="/locations">Store locations</Link></li>
          <li><Link className="hover:text-mint" href="/staff">Staff pickup verification</Link></li>
          <li><Link className="hover:text-mint" href="/admin">Admin</Link></li></ul></div>
        <div><h4 className="font-bold text-white mb-2">Health tips newsletter</h4>
          {done ? <p className="text-sm text-mint">Thank you — you are on the list (demo).</p> : (
            <form className="flex" onSubmit={e => { e.preventDefault(); if (email.includes("@")) setDone(true); }}>
              <input type="email" required value={email} onChange={e => setEmail(e.target.value)} placeholder="Email address" className="flex-1 min-w-0 rounded-l-lg px-3 py-2 text-gray-900 text-sm" />
              <button className="bg-rovi-600 hover:bg-rovi-700 transition text-white font-bold px-3 rounded-r-lg text-sm">Join</button>
            </form>)}
          <p className="text-xs mt-3 text-gray-400">Genuine Products · Secure Payments · Store Pickup · Professional Support</p>
        </div>
      </div>
      <div className="border-t border-white/10 text-xs text-gray-400">
        <div className="max-w-7xl mx-auto px-4 py-4 flex flex-wrap gap-x-5 gap-y-1">
          <span>© {new Date().getFullYear()} Rovi Pharmaceuticals Ltd — proposal site. Prices, stock and payment are demo values.</span>
          <Link href="/info/about" className="hover:text-mint">About</Link>
          <Link href="/info/contact" className="hover:text-mint">Contact</Link>
          <Link href="/info/privacy" className="hover:text-mint">Privacy</Link>
          <Link href="/info/terms" className="hover:text-mint">Terms</Link>
        </div>
      </div>
    </footer>
  );
}

export function AddToCartButton({ slug, qty = 1, stock = 1, large }: { slug: string; qty?: number; stock?: number; large?: boolean }) {
  const { cart, addToCart } = useStore();
  const inCart = cart.find(i => i.slug === slug)?.qty || 0;
  return (
    <button disabled={stock === 0} onClick={() => addToCart(slug, qty)}
      className={`flex-1 min-w-0 px-1 inline-flex items-center justify-center gap-1 active:scale-95 transition disabled:bg-gray-300 text-white font-bold rounded-lg leading-tight text-center ${large ? "py-3 text-base" : "py-2 text-xs sm:text-sm"} ${inCart > 0 ? "bg-green-700 hover:bg-green-600" : "bg-rovi-800 hover:bg-rovi-600"}`}>
      {inCart > 0
        ? <><Check className="w-4 h-4" />In Cart ({inCart}) · Add Again</>
        : <><ShoppingCart className="w-4 h-4" />Add to Cart</>}
    </button>
  );
}

export function StickyCheckoutBar() {
  const { cart, cartCount, products } = useStore();
  const pathname = usePathname();
  if (!cartCount || pathname === "/checkout") return null;
  const subtotal = cart.reduce((a, i) => a + (products.find(p => p.slug === i.slug)?.price || 0) * i.qty, 0);
  return (
    <>
      <div className="h-20" aria-hidden="true" />
      <div className="fixed bottom-0 inset-x-0 z-40 bg-white/95 backdrop-blur border-t border-gray-200 shadow-[0_-6px_24px_rgba(0,0,0,0.12)]">
        <div className="max-w-7xl mx-auto px-3 sm:px-4 py-3 flex items-center gap-3">
          <div className="flex items-center gap-2 min-w-0">
            <span className="relative text-rovi-900"><ShoppingCart className="w-6 h-6" />
              <span className="absolute -top-2 -right-3 bg-red-600 text-white text-[11px] font-bold rounded-full px-1.5 py-0.5">{cartCount}</span></span>
            <span className="text-sm sm:text-base font-bold text-gray-800 truncate">{cartCount} item{cartCount === 1 ? "" : "s"} · {fmt(subtotal)}</span>
          </div>
          <Link href="/checkout" className="ml-auto shrink-0 bg-rovi-800 hover:bg-rovi-600 active:scale-95 transition text-white font-black px-5 sm:px-12 py-3 rounded-lg inline-flex items-center gap-2">
            Checkout<ChevronRight className="w-5 h-5" />
          </Link>
        </div>
      </div>
    </>
  );
}

export function ProductCard({ p }: { p: Product }) {
  const { wishlist, toggleWishlist } = useStore();
  const off = p.compareAt ? Math.round((1 - p.price / p.compareAt) * 100) : 0;
  const stock = p.stockHighLevel + p.stockPlaza;
  const wished = wishlist.includes(p.slug);
  return (
    <div className="group bg-white rounded-xl border border-gray-200 overflow-hidden flex flex-col transition duration-300 hover:shadow-2xl hover:-translate-y-1.5 hover:border-rovi-600">
      <Link href={`/product/${p.slug}`} className="relative block bg-white">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={p.image} alt={p.name} className="w-full h-36 sm:h-44 aspect-square object-contain bg-white p-2 sm:p-3 transition duration-300 group-hover:scale-110" loading="eager" decoding="async" width={560} height={560} />
        {off > 0 && <span className="absolute top-2 left-2 bg-red-600 text-white text-xs font-black px-2 py-0.5 rounded">-{off}%</span>}
        {p.rx && <span className="absolute top-2 right-2 bg-rovi-900 text-white text-[11px] font-black px-2 py-0.5 rounded">Rx</span>}
      </Link>
      <div className="p-2.5 sm:p-3 flex flex-col flex-1 min-w-0">
        <div className="text-[11px] font-bold text-rovi-700 uppercase tracking-wide">{p.brand}</div>
        <Link href={`/product/${p.slug}`} className="text-sm font-semibold text-gray-800 line-clamp-2 break-words hover:text-rovi-800 min-h-[40px]">{p.name}</Link>
        <div className="mt-1"><span className="font-black text-rovi-900">{fmt(p.price)}</span>
          {p.compareAt && <span className="text-xs text-gray-400 line-through ml-2">{fmt(p.compareAt)}</span>}</div>
        <div className={`text-xs mt-0.5 ${stock > 0 ? "text-green-700" : "text-red-600 font-bold"}`}>{stock > 0 ? "In stock" : "Out of stock"}</div>
        <div className="mt-auto pt-2 flex gap-2">
          <AddToCartButton slug={p.slug} stock={stock} />
          <button aria-label="wishlist" onClick={() => toggleWishlist(p.slug)}
            className={`px-2.5 rounded-lg border transition hover:scale-110 ${wished ? "text-red-600 border-red-300 bg-red-50" : "text-gray-500 border-gray-300"}`}>
            <Heart className="w-4 h-4" fill={wished ? "currentColor" : "none"} /></button>
        </div>
      </div>
    </div>
  );
}

export function Slider({ title, products, dark, mint }: { title: string; products: Product[]; dark?: boolean; mint?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const slide = (dir: number) => ref.current?.scrollBy({ left: dir * 640, behavior: "smooth" });
  if (!products.length) return null;
  return (
    <section className={`rounded-2xl p-3 sm:p-4 my-6 max-w-full overflow-hidden transition-shadow hover:shadow-xl ${dark ? "bg-rovi-900" : mint ? "bg-mint" : "bg-white border border-gray-200"}`}>
      <div className="flex items-center justify-between mb-3">
        <h2 className={`text-lg sm:text-xl font-black ${dark ? "text-white" : "text-rovi-950"}`}>{title}</h2>
        <div className="flex gap-2">
          <button aria-label={`Slide ${title} left`} onClick={() => slide(-1)} className="w-9 h-9 rounded-full bg-white shadow text-rovi-900 grid place-items-center hover:scale-110 transition"><ChevronLeft className="w-5 h-5" /></button>
          <button aria-label={`Slide ${title} right`} onClick={() => slide(1)} className="w-9 h-9 rounded-full bg-white shadow text-rovi-900 grid place-items-center hover:scale-110 transition"><ChevronRight className="w-5 h-5" /></button>
        </div>
      </div>
      <div ref={ref} className="flex gap-3 overflow-x-auto scroll-smooth pb-2 snap-x max-w-full">
        {products.map(p => <div key={p.slug} className="w-[68vw] max-w-52 sm:w-52 shrink-0 snap-start"><ProductCard p={p} /></div>)}
      </div>
    </section>
  );
}

export function MapBlock() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-5 gap-4 max-w-full">
      <div className="md:col-span-3 rounded-2xl overflow-hidden border border-gray-200 hover:shadow-xl transition-shadow h-72 sm:h-auto sm:min-h-[320px] max-w-full">
        <iframe title="Rovi Pharmacy location map" className="w-full h-full" loading="lazy"
          src="https://www.google.com/maps?q=Rovi+Pharmacy,+13+Iorkyaa+Ako+Street,+High+Level,+Makurdi,+Benue+State,+Nigeria&output=embed" />
      </div>
      <div className="md:col-span-2 space-y-3">
        {BRANCHES.map(b => (
          <div key={b.id} className="bg-white rounded-2xl border border-gray-200 p-4 transition hover:shadow-xl hover:-translate-y-0.5">
            <h3 className="font-black text-rovi-950 flex items-center gap-1.5"><MapPin className="w-4 h-4 text-rovi-700" />{b.name}</h3>
            <p className="text-sm text-gray-600 mt-1">{b.address}</p>
            <p className="text-sm text-gray-600">Open daily 7:00 AM–11:00 PM · {PHONE}</p>
            <a target="_blank" rel="noreferrer" href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(b.address)}`}
              className="inline-flex items-center gap-1.5 mt-3 bg-rovi-800 hover:bg-rovi-600 transition text-white text-sm font-bold px-4 py-2 rounded-lg"><Navigation className="w-4 h-4" />Get Directions on Google Maps</a>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---------- Pharmacist consultant ---------- */
const RED_FLAGS = ["chest pain", "difficulty breathing", "can't breathe", "cant breathe", "severe bleeding", "unconscious", "fainted", "seizure", "stroke", "suicidal", "overdose", "allergic reaction", "swollen lips", "high fever in baby", "blood in vomit"];
function pharmacistReply(q: string): string {
  const s = q.toLowerCase();
  if (RED_FLAGS.some(f => s.includes(f)))
    return "Those symptoms can be an emergency. Please go to the nearest hospital emergency unit now, or call Rovi Pharmacy on " + PHONE + " immediately. Do not wait for an online reply.";
  if (s.includes("paracetamol") && s.includes("ibuprofen"))
    return "Paracetamol and ibuprofen are different pain relievers and are sometimes used together by adults when each is taken exactly as directed on its label — but it depends on your age, weight, other medicines, and conditions like ulcer, asthma, kidney or liver problems. I can't prescribe or set your dose here. Please read both labels, never exceed the stated maximum, and talk to our pharmacist (request a callback below) or your doctor before combining them, especially for children or in pregnancy.";
  if (s.includes("pregnan"))
    return "Medicine safety in pregnancy depends on the exact product and stage of pregnancy, so I can't recommend one here. Please request a callback below and our pharmacist will guide you, or speak to your doctor/midwife first.";
  if (s.includes("child") || s.includes("baby") || s.includes("infant"))
    return "Children's dosing is by age and weight, so please don't guess from an adult dose. Check the product label for the child's age/weight band, and request a callback below so our pharmacist can confirm the right product and dose.";
  if (s.includes("antibiotic") || s.includes("amox") || s.includes("augmentin") || s.includes("cipro") || s.includes("flagyl") || s.includes("zithro"))
    return "Please don't self-medicate with antibiotics — the wrong choice or dose drives resistance and can hide serious illness. Talk to our pharmacist first (request a callback below) or your doctor so you get the right medicine and dose.";
  if (s.includes("malaria") || s.includes("coartem"))
    return "Suspected malaria should be tested first (RDT/microscopy) before treatment. If fever is severe, or there's vomiting, confusion or convulsions, go to hospital immediately. Otherwise request a callback and our pharmacist will guide you.";
  if (s.includes("blood pressure") || s.includes("bp monitor") || s.includes("omron"))
    return "For home BP readings: sit quietly 5 minutes, feet flat, cuff on bare upper arm at heart level, no talking, take 2 readings 1 minute apart. A single high reading isn't a diagnosis — if readings stay ≥140/90, or you have chest pain, severe headache or vision changes, see a doctor urgently. We stock Omron upper-arm monitors; ask us in store for a demo.";
  if (s.includes("delivery") || s.includes("pickup") || s.includes("collect"))
    return "You can order for store pickup at 13 or 29 Iorkyaa Ako Street, High Level, Makurdi (open daily 7 AM–11 PM) or home delivery. Every order carries a ₦100 pickup fee; delivery adds ₦1,500. Pickup orders get a QR ticket and unique code — bring it to the branch you chose.";
  if (s.includes("price") || s.includes("cost") || s.includes("how much"))
    return "Prices shown on this proposal site are demo values. Use the search bar to find a product, or request a callback and our team will confirm the current in-store price.";
  return "Thanks for asking. I can give general medicine information, but I can't diagnose or prescribe. Always read the label and follow your doctor's or pharmacist's advice. For personal guidance, request a callback below and a Rovi pharmaceutical consultant will call you, or reach us on " + PHONE + " (7 AM–11 PM daily).";
}

export function Consultant() {
  const { addConsultation, cartCount } = useStore();
  const [open, setOpen] = useState(false);
  const [tab, setTab] = useState<"chat" | "callback">("chat");
  const [msgs, setMsgs] = useState<{ from: string; text: string }[]>([{ from: "pharmacist", text: "Hello, I'm your Rovi pharmaceutical consultant. Ask me a general medicine question, or request a callback and we'll phone you. In an emergency, go to hospital first." }]);
  const [input, setInput] = useState("");
  const [form, setForm] = useState({ name: "", phone: "", topic: "Medicine advice", message: "" });
  const [sent, setSent] = useState(false);
  useEffect(() => {
    const h = () => setOpen(true);
    window.addEventListener("rovi-consult", h);
    return () => window.removeEventListener("rovi-consult", h);
  }, []);
  const send = () => {
    if (!input.trim()) return;
    const q = input; setInput("");
    setMsgs(m => [...m, { from: "you", text: q }, { from: "pharmacist", text: pharmacistReply(q) }]);
  };
  return (
    <>
      <button onClick={() => setOpen(true)} className={`fixed right-3 sm:right-5 z-50 max-w-[calc(100vw-1.5rem)] bg-rovi-800 hover:bg-rovi-600 hover:scale-105 active:scale-95 transition text-white font-bold px-4 py-3 rounded-full shadow-2xl inline-flex items-center gap-2 ${cartCount > 0 ? "bottom-24" : "bottom-5"}`}>
        <MessageCircle className="w-5 h-5 shrink-0" /><span className="hidden sm:inline">Talk to a Pharmacist</span><span className="sm:hidden">Pharmacist</span>
      </button>
      {open && (
        <div className="fixed inset-0 z-50 bg-black/50 grid place-items-end sm:place-items-center p-0 sm:p-4" onClick={() => setOpen(false)}>
          <div className="bg-white w-full sm:max-w-md h-[85vh] sm:h-[600px] sm:rounded-2xl rounded-t-2xl flex flex-col overflow-hidden" onClick={e => e.stopPropagation()}>
            <div className="bg-rovi-900 text-white p-4 flex items-center justify-between">
              <div><div className="font-black">Talk to a Pharmaceutical Consultant</div><div className="text-xs text-mint">General guidance only — not a diagnosis or prescription</div></div>
              <button onClick={() => setOpen(false)} aria-label="Close" className="hover:scale-125 transition"><X className="w-6 h-6" /></button>
            </div>
            <div className="flex border-b text-sm font-bold">
              <button onClick={() => setTab("chat")} className={`flex-1 py-2.5 ${tab === "chat" ? "text-rovi-800 border-b-4 border-rovi-700" : "text-gray-500"}`}>Chat now</button>
              <button onClick={() => setTab("callback")} className={`flex-1 py-2.5 ${tab === "callback" ? "text-rovi-800 border-b-4 border-rovi-700" : "text-gray-500"}`}>Request a callback</button>
            </div>
            {tab === "chat" ? (
              <>
                <div className="flex-1 overflow-y-auto p-3 space-y-2 bg-rovi-50">
                  {msgs.map((m, i) => (
                    <div key={i} className={`max-w-[85%] p-3 rounded-2xl text-sm ${m.from === "you" ? "ml-auto bg-rovi-800 text-white" : "bg-white border border-gray-200"}`}>{m.text}</div>
                  ))}
                </div>
                <form className="flex p-2 gap-2 border-t" onSubmit={e => { e.preventDefault(); send(); }}>
                  <input value={input} onChange={e => setInput(e.target.value)} placeholder="Ask about a medicine..." className="flex-1 border rounded-lg px-3 py-2 text-sm min-w-0" />
                  <button className="bg-rovi-800 hover:bg-rovi-600 transition text-white font-bold px-4 rounded-lg text-sm">Send</button>
                </form>
              </>
            ) : sent ? (
              <div className="flex-1 grid place-items-center p-6 text-center">
                <div><BadgeCheck className="w-14 h-14 text-rovi-700 mx-auto" /><p className="font-bold mt-2">Callback requested.</p>
                <p className="text-sm text-gray-600">Our pharmaceutical consultant will call you during opening hours (7 AM–11 PM). For urgent help call {PHONE}.</p></div>
              </div>
            ) : (
              <form className="flex-1 overflow-y-auto p-4 space-y-3" onSubmit={e => {
                e.preventDefault();
                const c: Consultation = { id: "CONS-" + Date.now().toString(36).toUpperCase(), createdAt: new Date().toISOString(), ...form, status: "New" };
                addConsultation(c); setSent(true);
              }}>
                <label className="block text-sm font-semibold">Your name<input required value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} className="mt-1 w-full border rounded-lg px-3 py-2" /></label>
                <label className="block text-sm font-semibold">Phone number<input required value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} placeholder="+234 ..." className="mt-1 w-full border rounded-lg px-3 py-2" /></label>
                <label className="block text-sm font-semibold">Topic<select value={form.topic} onChange={e => setForm({ ...form, topic: e.target.value })} className="mt-1 w-full border rounded-lg px-3 py-2">
                  {["Medicine advice", "Prescription help", "Side effects", "Product availability", "Order help", "Other"].map(t => <option key={t}>{t}</option>)}</select></label>
                <label className="block text-sm font-semibold">How can we help?<textarea required rows={4} value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} className="mt-1 w-full border rounded-lg px-3 py-2" /></label>
                <button className="w-full bg-rovi-800 hover:bg-rovi-600 transition text-white font-bold py-3 rounded-lg">Request callback</button>
              </form>
            )}
          </div>
        </div>
      )}
    </>
  );
}

export function PasscodeGate({ title, children }: { title: string; children: React.ReactNode }) {
  const [ok, setOk] = useState(false); const [code, setCode] = useState(""); const [err, setErr] = useState("");
  useEffect(() => { if (sessionStorage.getItem("rovi-staff") === "1") setOk(true); }, []);
  if (ok) return <>{children}</>;
  return (
    <div className="max-w-sm mx-auto bg-white rounded-2xl border p-6 my-10 hover:shadow-xl transition-shadow">
      <h1 className="font-black text-xl text-rovi-950">{title}</h1>
      <p className="text-sm text-gray-600 mt-1">Staff only. Enter the staff passcode.</p>
      <form className="mt-4 space-y-3" onSubmit={async e => {
        e.preventDefault(); setErr("");
        const r = await fetch("/api/staff-auth", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ passcode: code }) });
        if (r.ok) { sessionStorage.setItem("rovi-staff", "1"); setOk(true); } else setErr("Incorrect passcode.");
      }}>
        <input type="password" required value={code} onChange={e => setCode(e.target.value)} placeholder="Staff passcode" className="w-full border rounded-lg px-3 py-2.5" />
        {err && <p className="text-red-600 text-sm font-semibold">{err}</p>}
        <button className="w-full bg-rovi-800 hover:bg-rovi-600 transition text-white font-bold py-2.5 rounded-lg">Unlock</button>
      </form>
    </div>
  );
}
