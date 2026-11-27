import FlagAu from '../assets/flag-au.svg?react'
import FlagCa from '../assets/flag-ca.svg?react'
import FlagFr from '../assets/flag-fr.svg?react'
import FlagIn from '../assets/flag-in.svg?react'
import FlagIt from '../assets/flag-it.svg?react'
import FlagUs from '../assets/flag-us.svg?react'

export const salesByPeriod = {
  Year: {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
    series: [{ name: 'Templates', data: [50, 75, 58, 72, 147, 130, 166, 193, 151, 128, 89, 120] }, { name: 'Hosting', data: [32, 57, 81, 110, 154, 117, 84, 68, 91, 126, 84, 76] }],
  },
  Month: {
    labels: ['01 Apr', '04 Apr', '07 Apr', '10 Apr', '13 Apr', '16 Apr', '19 Apr', '22 Apr', '25 Apr', '28 Apr'],
    series: [{ name: 'Templates', data: [42, 77, 55, 105, 146, 127, 183, 135, 109, 132] }, { name: 'Hosting', data: [59, 54, 123, 168, 119, 72, 58, 81, 119, 79] }],
  },
  Day: {
    labels: ['00:00', '03:00', '06:00', '09:00', '12:00', '15:00', '18:00', '21:00'],
    series: [{ name: 'Templates', data: [30, 43, 33, 84, 125, 168, 113, 141] }, { name: 'Hosting', data: [37, 31, 61, 103, 118, 78, 98, 62] }],
  },
}

export const countries = [
  { name: 'United States', value: 65, flag: FlagUs }, { name: 'Canada', value: 52, flag: FlagCa },
  { name: 'France', value: 44, flag: FlagFr }, { name: 'Italy', value: 36, flag: FlagIt },
  { name: 'Australia', value: 29, flag: FlagAu }, { name: 'India', value: 23, flag: FlagIn },
]
export const countryMapData = [
  ...countries.map(({ name, value }) => ({ name, value })),
  { name: 'Brazil', value: 29 }, { name: 'Germany', value: 43 }, { name: 'United Kingdom', value: 48 },
  { name: 'Japan', value: 32 }, { name: 'Mexico', value: 25 },
]
export const devices = [{ name: 'Desktop', value: 55 }, { name: 'Mobile', value: 30 }, { name: 'Tablet', value: 15 }]
export const customers = [
  { name: 'Neil Sims', email: 'neil@example.com', amount: '$320' },
  { name: 'Bonnie Green', email: 'bonnie@example.com', amount: '$3467' },
  { name: 'Michael Gough', email: 'michael@example.com', amount: '$67' },
  { name: 'Thomas Lean', email: 'thomas@example.com', amount: '$2367' },
  { name: 'Lana Byrd', email: 'lana@example.com', amount: '$367' },
]

export type TransactionStatus = 'Completed' | 'Cancelled' | 'In progress'
export const transactions: { description: string; party: string; date: string; amount: string; status: TransactionStatus }[] = [
  { description: 'Payment from', party: 'Bonnie Green', date: 'Apr 23, 2021', amount: '$2300', status: 'Completed' },
  { description: 'Payment refund to', party: '#00910', date: 'Apr 23, 2021', amount: '-$670', status: 'Completed' },
  { description: 'Payment failed from', party: '#087651', date: 'Apr 18, 2021', amount: '$234', status: 'Cancelled' },
  { description: 'Payment from', party: 'Bonnie Green', date: 'Apr 15, 2021', amount: '$5000', status: 'In progress' },
  { description: 'Payment from', party: 'Jese Leos', date: 'Apr 15, 2021', amount: '$2300', status: 'Completed' },
  { description: 'Payment from', party: 'THEMSBERG LLC', date: 'Apr 11, 2021', amount: '$280', status: 'Completed' },
]
