import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "TRSYP 3.0 — IEEE Tunisian RAS Student & Young Professional Congress",
  description:
    "The Tunisian RAS Student and Young Professional Congress — TRSYP 3.0. Human-Robot Symbiosis. 3-4 October 2026.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
