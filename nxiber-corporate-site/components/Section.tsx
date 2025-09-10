export default function Section({ title, subtitle, children } : { title: string, subtitle?: string, children: React.ReactNode }) {
  return (
    <section className="py-16 md:py-20 border-b">
      <div className="container">
        <div className="max-w-3xl mb-8">
          <h2 className="text-2xl md:text-3xl font-bold">{title}</h2>
          {subtitle && <p className="mt-2 text-slate-600">{subtitle}</p>}
        </div>
        {children}
      </div>
    </section>
  )
}
