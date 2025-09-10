import Section from "@/components/Section";

export const metadata = { title: "Portfolio — Nxiber Corporation" };

export default function PortfolioPage() {
  return (
    <Section title="Selected Work" subtitle="Representative engagements across domains.">
      <div className="grid md:grid-cols-3 gap-5">
        {[
          { title: "AI-enabled workflow platform", tag: "Software" },
          { title: "Industrial site supervision", tag: "Engineering" },
          { title: "Warehouse setup & ops", tag: "Logistics" }
        ].map((card, i) => (
          <div className="p-5 border rounded-2xl bg-white" key={i}>
            <span className="text-xs text-brand font-semibold">{card.tag}</span>
            <h3 className="mt-2 font-semibold">{card.title}</h3>
            <p className="mt-2 text-sm text-slate-600">One-paragraph description of goals, approach, and outcomes.</p>
          </div>
        ))}
      </div>
    </Section>
  );
}
