import "./globals.css";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Nxiber Corporation",
  description: "Engineering • Software • Construction • Logistics",
  metadataBase: new URL("https://example.com"),
  openGraph: {
    title: "Nxiber Corporation",
    description: "Engineering • Software • Construction • Logistics",
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: "Nxiber Corporation",
    description: "Engineering • Software • Construction • Logistics"
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col">
        <header className="border-b">
          <nav className="container flex items-center justify-between h-16">
            <Link href="/" className="font-bold text-xl">Nxiber</Link>
            <div className="flex items-center gap-6 text-sm">
              <Link href="/about" className="hover:text-brand">About</Link>
              <Link href="/services" className="hover:text-brand">Services</Link>
              <Link href="/portfolio" className="hover:text-brand">Portfolio</Link>
              <Link href="/contact" className="hover:text-brand">Contact</Link>
            </div>
          </nav>
        </header>
        <main className="flex-1">{children}</main>
        <footer className="border-t">
          <div className="container py-10 text-sm text-slate-500">
            <div className="flex flex-col md:flex-row items-center justify-between gap-3">
              <p>© {new Date().getFullYear()} Nxiber Corporation. All rights reserved.</p>
              <p>Made with Next.js & Tailwind. Deployed on Vercel.</p>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
