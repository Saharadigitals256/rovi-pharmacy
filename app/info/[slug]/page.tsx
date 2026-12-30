import React from "react";
import Link from "next/link";

const PAGES: Record<string, { title: string; body: string[] }> = {
  about: { title: "About Rovi Pharmacy", body: [
    "Rovi Pharmacy is the retail arm of Rovi Pharmaceuticals Ltd, serving High Level, Makurdi, Benue State, from two branches: 13 Iorkyaa Ako Street and 29 Iorkyaa Ako Street (Rovi Plaza). We are open daily from 7:00 AM to 11:00 PM.",
    "This website is a proposal demo: catalogue prices, stock levels and the payment step are illustrative values to be confirmed with Rovi Pharmacy before a public launch. Prescription-only medicines always require a valid prescription and pharmacist verification, in line with Nigerian pharmacy regulations.",
    "Questions? Call +234 803 795 2714 or use Talk to a Pharmacist on any page.",
  ]},
  contact: { title: "Contact Us", body: [
    "Phone: +234 803 795 2714 (daily 7:00 AM–11:00 PM).",
    "Branch 1: 13 Iorkyaa Ako Street, High Level, Makurdi, Benue State.",
    "Branch 2: 29 Iorkyaa Ako Street (Rovi Plaza), High Level, Makurdi, Benue State.",
    "For medicine guidance, tap Talk to a Pharmacist and request a callback — a pharmaceutical consultant will phone you during opening hours. In an emergency, go to the nearest hospital first.",
  ]},
  faq: { title: "Frequently Asked Questions", body: [
    "How do I collect my order? Choose store pickup at checkout, pay (demo), and bring your QR pickup ticket / order code to the branch you selected. Staff verify the code once; after collection it cannot be reused.",
    "What is the ₦100 pickup fee? Every order — pickup and delivery — carries a flat ₦100 pickup fee, shown as its own line in cart, checkout and confirmation totals. Home delivery adds ₦1,500.",
    "Can I buy prescription medicines online? Yes, but you must provide prescription details at checkout. The order is held as Awaiting Pharmacy Review and cannot be collected or delivered until a pharmacist approves it.",
    "Is payment real on this site? No — this is a proposal demo with a simulated payment step. A live launch will use Paystack/Flutterwave with server-side verification.",
    "What are your opening hours? Daily 7:00 AM–11:00 PM at both Makurdi branches.",
  ]},
  privacy: { title: "Privacy Policy (Proposal Draft)", body: [
    "This proposal site stores cart, orders, wishlist and callback requests only in your browser (localStorage) for demonstration. No data is sent to a server except the staff passcode check, which transmits only the entered passcode for verification.",
    "A production launch must implement a full privacy policy compliant with the Nigeria Data Protection Act: what personal and health data is collected, why, retention periods, security measures, and your rights of access and deletion. Prescription details must never appear in public links or QR codes.",
  ]},
  terms: { title: "Terms of Use (Proposal Draft)", body: [
    "This is a proposal demonstration for Rovi Pharmaceuticals Ltd. Prices, stock and payment are demo values and do not constitute an offer to sell.",
    "Prescription-only and controlled medicines are supplied only against a valid prescription verified by a pharmacist, in line with Nigerian regulations. Always read the label and follow your doctor's or pharmacist's advice; this site does not diagnose or prescribe.",
    "Product pack photos are shown for identification in this proposal; final imagery and NAFDAC-registered stock will be confirmed before launch.",
  ]},
  returns: { title: "Returns & Refunds (Proposal Draft)", body: [
    "For safety, medicines that have left the pharmacy generally cannot be restocked or resold. If we supplied the wrong item, a damaged pack, or an expired product, bring it back with your order code within 48 hours for replacement or refund after pharmacist inspection.",
    "Non-medicine items (devices, personal care) may be returned unopened within 7 days with the order code. Final policy to be confirmed by Rovi Pharmacy before launch.",
  ]},
};

export default async function InfoPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const page = PAGES[slug];
  if (!page) return <div className="max-w-2xl mx-auto p-10 text-center"><h1 className="font-black text-2xl">Page not found</h1><Link href="/" className="text-rovi-800 font-bold underline">Home</Link></div>;
  return (
    <div className="max-w-3xl mx-auto px-3 py-8">
      <div className="bg-white rounded-2xl border border-gray-200 p-6 sm:p-8 hover:shadow-xl transition-shadow">
        <h1 className="font-black text-3xl text-rovi-950">{page.title}</h1>
        {page.body.map((p, i) => <p key={i} className="text-gray-700 leading-relaxed mt-4">{p}</p>)}
      </div>
    </div>
  );
}
