import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Buy, Sell & Trade-In Smartphones in Malaysia | SPR Device Market",
  description:
    "Buy, sell or trade-in smartphones in Malaysia. Instant WhatsApp quotation. Same-day deal at physical stores. Secure and transparent pricing.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
