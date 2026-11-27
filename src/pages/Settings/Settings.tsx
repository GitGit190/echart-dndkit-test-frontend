import { useId, useState } from 'react'
import { FormProvider, useForm, useWatch } from 'react-hook-form'
import Avatar from '../../component/Avatar'
import FormField from '../../component/FormField'
import type { FieldValue } from '../../component/FormField'
import MockForm from '../../component/MockForm'
import Facebook from '../../assets/facebook.svg?react'
import Github from '../../assets/github.svg?react'
import Twitter from '../../assets/twitter.svg?react'
import Dribbble from '../../assets/dribble.svg?react'
import Setting from '../../assets/setting.svg?react'
import NotificationSettingsCard from './NotificationSettingsCard'

const general: FieldValue[] = [
  { name: 'firstName', label: 'First Name', value: 'Thomas' }, { name: 'birthday', label: 'Birthday', value: '1995-04-12', type: 'date' },
  { name: 'country', label: 'Country', value: 'United States', options: ['United States', 'United Kingdom', 'Vietnam'] }, { name: 'phone', label: 'Phone Number', value: '+1 123 456 789', type: 'tel' },
  { name: 'lastName', label: 'Last Name', value: 'Lean' }, { name: 'address', label: 'Address', value: '92 Miles Drive' },
  { name: 'organization', label: 'Organization', value: 'Themesberg' }, { name: 'region', label: 'Country / Region', value: 'California' },
  { name: 'email', label: 'Email', value: 'name@example.com', type: 'email' }, { name: 'postalCode', label: 'ZIP / Postal code', value: '07103' },
  { name: 'department', label: 'Department', value: 'Marketing' }, { name: 'city', label: 'City', value: 'San Francisco' },
]

const alerts = [
  { label: 'Company News', description: 'Announcements and company news.' },
  { label: 'Account Activity', description: 'Updates about activity on your account.', enabled: true },
  { label: 'Meetups Near You', description: 'Get notified about meetups in your area.', enabled: true },
  { label: 'New Messages', description: 'Notifications about new messages.' },
]

const emails = [
  { label: 'Rating reminders', description: 'Get a reminder to rate an item you purchased.', enabled: true },
  { label: 'Item update notifications', description: 'Updates to items you purchased.', enabled: true },
  { label: 'Item comment notifications', description: 'Comments on your items.', enabled: true },
  { label: 'Buyer review notifications', description: 'Reviews of your products.' },
]

const socialAccounts = [{ label: 'Facebook', Icon: Facebook }, { label: 'Twitter', Icon: Twitter }, { label: 'GitHub', Icon: Github }, { label: 'Dribbble', Icon: Dribbble }]
const otherAccounts = ['Bonnie Green', 'Jese Leos', 'Robert Brown']
const devices = [
  { id: 'macbook-pro', browser: 'Chrome on Macintosh', device: 'Macbook Pro', location: 'New York, SUA', lastAccessed: '21.04.2021' },
  { id: 'dell-xps', browser: 'Chrome on Windows', device: 'Dell XPS 15', location: 'San Francisco, SUA', lastAccessed: '20.04.2021' },
  { id: 'hp-xps', browser: 'Opera on Windows', device: 'HP XPS 15', location: 'Rome, Italy', lastAccessed: '01.04.2021' },
  { id: 'samsung-s21', browser: 'Chrome on Android', device: 'Samsung S21', location: 'London, UK', lastAccessed: '09.03.2021' },
]

