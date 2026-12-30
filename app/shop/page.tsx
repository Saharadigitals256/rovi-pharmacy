"use client";
import React, { Suspense, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { CATEGORIES } from "@/lib/products";
import { useStore, fmt } from "@/lib/store";
import { ProductCard } from "@/components/ui";
import { SearchX } from "lucide-react";

function ShopInner() {
  const params = useSearchParams();
  const { products } = useStore();
  const [q, setQ] = useState(params.get("q") || "");
  const [cat, setCat] = useState(params.get("category") || "");
  const [sort, setSort] = useState(params.get("sort") || "popular");
  const [maxPrice, setMaxPrice] = useState(100000);
  const [inStock, setInStock] = useState(false);
  const list = useMemo(() => {
    let l = products.filter(p =>
      (!cat || p.category === cat) &&
      (!q || (p.name + " " + p.brand + " " + p.genericName + " " + p.category).toLowerCase().includes(q.toLowerCase())) &&
      p.price <= maxPrice &&
      (!inStock || p.stockHighLevel + p.stockPlaza > 0));
    if (sort === "price-asc") l = [...l].sort((a, b) => a.price - b.price);
    else if (sort === "price-desc") l = [...l].sort((a, b) => b.price - a.price);
    else if (sort === "deals") l = [...l].sort((a, b) => ((b.compareAt ? 1 - b.price / b.compareAt : 0) - (a.compareAt ? 1 - a.price / a.compareAt : 0)));
    else if (sort === "newest") l = [...l].reverse();
    else l = [...l].sort((a, b) => b.popularity - a.popularity);
    return l;
  }, [products, q, cat, sort, maxPrice, inStock]);
  return (
    <div className="max-w-7xl w-full mx-auto px-3 sm:px-4 py-5 flex gap-5 overflow-x-clip">
      <aside className="hidden md:block w-60 shrink-0 bg-white rounded-2xl border border-gray-200 p-4 h-fit hover:shadow-xl transition-shadow">
        <h2 className="font-black text-rovi-950">Filters</h2>
        <h3 className="font-bold text-sm mt-4 mb-1">Category</h3>
        <button onClick={() => setCat("")} className={`block w-full text-left text-sm py-1.5 px-2 rounded hover:bg-rovi-50 ${!cat ? "font-black text-rovi-800" : ""}`}>All categories</button>
        {CATEGORIES.map(c => (
          <button key={c} onClick={() => setCat(c)} className={`block w-full text-left text-sm py-1.5 px-2 rounded hover:bg-rovi-50 hover:translate-x-0.5 transition ${cat === c ? "font-black text-rovi-800" : ""}`}>{c}</button>
        ))}
        <h3 className="font-bold text-sm mt-4">Max price: {fmt(maxPrice)}</h3>
        <input type="range" min={1000} max={100000} step={1000} value={maxPrice} onChange={e => setMaxPrice(+e.target.value)} className="w-full accent-rovi-800" />
        <label className="flex items-center gap-2 text-sm font-semibold mt-3">
          <input type="checkbox" checked={inStock} onChange={e => setInStock(e.target.checked)} className="accent-rovi-800" /> In stock only
        </label>
      </aside>
      <div className="flex-1 min-w-0">
        <div className="bg-white rounded-2xl border border-gray-200 p-3 flex flex-wrap gap-2 items-center hover:shadow-lg transition-shadow">
          <input value={q} onChange={e => setQ(e.target.value)} placeholder="Search medicines..." className="flex-1 min-w-0 w-full sm:w-auto border rounded-lg px-3 py-2 text-sm" />
          <select value={cat} onChange={e => setCat(e.target.value)} className="md:hidden flex-1 min-w-0 border rounded-lg px-2 py-2 text-sm">
            <option value="">All categories</option>{CATEGORIES.map(c => <option key={c}>{c}</option>)}
          </select>
          <select value={sort} onChange={e => setSort(e.target.value)} className="flex-1 sm:flex-none min-w-0 border rounded-lg px-2 py-2 text-sm font-semibold">
            <option value="popular">Most popular</option><option value="deals">Biggest deals</option>
            <option value="price-asc">Price: low to high</option><option value="price-desc">Price: high to low</option>
            <option value="newest">Newest</option>
          </select>
        </div>
        <h1 className="font-black text-xl text-rovi-950 mt-4">{cat || "All Products"} <span className="text-sm text-gray-500 font-semibold">({list.length} items · demo prices)</span></h1>
        {list.length === 0
          ? <div className="bg-white rounded-2xl border p-10 text-center mt-4"><SearchX className="w-12 h-12 text-rovi-800 mx-auto" strokeWidth={1.5} /><p className="font-bold mt-2">No products match your search.</p><p className="text-sm text-gray-600">Try another name, or ask our pharmacist — we may stock it in store.</p></div>
          : <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 gap-2 sm:gap-3 mt-4">{list.map(p => <ProductCard key={p.slug} p={p} />)}</div>}
      </div>
    </div>
  );
}
export default function Shop() { return <Suspense><ShopInner /></Suspense>; }
