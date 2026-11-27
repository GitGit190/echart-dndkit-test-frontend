import { useState } from 'react'
import type { ReactNode } from 'react'
import { FormProvider, useForm } from 'react-hook-form'

export default function MockForm({ children, label = 'Update' }: { children: ReactNode; label?: string }) {
  const [updated, setUpdated] = useState(false)
  const form = useForm()
  
  return <FormProvider {...form}><form onChange={() => setUpdated(false)} onSubmit={form.handleSubmit(() => setUpdated(true))}>
    {children}
    <div className="mt-4 flex flex-wrap items-center gap-3">
      <button type="submit" className="btn-primary">{label}</button>
      <span role="status" className="text-label text-success">{updated ? 'Changes saved for this preview.' : ''}</span>
    </div>
  </form></FormProvider>
}
