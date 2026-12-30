import { NextResponse } from "next/server";
import { PRODUCTS } from "@/lib/products";

// Live drug label information from the openFDA API (api.fda.gov).
// Graceful fallback: any failure / no match returns { found: false }
// and the product page simply shows the local catalogue data.
export const revalidate = 86400;

function trim(s: string | undefined, n = 420): string | undefined {
  if (!s) return undefined;
  const clean = s.replace(/\s+/g, " ").trim();
  return clean.length > n ? clean.slice(0, n).trimEnd() + "…" : clean;
}

export async function GET(_req: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = PRODUCTS.find(p => p.slug === slug);
  if (!product) return NextResponse.json({ found: false }, { status: 404 });
  const terms = [
    product.name.split(/\s+/)[0],
    product.genericName.split(/[\s/]+/)[0],
    product.brand,
  ].filter(Boolean);
  for (const term of terms) {
    try {
      const q = encodeURIComponent(`openfda.brand_name:"${term}"`);
      const res = await fetch(`https://api.fda.gov/drug/label.json?search=${q}&limit=1`, {
        signal: AbortSignal.timeout(6000),
        next: { revalidate: 86400 },
      });
      if (!res.ok) continue;
      const data = await res.json();
      const r = data?.results?.[0];
      if (!r) continue;
      return NextResponse.json({
        found: true,
        source: "openFDA",
        brand: r.openfda?.brand_name?.[0],
        generic: r.openfda?.generic_name?.[0],
        manufacturer: r.openfda?.manufacturer_name?.[0],
        purpose: trim(r.purpose?.[0] || r.indications_and_usage?.[0]),
        warnings: trim(r.warnings?.[0] || r.boxed_warning?.[0]),
      });
    } catch {
      // try next term / fall through to not-found
    }
  }
  return NextResponse.json({ found: false });
}
