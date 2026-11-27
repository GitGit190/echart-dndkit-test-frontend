import MenuIcon from '../assets/menu.svg?react'

export default function Menu({ open, onClick }: { open: boolean; onClick: () => void }) {
  return <button type="button" className="icon-btn" aria-label="Toggle navigation" aria-expanded={open} onClick={onClick}>
    <MenuIcon aria-hidden="true" className="size-5" />
  </button>
}
