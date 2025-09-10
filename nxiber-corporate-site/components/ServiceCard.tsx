import { ReactNode } from "react";

export default function ServiceCard({ icon, title, desc } : { icon: ReactNode, title: string, desc: string }) {
  return (
    <div className="p-5 border rounded-2xl hover:shadow-sm transition bg-white">
      <div className="text-brand">{icon}</div>
      <h3 className="mt-3 font-semibold text-lg">{title}</h3>
      <p className="mt-2 text-slate-600 text-sm leading-relaxed">{desc}</p>
    </div>
  )
}
