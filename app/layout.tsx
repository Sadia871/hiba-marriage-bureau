import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Hiba Marriage Bureau | Where Hearts Unite",
  description: "Pakistan's most trusted and distinguished marriage bureau. We unite families with care, dignity, and grace.",
  keywords: "marriage bureau, rishta, Pakistan, matrimonial, wedding",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
