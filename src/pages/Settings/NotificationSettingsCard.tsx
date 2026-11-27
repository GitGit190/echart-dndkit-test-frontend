import { useState } from 'react'

export type NotificationSetting = { label: string; description: string; enabled?: boolean }

export default function NotificationSettingsCard({ title, subtitle, items }: { title: string; subtitle: string; items: NotificationSetting[] }) {
  const [enabled, setEnabled] = useState(() => Object.fromEntries(items.map(item => [item.label, !!item.enabled])))
  return <section className="dashboard-card">
    <h2 className="section-title">{title}</h2><p className="mt-1 text-label text-text-muted">{subtitle}</p>
    <ul className="mt-2 divide-y divide-border">{items.map(({ label, description }) => <li key={label}>
      <label className="flex cursor-pointer items-center justify-between gap-3 py-3">
        <span className="min-w-0"><span className="block font-semibold">{label}</span><span className="block text-label text-text-muted">{description}</span></span>
        <input type="checkbox" role="switch" aria-label={label} checked={enabled[label]} className="relative h-6 w-11 shrink-0 cursor-pointer appearance-none rounded-full bg-border transition-colors before:absolute before:top-0.5 before:left-0.5 before:size-5 before:rounded-full before:bg-surface before:transition-transform checked:bg-primary checked:before:translate-x-5"
          onChange={event => { const checked = event.currentTarget.checked; setEnabled(state => ({ ...state, [label]: checked })) }} />
      </label>
    </li>)}</ul>
  </section>
}
