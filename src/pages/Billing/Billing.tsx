import { useState } from 'react'
import Footer from '../../component/Footer'
import FormField from '../../component/FormField'
import type { FieldValue } from '../../component/FormField'
import MockForm from '../../component/MockForm'
import Themesberg from '../../assets/themesberg.svg?react'
import PlanIcon from '../../assets/plan-icon.svg?react'

const orders = [
  { transaction: 'Payment from Bonnie Green', date: '11 Apr 2021', status: 'Done' },
  { transaction: 'Payment refund to #00910', date: '11 Apr 2021', status: 'Rejected' },
  { transaction: 'Payment delivery to #44332', date: '10 Apr 2021', status: 'Pending' },
]

const general: FieldValue[] = [
  { name: 'lastName', label: 'Last Name', value: 'Lean' }, { name: 'firstName', label: 'First Name', value: 'Thomas' },
  { name: 'organization', label: 'Organization', value: 'Themesberg' }, { name: 'country', label: 'Country', options: ['United States', 'United Kingdom', 'Vietnam'] },
  { name: 'email', label: 'Email', value: 'name@example.com', type: 'email' }, { name: 'city', label: 'City', value: 'New York' },
  { name: 'department', label: 'Department', value: 'Marketing' }, { name: 'billingEmail', label: 'Billing Email', value: 'name@example.com', type: 'email' },
]

const cardFields: FieldValue[] = [
  { name: 'cardholder', label: 'Full name as displayed on card', placeholder: 'Enter your name', autoComplete: 'off' },
  { name: 'cardNumber', label: 'Card Number', placeholder: 'xxxx-xxxx-xxxx-xxxx', autoComplete: 'off' },
  { name: 'cvc', label: 'CVC', placeholder: 'xxx', autoComplete: 'off' },
  { name: 'postalCode', label: 'Postal / ZIP code (optional)', placeholder: 'e.g. 12345', autoComplete: 'off' },
]

export default function Billing() {
  const [plan, setPlan] = useState('Pro')
  const [choosing, setChoosing] = useState(false)
  return <div className="space-y-4 p-3 tablet:p-5">
    <h1 className="sr-only">Billing</h1>
    <div className="grid gap-4 desktop:grid-cols-[minmax(0,1fr)_minmax(0,1.65fr)]">
      <section className="dashboard-card">
        <div className="flex flex-wrap items-center gap-2">
          <Themesberg aria-hidden="true" className="h-6 w-5 text-themesberg" /><h2 className="section-title">Themesberg</h2>
          <span className="rounded-full bg-danger-soft px-2 py-0.5 text-label text-danger">{plan}</span>
        </div>
        <p className="my-3 text-text-muted">Switch your subscription to a different type, such as a monthly, annual, or startup plan.</p>
        <p className="mb-4 font-semibold">{plan === 'Cancelled' ? 'Subscription cancelled.' : 'Next payment of $30 on August 13, 2021.'}</p>
        <div className="flex flex-col gap-2 tablet:flex-row tablet:flex-wrap">
          <button type="button" className="btn-primary" aria-expanded={choosing} onClick={() => setChoosing(!choosing)}><PlanIcon aria-hidden="true" className="h-4 w-3" />Change Plan</button>
          <button type="button" className="btn-outline" disabled={plan === 'Cancelled'} onClick={() => { setPlan('Cancelled'); setChoosing(false) }}>Cancel subscription</button>
        </div>
        {choosing && <div className="mt-3" role="group" aria-label="Choose plan">
          {['Starter', 'Pro', 'Annual'].map(option => <button type="button" key={option} className="btn hover:bg-selected" aria-pressed={plan === option}
            onClick={() => { setPlan(option); setChoosing(false) }}>{option}</button>)}
        </div>}
      </section>
      <section className="dashboard-card">
        <h2 className="section-title mb-3">Order History</h2>
        <div tabIndex={0} aria-label="Order history" role="region" className="overflow-x-auto rounded-control">
          <table className="data-table min-w-[25rem]">
            <thead><tr>{['Transaction', 'Date & Time', 'Status'].map(label => <th key={label} scope="col">{label}</th>)}</tr></thead>
            <tbody>{orders.map(({ transaction, date, status }) => <tr key={transaction}>
              <td className="font-semibold">{transaction}</td><td className="whitespace-nowrap text-text-muted">{date}</td>
              <td><span className="status-badge" data-status={status}>{status}</span></td>
            </tr>)}</tbody>
          </table>
        </div>
      </section>
    </div>
    <section className="dashboard-card">
      <h2 className="section-title mb-4">General information</h2>
      <MockForm><div className="grid gap-3 desktop:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
        <div className="grid gap-3 tablet:grid-cols-2">{general.map(field => <FormField key={field.name} {...field} />)}</div>
        <FormField name="receiptInfo" label="Info" multiline placeholder="Receipt info (optional)" />
      </div></MockForm>
    </section>
    <section className="dashboard-card">
      <h2 className="section-title mb-4">Card details</h2>
      <MockForm><div className="grid gap-3 tablet:grid-cols-2">{cardFields.map(field => <FormField key={field.name} {...field} />)}</div></MockForm>
    </section>
    <Footer />
  </div>
}
