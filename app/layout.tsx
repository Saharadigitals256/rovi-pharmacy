import type { Metadata, Viewport } from "next";
import "./globals.css";
import { StoreProvider } from "@/lib/store";
import { Header, Footer, Consultant, StickyCheckoutBar } from "@/components/ui";

export const viewport: Viewport = { width: "device-width", initialScale: 1 };
export const metadata: Metadata = {
  title: "Rovi Pharmacy — Your Health. Your Pharmacy. Just a Click Away.",
  description: "Rovi Pharmaceuticals Ltd, High Level, Makurdi. Order genuine medicines and health products for store pickup or home delivery. Proposal site with demo prices.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <StoreProvider>
          <Header />
          <main className="min-h-[60vh] w-full max-w-full overflow-x-clip">{children}</main>
          <Footer />
          <StickyCheckoutBar />
          <Consultant />
        </StoreProvider>
      </body>
    </html>
  );
}
