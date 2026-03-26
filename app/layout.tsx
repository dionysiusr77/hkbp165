import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "HKBP 165 Tahun",
  description: "Prototype website event untuk HUT ke-165 HKBP"
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}
