import Hero from "@/components/Hero";
import Section from "@/components/Section";
import ServiceCard from "@/components/ServiceCard";
import { Code2, HardHat, Truck, Wrench } from "lucide-react";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Section title="What we do" subtitle="A multi‑disciplinary partner for ambitious teams.">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
          <ServiceCard icon={<Code2 />} title="Software Development"
            desc="Full‑stack apps, cloud platforms, AI agents, and automation—designed for scale and security." />
          <ServiceCard icon={<HardHat />} title="Engineering & Architecture"
            desc="Design, simulation, and oversight for industrial and civil projects with on‑site expertise." />
          <ServiceCard icon={<Wrench />} title="Construction"
            desc="Turnkey execution with quality control, safety standards, and transparent reporting." />
          <ServiceCard icon={<Truck />} title="Shipping & Logistics"
            desc="Domestic & international movement, warehousing, customs, and last‑mile delivery." />
        </div>
      </Section>

      <Section title="Why choose Nxiber" subtitle="We combine strategy, execution, and operations into a single accountable team.">
        <ul className="grid md:grid-cols-2 gap-4 text-slate-700">
          <li className="p-4 border rounded-xl bg-white">Outcome‑based contracts and clear SLAs.</li>
          <li className="p-4 border rounded-xl bg-white">Secure by design, audited pipelines, and observability.</li>
          <li className="p-4 border rounded-xl bg-white">Experienced core team across oil & engineering, software, and logistics.</li>
          <li className="p-4 border rounded-xl bg-white">Vetted vendor network and reliable supply chain partners.</li>
        </ul>
      </Section>
    </>
  );
}
