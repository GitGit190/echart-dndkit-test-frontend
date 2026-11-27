import { useEffect, useRef, useState } from 'react'
import { useForm } from 'react-hook-form'
import { Link, useNavigate } from 'react-router-dom'
import Logo from '../../assets/logo.svg?react'
import Bell from '../../assets/notification.svg?react'
import SearchIcon from '../../assets/search.svg?react'
import Avatar from '../Avatar'
import Menu from '../Menu'
import Search from '../Search'

function HeaderSearch({ className, onSearch }: { className?: string; onSearch: (query: string) => void }) {
  const { register, handleSubmit } = useForm<{ query: string }>({ defaultValues: { query: '' } })
  return <form onSubmit={handleSubmit(({ query }) => onSearch(query.trim()))} className={className}>
    <Search {...register('query')} />
  </form>
}

export default function Header({ open, onMenu }: { open: boolean; onMenu: () => void }) {
  const navigate = useNavigate()
  const [searchOpen, setSearchOpen] = useState(false)
  const [notificationsOpen, setNotificationsOpen] = useState(false)
  const mobileSearch = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (searchOpen) mobileSearch.current?.querySelector('input')?.focus()
  }, [searchOpen])
  function submitSearch(query: string) {
    navigate({ pathname: '/products', search: query ? new URLSearchParams({ query }).toString() : '' })
    window.scrollTo({ top: 0 })
    setSearchOpen(false)
  }
  return (
    <header className="relative z-20 border-b border-border bg-surface">
      <div className="flex h-header items-center justify-between gap-3 px-4">
        <div className="flex min-w-0 items-center gap-2 tablet:gap-3">
          <Link to="/overview" aria-label="Overview" className="shrink-0"><Logo aria-hidden="true" className="size-8" /></Link>
          <Menu open={open} onClick={onMenu} />
          <HeaderSearch onSearch={submitSearch} className="hidden w-56 tablet:block desktop:w-96" />
        </div>
        <div className="flex items-center gap-1 tablet:gap-2">
          <button type="button" className="icon-btn tablet:hidden" aria-label="Toggle search" aria-expanded={searchOpen} onClick={() => setSearchOpen(!searchOpen)}>
            <SearchIcon aria-hidden="true" className="size-5" />
          </button>
          <div className="relative" onKeyDown={event => { if (event.key === 'Escape') setNotificationsOpen(false) }}>
            <button type="button" className="icon-btn" aria-label="Notifications" aria-expanded={notificationsOpen} onClick={() => setNotificationsOpen(!notificationsOpen)}>
              <Bell aria-hidden="true" className="size-5" />
            </button>
            {notificationsOpen && <div className="absolute right-0 top-full mt-2 w-52 rounded-control border border-border bg-surface p-3 shadow-card">No new notifications</div>}
          </div>
          <Link to="/profile" aria-label="Your profile"><Avatar /></Link>
        </div>
      </div>
      {searchOpen && <div ref={mobileSearch} className="px-4 pb-3 tablet:hidden" onKeyDown={event => { if (event.key === 'Escape') setSearchOpen(false) }}>
        <HeaderSearch onSearch={submitSearch} />
      </div>}
    </header>
  )
}
