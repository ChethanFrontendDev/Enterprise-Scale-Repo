import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Link from "next/link";
import "./globals.css";
import { Analytics } from "@vercel/analytics/react";
import { env } from "@/lib/utils/env";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Enterprise Application",
  description: "A scalable, production-ready enterprise application.",
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Enterprise Application",
  },
  twitter: {
    card: "summary_large_image",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <header className="border-b">
          <nav className="container mx-auto flex gap-6 p-4 text-sm font-medium">
            <span className="font-semibold">{env.NEXT_PUBLIC_APP_NAME}</span>
            <Link href="/">Home</Link>
            <Link href="/about">About</Link>
            <Link href="/dashboard">Dashboard</Link>
          </nav>
        </header>

        <main className="container mx-auto py-8">{children}</main>

        <Analytics />
      </body>
    </html>
  );
}
