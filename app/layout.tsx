import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Team Tech",
  description: "Team Tech App",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-white text-gray-700">{children}</body>
    </html>
  );
}

