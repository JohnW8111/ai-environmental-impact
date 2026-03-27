import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "AI Environmental Impact Dashboard",
  description:
    "Visualizing the environmental cost of artificial intelligence — energy, carbon, and water — with relatable comparisons at personal, national, and global scales.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
      <body className="min-h-full flex flex-col bg-gray-950 text-gray-100">
        <header className="bg-gray-900 border-b border-gray-800 sticky top-0 z-10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-16">
              <a href="/" className="flex items-center gap-3">
                <div className="w-8 h-8 bg-red-500 rounded-lg flex items-center justify-center">
                  <svg
                    className="w-5 h-5 text-white"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M13 10V3L4 14h7v7l9-11h-7z"
                    />
                  </svg>
                </div>
                <div>
                  <h1 className="text-lg font-semibold leading-tight text-gray-100">
                    AI Environmental Impact
                  </h1>
                  <p className="text-xs text-gray-400 leading-tight">
                    Energy &middot; Carbon &middot; Water
                  </p>
                </div>
              </a>
              <nav className="hidden md:flex items-center gap-5 text-sm">
                <a href="#overview" className="text-gray-300 hover:text-white transition">
                  Overview
                </a>
                <a href="#compare" className="text-gray-300 hover:text-white transition">
                  Compare
                </a>
                <a href="#trends" className="text-gray-300 hover:text-white transition">
                  Trends
                </a>
                <a href="#grid" className="text-gray-300 hover:text-white transition">
                  Map
                </a>
                <a href="#efficiency" className="text-gray-300 hover:text-white transition">
                  Models
                </a>
                <a href="#companies" className="text-gray-300 hover:text-white transition">
                  Companies
                </a>
                <a href="/methodology" className="text-gray-300 hover:text-white transition">
                  Methodology
                </a>
              </nav>
            </div>
          </div>
        </header>
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex-1 w-full">
          {children}
        </main>
        <footer className="border-t border-gray-800 bg-gray-900 mt-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            <p className="text-xs text-gray-400">
              Data from IEA, EPA, Google, Microsoft, Amazon, Meta sustainability
              reports, Nature Sustainability, Digiconomist, and World Bank. All
              sources publicly available. Last updated: 2025.
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
