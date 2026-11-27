import type { InputHTMLAttributes } from 'react'
import SearchIcon from '../assets/search.svg?react'

export default function Search({ className = '', ...props }: InputHTMLAttributes<HTMLInputElement>) {
  return <label className={`flex min-w-0 items-center gap-2 rounded-control border border-border bg-page px-3 py-2 text-text-muted focus-within:border-focus ${className}`}>
    <SearchIcon aria-hidden="true" className="size-4 shrink-0" />
    <input type="search" aria-label="Search" placeholder="Search" className="min-w-0 flex-1 bg-transparent text-body text-text-primary outline-none focus-visible:outline-none" {...props} />
  </label>
}
