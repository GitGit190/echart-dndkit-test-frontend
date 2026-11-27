import { useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import Overview from '../../assets/overview.svg?react'
import Pages from '../../assets/pages.svg?react'
import Sales from '../../assets/sales.svg?react'
import Message from '../../assets/messages.svg?react'
import Auth from '../../assets/authentication.svg?react'
import Docs from '../../assets/docs.svg?react'
import Components from '../../assets/components.svg?react'
import Help from '../../assets/help.svg?react'
import Down from '../../assets/down.svg?react'
import Sliders from '../../assets/sliders.svg?react'
import World from '../../assets/world.svg?react'
import Setting from '../../assets/setting.svg?react'

const groups = [
  { label: 'Pages', Icon: Pages, links: [['Users', ''], ['Profile', '/profile'], ['Settings', '/settings'], ['Pricing', ''], ['Calendar', ''], ['Kanban', '']] },
  { label: 'Sales', Icon: Sales, links: [['Product List', '/products'], ['Billing', '/billing'], ['Invoice', '']] },
  { label: 'Authentication', Icon: Auth, links: [['Sign in', ''], ['Sign up', '']] },
]

const item = 'flex min-h-10 w-full items-center gap-3 rounded-control px-3 py-2 text-left font-semibold'
const linkItem = `${item} hover:bg-surface-hover aria-[current=page]:text-primary`
const topLevelLink = `${linkItem} aria-[current=page]:bg-nav-selected`
const subLink = `${linkItem} aria-[current=page]:bg-transparent`

export default function SideBar({ onNavigate }: { onNavigate: () => void }) {
  const { pathname } = useLocation()
  const [overrides, setOverrides] = useState<Record<string, boolean>>({})

  function renderGroup({ label, Icon, links }: typeof groups[number]) {
    const open = overrides[label] ?? links.some(([, href]) => href === pathname)
    return <div key={label}>
      <button type="button" aria-expanded={open} className={`${item} hover:bg-surface-hover ${open ? 'bg-nav-selected' : ''}`} onClick={() => setOverrides(values => ({ ...values, [label]: !open }))}>
        <Icon aria-hidden="true" className="size-4" />{label}<Down aria-hidden="true" className={`ml-auto size-4 ${open ? 'rotate-180' : ''}`} />
      </button>
      {open && <ul className="py-1 pl-7">{links.map(([text, href]) => <li key={text}>
        {href ? <NavLink to={href} onClick={onNavigate} className={subLink}>{text}</NavLink> : <span className={item}>{text}</span>}
      </li>)}</ul>}
    </div>
  }
  
  return <nav aria-label="Main navigation" className="flex h-full flex-col justify-between overflow-y-auto px-3 py-3">
    <div className="space-y-1">
      <NavLink to="/overview" onClick={onNavigate} className={topLevelLink}><Overview aria-hidden="true" className="size-4" />Overview</NavLink>
      {groups.slice(0, 2).map(renderGroup)}
      <div className={item}><Message aria-hidden="true" className="size-4" />Messages<span className="ml-auto rounded-full bg-danger-soft px-2 text-label text-danger">1</span></div>
      {renderGroup(groups[2])}
      <div className="my-3 border-t border-border" />
      {[[Docs, 'Docs'], [Components, 'Components'], [Help, 'Help']].map(([Icon, label]) => {
        const Symbol = Icon as typeof Docs
        return <div className={item} key={label as string}><Symbol aria-hidden="true" className="size-4" />{label as string}</div>
      })}
    </div>
    <div className="flex items-center justify-center gap-2 pt-6">
      <NavLink to="/settings" onClick={onNavigate} className="icon-btn" aria-label="Preferences"><Sliders aria-hidden="true" className="size-4" /></NavLink>
      <NavLink to="/settings" onClick={onNavigate} className="icon-btn" aria-label="Language"><World aria-hidden="true" className="size-4" /></NavLink>
      <NavLink to="/settings" onClick={onNavigate} className="icon-btn" aria-label="Settings"><Setting aria-hidden="true" className="size-4" /></NavLink>
    </div>
  </nav>
}
