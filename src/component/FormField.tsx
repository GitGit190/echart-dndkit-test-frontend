import type { HTMLInputTypeAttribute } from 'react'
import { useFormContext } from 'react-hook-form'
import './FormField.css'

export type FieldValue = {
  name: string
  label: string
  value?: string
  type?: HTMLInputTypeAttribute
  placeholder?: string
  options?: string[]
  multiline?: boolean
  autoComplete?: string
}

export default function FormField({ name, label, value, type = 'text', placeholder, options, multiline, autoComplete }: FieldValue) {
  const { register } = useFormContext()
  const field = register(name)
  
  return <label className="block min-w-0 space-y-1.5 font-medium">
    <span>{label}</span>
    {options ? <select {...field} className="field form-field-control" defaultValue={value}>{options.map(option => <option key={option}>{option}</option>)}</select>
      : multiline ? <textarea {...field} className="field form-field-control" rows={5} defaultValue={value} placeholder={placeholder} />
        : <input {...field} className="field form-field-control" type={type} defaultValue={value} placeholder={placeholder} autoComplete={autoComplete} />}
  </label>
}
