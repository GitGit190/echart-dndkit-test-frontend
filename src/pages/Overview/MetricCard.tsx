import type { ReactNode } from 'react'
import ArrowUp from '../../assets/up-arrow.svg?react'

export default function MetricCard({ value, label, change, children }: { value: string; label: string; change: string; children: ReactNode }) {
  return <section className="dashboard-card">
    <div className="mb-2 flex items-start justify-between gap-2">
      <div><div className="text-metric font-bold leading-tight">{value}</div><h2 className="text-label text-text-muted">{label}</h2></div>
      <span className="inline-flex items-center gap-1 text-label font-semibold text-success">{change}<ArrowUp aria-hidden="true" className="size-2.5" /></span>
    </div>
    <div className="h-32 min-w-0 tablet:h-39">{children}</div>
  </section>
}
