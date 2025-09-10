import Section from "@/components/Section";

export const metadata = {
  title: "About — Nxiber Corporation"
};

export default function AboutPage() {
  return (
    <Section title="About Nxiber" subtitle="Founder-led. Execution-obsessed.">
      <div className="prose max-w-none">
        <p>
          Nxiber Corporation delivers integrated solutions across software, engineering, construction,
          and logistics. Our mission is to remove friction between strategy and execution.
        </p>
        <p>
          We operate with small senior teams, rigorous QA, and transparent communication.
          Every engagement is managed through clear milestones and measurable outcomes.
        </p>
      </div>
    </Section>
  );
}
