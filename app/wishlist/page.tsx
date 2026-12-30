"use client";
import React from "react";
import Link from "next/link";
import { useStore } from "@/lib/store";
import { ProductCard } from "@/components/ui";
import { Heart } from "lucide-react";
export default function Wishlist() {
  const { wishlist, products } = useStore();
  const list = products.filter(p => wishlist.includes(p.slug));
  return (
    <div className="max-w-7xl mx-auto px-3 sm:px-4 py-6">
      <h1 className="font-black text-2xl text-rovi-950">My Wishlist</h1>
      {list.length === 0
        ? <div className="text-center p-10"><Heart className="w-14 h-14 text-rovi-800 mx-auto" strokeWidth={1.5} /><p className="font-bold mt-2">Nothing saved yet.</p><Link href="/shop" className="text-rovi-800 font-bold underline">Browse products</Link></div>
        : <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 mt-4">{list.map(p => <ProductCard key={p.slug} p={p} />)}</div>}
    </div>
  );
}
