import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Café Andino | Specialty Coffee",
  description: "Specialty coffee, fresh pastries and a cozy place to work or meet friends.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-stone-50 text-stone-800 antialiased">{children}</body>
    </html>
  );
}
