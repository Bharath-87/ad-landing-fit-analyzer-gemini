import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title: "Fit Analyzer", description: "Evidence-based ad to landing page analysis" };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><body>{children}</body></html>; }