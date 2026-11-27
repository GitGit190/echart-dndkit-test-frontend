import { useRef, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { closestCenter, DndContext, DragOverlay, KeyboardSensor, MouseSensor, pointerWithin, TouchSensor, useSensor, useSensors } from '@dnd-kit/core'
import type { CollisionDetection, DragEndEvent, KeyboardCoordinateGetter } from '@dnd-kit/core'
import Warning from '../../assets/warning.svg?react'
import More from '../../assets/more.svg?react'
import Setting from '../../assets/setting.svg?react'
import Trash from '../../assets/trashcan.svg?react'
import Previous from '../../assets/left.svg?react'
import Next from '../../assets/right.svg?react'
import Search from '../../component/Search'
import { mockProducts } from '../../mock-data/products'
import type { Product, ProductFields } from '../../type/product.type'
import ProductFormModal from './ProductFormModal'
import ProductList from './ProductList'
import { ProductName, ProductPrice } from './ProductRow'

const PAGE_SIZE = 20
const toolbarIcon = 'icon-btn size-8 text-black hover:text-black'
type Slot = { index: number; nextId?: string; previousId?: string }

const detectSlot: CollisionDetection = args => args.pointerCoordinates ? pointerWithin(args) : closestCenter(args)

function moveProduct(products: Product[], id: string, { nextId, previousId }: Slot) {
  const moving = products.find(product => product.id === id)
  if (!moving) return products
  const remaining = products.filter(product => product.id !== id)
  const anchor = remaining.findIndex(product => product.id === (nextId ?? previousId))
  if (anchor < 0) return products
  const insertion = nextId ? anchor : anchor + 1
  return [...remaining.slice(0, insertion), moving, ...remaining.slice(insertion)]
}

export default function Products() {
  const [params, setParams] = useSearchParams()
  const query = params.get('query') ?? ''
  const [products, setProducts] = useState(mockProducts)
  const [checked, setChecked] = useState(new Set<string>())
  const [activeId, setActiveId] = useState<string>()
  const [modal, setModal] = useState<{ id?: string } | null>(null)
  const [infoOpen, setInfoOpen] = useState(false)
  const [notice, setNotice] = useState('')
  const nextId = useRef(mockProducts.length + 1)

  const keyword = query.trim().toLowerCase()
  const filtered = products.filter(product => [product.name, product.technology, product.code].some(value => value.toLowerCase().includes(keyword)))
  const lastPage = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE))
  const requestedPage = Number(params.get('page') ?? 1)
  const page = Number.isSafeInteger(requestedPage) ? Math.min(lastPage, Math.max(1, requestedPage)) : 1
  const pageStart = (page - 1) * PAGE_SIZE
  const visible = filtered.slice(pageStart, pageStart + PAGE_SIZE)
  const active = products.find(product => product.id === activeId)
  const selectedProduct = products.find(product => product.id === modal?.id)

  const keyboardCoordinates: KeyboardCoordinateGetter = (event, { active, context, currentCoordinates }) => {
    if (event.code !== 'ArrowUp' && event.code !== 'ArrowDown') return undefined
    event.preventDefault()
    const itemIndex = visible.findIndex(product => product.id === active)
    if (itemIndex < 0 || !context.collisionRect) return undefined
    const currentIndex = Number(context.over?.data.current?.index ?? itemIndex)
    const direction = event.code === 'ArrowUp' ? -1 : 1
    const slots = context.droppableContainers.getEnabled()
    let nextIndex = currentIndex + direction
    while (nextIndex === itemIndex || nextIndex === itemIndex + 1) nextIndex += direction
    const target = slots.find(slot => slot.data.current?.index === nextIndex)
    const rect = target && context.droppableRects.get(target.id)
    if (!rect) return undefined
    return { x: currentCoordinates.x, y: currentCoordinates.y + rect.top + rect.height / 2 - context.collisionRect.top - context.collisionRect.height / 2 }
  }
  const sensors = useSensors(
    useSensor(MouseSensor, { activationConstraint: { distance: 5 } }),
    useSensor(TouchSensor, { activationConstraint: { delay: 180, tolerance: 7 } }),
    useSensor(KeyboardSensor, { coordinateGetter: keyboardCoordinates }),
  )

  function drop({ active: dragged, over }: DragEndEvent) {
    setActiveId(undefined)
    const slot = over?.data.current as Slot | undefined
    if (!slot) return
    const id = String(dragged.id)
    const source = visible.findIndex(product => product.id === id)
    if (source < 0 || slot.index === source || slot.index === source + 1) return
    setProducts(current => moveProduct(current, id, slot))
  }

  function save(fields: ProductFields) {
    if (selectedProduct) {
      setProducts(current => current.map(product => product.id === selectedProduct.id ? { ...product, ...fields } : product))
      setNotice('Product updated.')
    } else {
      const number = nextId.current++
      setProducts(current => [{ ...fields, id: `product-${number}`, code: `#${194856 + (number - 1) * 137}`, subtitle: 'Html templates', technology: fields.category || '—' }, ...current])
      setNotice('Product added.')
    }
    setModal(null)
  }

  function remove(ids: Set<string>) {
    const survivingMatches = filtered.filter(product => !ids.has(product.id)).length
    const nextLastPage = Math.max(1, Math.ceil(survivingMatches / PAGE_SIZE))
    if (page > nextLastPage || requestedPage > nextLastPage) changePage(nextLastPage, true)
    setProducts(current => current.filter(product => !ids.has(product.id)))
    setChecked(current => new Set([...current].filter(id => !ids.has(id))))
    setNotice(ids.size === 1 ? 'Product deleted.' : 'Selected products deleted.')
    setModal(null)
  }

  function changePage(nextPage: number, replace = false) {
    const nextParams = new URLSearchParams(params)
    if (nextPage === 1) nextParams.delete('page')
    else nextParams.set('page', String(nextPage))
    setParams(nextParams, { replace })
    window.scrollTo({ top: 0 })
  }

  function toggleAll() {
    const selecting = visible.some(product => !checked.has(product.id))
    setChecked(current => {
      const next = new Set(current)
      for (const product of visible) {
        if (selecting) next.add(product.id)
        else next.delete(product.id)
      }
      return next
    })
  }

  return <div className="min-h-[calc(100dvh-var(--spacing-header))] min-w-0 bg-surface">
    <h1 className="sr-only">Products</h1>
    <div className="sticky top-[var(--app-header-height,var(--spacing-header))] z-15 flex flex-wrap items-center gap-x-2 gap-y-2 border-b border-border bg-surface px-3 py-2 tablet:px-4">
      <Search aria-label="Search products" placeholder="Search for users" value={query} disabled={!!activeId} className="w-full tablet:max-w-96 tablet:flex-1"
        onChange={event => {
          const value = event.currentTarget.value
          setParams(value ? { query: value } : {}, { replace: true })
          window.scrollTo({ top: 0 })
        }} />
      <div className="flex items-center">
        <button type="button" className={toolbarIcon} aria-label="Toggle current page selection" disabled={!visible.length || !!activeId} onClick={toggleAll}><Setting aria-hidden="true" className="size-4" /></button>
        <button type="button" className={`${toolbarIcon} disabled:opacity-100 disabled:hover:bg-transparent`} aria-label="Delete selected products" disabled={!checked.size || !!activeId} onClick={() => remove(checked)}><Trash aria-hidden="true" className="size-4" /></button>
        <button type="button" className={toolbarIcon} aria-label="About Products" aria-expanded={infoOpen} onClick={() => setInfoOpen(!infoOpen)}><Warning aria-hidden="true" className="size-4" /></button>
        <details className="relative">
          <summary aria-label="Product actions" className={`${toolbarIcon} cursor-pointer list-none [&::-webkit-details-marker]:hidden`}><More aria-hidden="true" className="size-4" /></summary>
          <div className="absolute left-0 z-20 mt-1 grid w-51 gap-1 rounded-control border border-border bg-surface p-2 shadow-card">
            <button type="button" className="btn-outline" disabled={!visible.length || !!activeId} onClick={toggleAll}>Toggle visible selection</button>
            <button type="button" className="btn-outline text-danger" disabled={!checked.size || !!activeId} onClick={() => remove(checked)}>Delete selected</button>
            <button type="button" className="btn-outline" onClick={() => setInfoOpen(!infoOpen)}>List information</button>
          </div>
        </details>
      </div>
      <button type="button" className="btn-primary ml-auto whitespace-nowrap" disabled={!!activeId} onClick={() => { setNotice(''); setModal({}) }}>+ Add product</button>
      <nav aria-label="Product pagination" className="ml-auto flex shrink-0 items-center gap-1 tablet:ml-0">
        <button type="button" className={toolbarIcon} aria-label="Previous page" disabled={page <= 1 || !!activeId} onClick={() => changePage(page - 1)}>
          <Previous aria-hidden="true" className="size-4" />
        </button>
        <button type="button" className={toolbarIcon} aria-label="Next page" disabled={page >= lastPage || !!activeId} onClick={() => changePage(page + 1)}>
          <Next aria-hidden="true" className="size-4" />
        </button>
        <span className="whitespace-nowrap text-label text-text-muted" aria-live="polite">
          {filtered.length ? `Show ${pageStart + 1}-${pageStart + visible.length}` : 'Show 0'}
        </span>
      </nav>
    </div>
    {infoOpen && <p className="border-b border-border bg-page px-4 py-2">Drag a product by its handle to change its position on this page.</p>}
    <p role="status" className={notice ? 'border-b border-border px-4 py-2 text-success' : 'sr-only'}>{notice}</p>
    <DndContext sensors={sensors} collisionDetection={detectSlot} onDragStart={({ active }) => setActiveId(String(active.id))} onDragCancel={() => setActiveId(undefined)} onDragEnd={drop}
      accessibility={{ announcements: {
        onDragStart: ({ active }) => `Picked up ${products.find(product => product.id === active.id)?.name ?? 'product'}.`,
        onDragOver: ({ over }) => over ? `Insertion slot ${Number(over.data.current?.index ?? 0) + 1}.` : 'Outside the list.',
        onDragEnd: ({ over }) => over ? 'Product dropped.' : 'Order unchanged.',
        onDragCancel: () => 'Drag cancelled.',
      } }}>
      <ProductList products={visible} checked={checked} dragging={!!activeId} onCheckAll={toggleAll}
        onCheck={id => setChecked(current => { const next = new Set(current); if (next.has(id)) next.delete(id); else next.add(id); return next })}
        onEdit={id => { if (!activeId) { setNotice(''); setModal({ id }) } }} />
      <DragOverlay dropAnimation={null}>{active && <div className="flex items-center gap-5 border-y border-primary bg-surface px-3 py-2">
        <div><ProductName product={active} /></div><ProductPrice product={active} />
      </div>}</DragOverlay>
    </DndContext>
    {modal && <ProductFormModal key={modal.id ?? 'new'} product={selectedProduct} onClose={() => setModal(null)} onSave={save}
      onDelete={() => { if (selectedProduct) remove(new Set([selectedProduct.id])) }} />}
  </div>
}
