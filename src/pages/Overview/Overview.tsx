import { useEffect, useState } from 'react'
import Avatar from '../../component/Avatar'
import Footer from '../../component/Footer'
import BarChart from '../../component/chart/BarChart'
import DonutChart from '../../component/chart/DonutChart'
import LineChart from '../../component/chart/LineChart'
import { chartToken } from '../../component/chart/chartSetup'
import { customers, devices, transactions } from '../../mock-data/overview'
import SalesCard from './SalesCard'
import MetricCard from './MetricCard'
import SessionsByCountryCard from './SessionsByCountryCard'

const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
const statusColor = { Completed: 'bg-success-soft text-success', Cancelled: 'bg-danger-soft text-danger', 'In progress': 'bg-progress-soft text-progress' }

export default function Overview() {
  const [mobile, setMobile] = useState(() => !matchMedia('(min-width: 48rem)').matches)

  useEffect(() => {
    const media = matchMedia('(min-width: 48rem)')
    const update = () => setMobile(!media.matches)
    media.addEventListener('change', update)
    return () => media.removeEventListener('change', update)
  }, [])

  return <div className="space-y-4 p-3 tablet:p-5">
    <SalesCard />

    <div className="grid gap-4 tablet:grid-cols-2 desktop:grid-cols-3">
      <MetricCard label="Today Sales" value="$45,897" change="2.1%">
        <BarChart categories={days} series={[{ name: 'Sales', data: [21, 33, 25, 51, 21, 39, 35] }, { name: 'Last week', data: [13, 20, 15, 24, 12, 19, 15] }]} height="100%" showAxes={false} />
      </MetricCard>
      <MetricCard label="Today visitors" value="6,438" change="4.2%">
        <LineChart xaxis={days} data={[35, 19, 24, 16, 40, 19, 26]} color={[chartToken('chart-4'), chartToken('surface')]} height="100%" compact />
      </MetricCard>
      <MetricCard label="This week visitors" value="66,768" change="3.5%">
        <BarChart categories={days} series={[{ name: 'Users', data: [15, 26, 48, 25, 38, 23, 32] }]}
          height="100%" showValueAxis={false} showBarBackground barMaxWidth={10} />
      </MetricCard>
    </div>

    <div className="grid gap-4 desktop:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
      <SessionsByCountryCard />
      <div className="grid min-w-0 gap-4 tablet:grid-cols-2 desktop:grid-cols-1">
        <section className="dashboard-card" aria-labelledby="customers">
          <h2 className="section-title" id="customers">Latest Customers</h2>
          <ul className="mt-2 divide-y divide-border">{customers.map(customer => <li key={customer.email} className="flex items-center gap-2 py-2">
            <Avatar /><div className="min-w-0 flex-1"><p className="truncate font-semibold">{customer.name}</p><p className="truncate text-label text-text-muted">{customer.email}</p></div>
            <span className="font-semibold">{customer.amount}</span>
          </li>)}</ul>
        </section>
        <section className="dashboard-card" aria-labelledby="sessions-device">
          <h2 className="section-title" id="sessions-device">Sessions by device</h2>
          <DonutChart data={devices} height={174} legendPosition={mobile ? 'bottom' : 'right'} />
        </section>
      </div>
    </div>

    <section className="dashboard-card" aria-labelledby="transactions">
      <h2 className="section-title" id="transactions">Transactions</h2>
      <p className="mb-3 mt-1 text-label text-text-muted">This is a list of latest transactions.</p>
      <div tabIndex={0} aria-label="Recent transactions" role="region" className="overflow-x-auto rounded-control">
        <table className="data-table min-w-[39rem]">
          <thead><tr>{['Transaction', 'Date & Time', 'Amount', 'Status'].map(label => <th key={label} scope="col">{label}</th>)}</tr></thead>
          <tbody>{transactions.map(({ description, party, date, amount, status }) => <tr key={`${party}-${date}`}>
            <td>{description} <strong>{party}</strong></td><td className="text-text-muted">{date}</td><td className="font-semibold">{amount}</td>
            <td><span className={`whitespace-nowrap rounded-full px-2.5 py-1 text-label font-medium ${statusColor[status]}`}>{status}</span></td>
          </tr>)}</tbody>
        </table>
      </div>
    </section>
    
    <Footer />
  </div>
}
