import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SignalRank - AI Reputation & Prediction Platform",
  description:
    "Transparent AI reputation + prediction layer for Web3 builders. Launch ideas, get analyzed, make predictions.",
  viewport: "width=device-width, initial-scale=1",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className="bg-gradient-dark text-white font-sans antialiased">
        <div className="min-h-screen">{children}</div>
      </body>
    </html>
  );
}