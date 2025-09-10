import { ArrowRight } from "lucide-react";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="container py-20 md:py-28">
        <div className="max-w-3xl">
          <span className="inline-block text-brand font-semibold mb-3">Nxiber Corporation</span>
          <h1 className="text-4xl md:text-5xl font-extrabold leading-tight">
            Building the future: Engineering, Software, Construction & Logistics
          </h1>
          <p className="mt-5 text-lg text-slate-600">
            We deliver end‑to‑end solutions—from product design and cloud software
            to infrastructure, shipping, and on‑site execution.
          </p>
          <div className="mt-8 flex gap-3">
            <Link href="/contact" className="inline-flex items-center gap-2 rounded-2xl px-5 py-3 bg-brand text-white font-medium hover:bg-brand-dark transition">
              Get a Quote <ArrowRight size={18} />
            </Link>
            <Link href="/services" className="inline-flex items-center gap-2 rounded-2xl px-5 py-3 border font-medium hover:bg-slate-50 transition">
              Explore Services
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
