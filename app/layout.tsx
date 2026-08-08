import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title: "Curry Points — POS", description: "x" };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (<html lang="en"><body className="font-sans">{children}</body></html>);
}
