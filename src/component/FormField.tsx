import type { HTMLInputTypeAttribute } from 'react'

export type FieldValue = {
  label: string
  value?: string
  type?: HTMLInputTypeAttribute
  placeholder?: string
  options?: string[]
  multiline?: boolean
  autoComplete?: string
}

export default function FormField({ label, value, type = 'text', placeholder, options, multiline, autoComplete }: FieldValue) {
  const className = 'field font-normal'
  return <label className="block min-w-0 space-y-1.5 font-medium">
    <span>{label}</span>
    {options ? <select className={className} defaultValue={value}>{options.map(option => <option key={option}>{option}</option>)}</select>
      : multiline ? <textarea className={`${className} resize-y`} rows={5} defaultValue={value} placeholder={placeholder} />
        : <input className={className} type={type} defaultValue={value} placeholder={placeholder} autoComplete={autoComplete} />}
  </label>
}
