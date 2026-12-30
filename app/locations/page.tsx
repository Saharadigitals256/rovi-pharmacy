"use client";
import React from "react";
import { MapBlock, PHONE } from "@/components/ui";
export default function Locations() {
  return (
    <div className="max-w-7xl mx-auto px-3 sm:px-4 py-6">
      <h1 className="font-black text-2xl text-rovi-950">Store Locations</h1>
      <p className="text-gray-600 mt-1">Rovi Pharmaceuticals Ltd — High Level, Makurdi, Benue State. Open daily 7:00 AM–11:00 PM · {PHONE}</p>
      <div className="mt-5"><MapBlock /></div>
    </div>
  );
}
