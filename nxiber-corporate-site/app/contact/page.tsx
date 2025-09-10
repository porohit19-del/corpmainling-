import Section from "@/components/Section";

export const metadata = { title: "Contact — Nxiber Corporation" };

export default function ContactPage() {
  return (
    <Section title="Contact" subtitle="Tell us about your project.">
      <form
        className="grid md:grid-cols-2 gap-5 max-w-3xl"
        action="https://formspree.io/f/your-id" method="POST"
      >
        <input className="border rounded-xl p-3" name="name" placeholder="Your name" required />
        <input className="border rounded-xl p-3" name="email" type="email" placeholder="Email" required />
        <input className="border rounded-xl p-3 md:col-span-2" name="company" placeholder="Company (optional)" />
        <textarea className="border rounded-xl p-3 md:col-span-2 min-h-[140px]" name="message" placeholder="Project details" required />
        <button className="rounded-2xl px-5 py-3 bg-brand text-white font-medium hover:bg-brand-dark transition md:col-span-2">
          Send message
        </button>
      </form>
      <p className="text-sm text-slate-500 mt-3">Replace the form action with your own endpoint or email handler.</p>
    </Section>
  );
}
