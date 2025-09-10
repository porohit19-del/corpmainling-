import Section from "@/components/Section";

export const metadata = { title: "Services — Nxiber Corporation" };

export default function ServicesPage() {
  return (
    <Section title="Services" subtitle="Modular offerings you can mix and match.">
      <div className="grid md:grid-cols-2 gap-5">
        <div className="p-5 border rounded-2xl bg-white">
          <h3 className="font-semibold text-lg">Custom Software & Cloud</h3>
          <ul className="list-disc pl-6 text-slate-700 mt-2 space-y-1">
            <li>Web & Mobile Apps (React, Next.js, Node)</li>
            <li>APIs & Microservices</li>
            <li>DevOps, CI/CD, Cloud (Vercel, AWS)</li>
            <li>Data & Automation</li>
          </ul>
        </div>
        <div className="p-5 border rounded-2xl bg-white">
          <h3 className="font-semibold text-lg">Engineering & Construction</h3>
          <ul className="list-disc pl-6 text-slate-700 mt-2 space-y-1">
            <li>Design & BOQs</li>
            <li>On‑site project execution</li>
            <li>Quality & Safety compliance</li>
            <li>Vendor & supply management</li>
          </ul>
        </div>
        <div className="p-5 border rounded-2xl bg-white">
          <h3 className="font-semibold text-lg">Shipping & Logistics</h3>
          <ul className="list-disc pl-6 text-slate-700 mt-2 space-y-1">
            <li>Domestic & International freight</li>
            <li>Warehousing & inventory</li>
            <li>Customs clearance</li>
            <li>Last‑mile delivery</li>
          </ul>
        </div>
        <div className="p-5 border rounded-2xl bg-white">
          <h3 className="font-semibold text-lg">Consulting</h3>
          <ul className="list-disc pl-6 text-slate-700 mt-2 space-y-1">
            <li>Technical due diligence</li>
            <li>Architecture & security reviews</li>
            <li>Project rescue & optimization</li>
            <li>Training & documentation</li>
          </ul>
        </div>
      </div>
    </Section>
  );
}