export default function Settings() {
  const [connected, setConnected] = useState(['Facebook', 'Twitter', ...otherAccounts])
  const [recentDevices, setRecentDevices] = useState(devices)
  const [editingDevice, setEditingDevice] = useState<string>()
  const [photoInfo, setPhotoInfo] = useState(false)
  const preferences = useForm({ defaultValues: { language: 'English (US)', timeZone: 'GMT−05:00 Eastern Time' } })
  const deviceFormId = useId()
  const deviceForm = useForm<{ device: string; location: string }>({ defaultValues: { device: '', location: '' } })
  const [deviceName, deviceLocation] = useWatch({ control: deviceForm.control, name: ['device', 'location'] })

  function toggleConnection(label: string) {
    setConnected(current => current.includes(label) ? current.filter(name => name !== label) : [...current, label])
  }

  return <div className="space-y-4 p-3 tablet:p-5">
    <h1 className="sr-only">Settings</h1>
    <div className="grid gap-4 desktop:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)]">
      <div className="min-w-0 space-y-4">
        <section className="dashboard-card flex flex-wrap items-center gap-3" aria-label="Profile picture">
          <Avatar className="size-17 rounded-card tablet:size-20" />
          <div><h2 className="section-title">Thomas Lean</h2><p className="mb-1 text-label text-text-muted">Senior Software Engineer</p>
            <button className="btn-primary" type="button" aria-expanded={photoInfo} onClick={() => setPhotoInfo(!photoInfo)}><Setting aria-hidden="true" className="size-4" />Change picture</button></div>
          {photoInfo && <p className="w-full text-label text-text-muted">This preview uses the demo profile picture.</p>}
        </section>
        <section className="dashboard-card space-y-3">
          <h2 className="section-title">Language &amp; Time</h2>
          <FormProvider {...preferences}>
            <FormField name="language" label="Select language" options={['English (US)', 'Vietnamese', 'French']} />
            <FormField name="timeZone" label="Time zone" options={['GMT−05:00 Eastern Time', 'GMT+00:00 UTC', 'GMT+07:00 Indochina Time']} />
          </FormProvider>
        </section>
        <section className="dashboard-card">
          <h2 className="section-title">Social accounts</h2>
          <ul className="mt-2 divide-y divide-border">{socialAccounts.map(({ label, Icon }) => <li key={label} className="flex flex-wrap items-center gap-2 py-2">
            <Icon aria-hidden="true" className="size-4" /><span className="flex-1 font-medium">{label} account</span>
            <button type="button" className={connected.includes(label) ? 'btn-outline' : 'btn-primary'} onClick={() => toggleConnection(label)}>{connected.includes(label) ? 'Disconnect' : 'Connect'}</button>
          </li>)}</ul>
        </section>
        <section className="dashboard-card">
          <h2 className="section-title">Another accounts</h2>
          <ul className="mt-2 divide-y divide-border">{otherAccounts.map(label => <li key={label} className="flex flex-wrap items-center gap-2 py-2">
            <Avatar /><span className="flex-1 font-medium">{label}</span>
            <button type="button" className="btn-outline" onClick={() => toggleConnection(label)}>{connected.includes(label) ? 'Disconnect' : 'Connect'}</button>
          </li>)}</ul>
        </section>
      </div>
      <div className="min-w-0 space-y-4">
        <section className="dashboard-card">
          <h2 className="section-title mb-4">General information</h2>
          <MockForm><div className="grid gap-3 tablet:grid-cols-2">{general.map(field => <FormField key={field.name} {...field} />)}</div></MockForm>
        </section>
        <section className="dashboard-card">
          <h2 className="section-title mb-4">Password information</h2>
          <MockForm><div className="grid gap-3 tablet:grid-cols-2">
            <FormField name="currentPassword" label="Current password" type="password" autoComplete="current-password" placeholder="Enter current password" />
            <FormField name="newPassword" label="New password" type="password" autoComplete="new-password" placeholder="Enter new password" />
            <FormField name="confirmPassword" label="Confirm new password" type="password" autoComplete="new-password" placeholder="Re-enter new password" />
            <div className="text-label text-text-muted"><p className="font-semibold text-text-primary">Password requirements</p><p className="mt-1">Use at least 8 characters, including a number and a special character.</p></div>
          </div></MockForm>
        </section>
      </div>
    </div>
    <div className="grid gap-4 desktop:grid-cols-2">
      <NotificationSettingsCard title="Alerts & Notifications" subtitle="Manage notifications for your account." items={alerts} />
      <NotificationSettingsCard title="Email Settings" subtitle="Manage your email notifications." items={emails} />
    </div>
    <section className="dashboard-card">
      <h2 className="section-title">Recent Devices</h2><p className="mb-3 mt-1 text-label text-text-muted">This is a list of devices that have logged into your account.</p>
      <div tabIndex={0} aria-label="Recent devices" role="region" className="relative overflow-x-auto rounded-control">
        <table className="data-table min-w-[36rem]">
          <thead><tr>{['Browser', 'Device', 'Location', 'Last Accessed', ''].map(label => <th key={label} scope="col">{label || <span className="sr-only">Action</span>}</th>)}</tr></thead>
          <tbody>{recentDevices.map(device => {
            const editing = editingDevice === device.id
            return <tr key={device.id}>
              <td className="font-medium">{device.browser}</td>
              <td className="text-text-muted">{editing ? <input aria-label="Device name" className="field" form={deviceFormId}
                {...deviceForm.register('device', { validate: value => Boolean(value.trim()) })} /> : device.device}</td>
              <td className="text-text-muted">{editing ? <input aria-label="Device location" className="field" form={deviceFormId}
                {...deviceForm.register('location', { validate: value => Boolean(value.trim()) })} /> : device.location}</td>
              <td className="whitespace-nowrap text-text-muted">{device.lastAccessed}</td>
              <td className="text-right">{editing ? <form id={deviceFormId} className="flex justify-end gap-2" onSubmit={deviceForm.handleSubmit(values => {
                setRecentDevices(current => current.map(item => item.id === device.id
                  ? { ...item, device: values.device.trim(), location: values.location.trim() } : item))
                setEditingDevice(undefined)
              })}>
                <button type="submit" className="font-semibold text-primary hover:underline" disabled={!deviceName.trim() || !deviceLocation.trim()}>Save</button>
                <button type="button" className="text-text-muted hover:underline" onClick={() => setEditingDevice(undefined)}>Cancel</button>
              </form> : <button type="button" className="font-semibold text-primary hover:underline" aria-label={`Edit ${device.device}`} onClick={() => {
                deviceForm.reset({ device: device.device, location: device.location })
                setEditingDevice(device.id)
              }}>Edit</button>}</td>
            </tr>
          })}</tbody>
        </table>
      </div>
    </section>
  </div>
}
