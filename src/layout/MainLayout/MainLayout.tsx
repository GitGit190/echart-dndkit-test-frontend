import { Suspense, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import Header from '../../component/Header/Header'
import SideBar from '../../component/SideBar/SideBar'

export default function MainLayout() {
  const location = useLocation()
  const [desktopOpen, setDesktopOpen] = useState(true)
  const [desktop, setDesktop] = useState(() => window.matchMedia('(min-width: 64rem)').matches)
  const [drawerRoute, setDrawerRoute] = useState<string>()
  const drawerOpen = drawerRoute === location.key
  const drawer = useRef<HTMLDialogElement>(null)
  const header = useRef<HTMLDivElement>(null)

  useLayoutEffect(() => {
    const headerElement = header.current
    const layout = headerElement?.parentElement
    if (!headerElement || !layout) return

    const updateHeight = () => layout.style.setProperty('--app-header-height', `${headerElement.offsetHeight}px`)
    updateHeight()
    const observer = new ResizeObserver(updateHeight)
    observer.observe(headerElement)
    return () => observer.disconnect()
  }, [])
  useEffect(() => {
    const dialog = drawer.current
    if (drawerOpen && !dialog?.open) dialog?.showModal()
    if (!drawerOpen && dialog?.open) dialog.close()
  }, [drawerOpen])
  useEffect(() => {
    const media = window.matchMedia('(min-width: 64rem)')
    function closeOnDesktop() {
      setDesktop(media.matches)
      if (media.matches) setDrawerRoute(undefined)
    }
    media.addEventListener('change', closeOnDesktop)
    return () => media.removeEventListener('change', closeOnDesktop)
  }, [])

  function toggleMenu() {
    if (window.matchMedia('(min-width: 64rem)').matches) setDesktopOpen(open => !open)
    else setDrawerRoute(drawerOpen ? undefined : location.key)
  }

  return <div className="min-h-dvh">
    <div ref={header} className="sticky top-0 z-20"><Header open={desktop ? desktopOpen : drawerOpen} onMenu={toggleMenu} /></div>

    <div className="flex min-h-[calc(100dvh-var(--spacing-header))]">
      {desktopOpen && <aside className="sticky top-header hidden h-[calc(100dvh-var(--spacing-header))] w-sidebar shrink-0 border-r border-border bg-surface desktop:block">
        <SideBar key={location.pathname} onNavigate={() => {}} />
      </aside>}
      <main id="main-content" className="min-w-0 flex-1">
        <Suspense fallback={<p role="status" className="p-5 text-text-muted">Loading dashboard…</p>}><Outlet /></Suspense>
      </main>
    </div>
    
    <dialog ref={drawer} aria-label="Navigation" onClose={() => setDrawerRoute(undefined)} onClick={event => { if (event.target === event.currentTarget) setDrawerRoute(undefined) }}
      className="m-0 h-dvh max-h-none w-sidebar max-w-[85vw] bg-surface text-text-primary backdrop:bg-overlay">
      <div className="flex h-full flex-col">
        <button type="button" className="btn-outline m-3 self-end" onClick={() => setDrawerRoute(undefined)}>Close</button>
        <SideBar key={location.pathname} onNavigate={() => setDrawerRoute(undefined)} />
      </div>
    </dialog>
  </div>
}
