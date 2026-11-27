import { useState } from 'react'
import Information from '../../assets/exclamation.svg?react'
import LineChart from '../../component/chart/LineChart'
import { salesByPeriod } from '../../mock-data/overview'

const periods = ['Year', 'Month', 'Day'] as const

export default function SalesCard() {
  const [period, setPeriod] = useState<typeof periods[number]>('Month')
  const { labels, series } = salesByPeriod[period]
  return <section className="dashboard-card" aria-labelledby="sales-title">
    <div className="flex flex-col gap-3 tablet:flex-row tablet:items-center tablet:justify-between">
      <div className="flex items-center gap-2"><h1 className="section-title" id="sales-title">Sales</h1><Information aria-hidden="true" className="size-4 text-text-muted" /></div>
      <div className="flex gap-0 self-start overflow-hidden rounded-control border border-border shadow-card" role="group" aria-label="Sales period">
        {periods.map(item => <button type="button" key={item} aria-pressed={item === period} onClick={() => setPeriod(item)}
          className="min-h-9 border-s border-border px-3 py-2 font-semibold text-text-muted first:border-s-0 hover:bg-surface-hover focus-visible:-outline-offset-2 aria-pressed:bg-primary aria-pressed:text-white aria-pressed:focus-visible:outline-white">{item}</button>)}
      </div>
    </div>
    <div className="h-60 min-w-0 tablet:h-82 desktop:h-92"><LineChart data={series} xaxis={labels} height="100%" /></div>
  </section>
}
