import { Fragment } from 'react'
import { useDraggable, useDroppable } from '@dnd-kit/core'
import ProductRow from './ProductRow'
import type { Product } from '../../type/product.type'

type Props = {
  products: Product[]
  checked: Set<string>
  dragging: boolean
  onCheck: (id: string) => void
  onCheckAll: () => void
  onEdit: (id: string) => void
}

function ProductItem({ product, checked, onCheck, onEdit, draggable }: Omit<Props, 'products' | 'onCheckAll' | 'dragging'> & { product: Product; draggable: boolean }) {
  const drag = useDraggable({ id: product.id, disabled: !draggable })
  return <ProductRow product={product} drag={drag} draggable={draggable} checked={checked.has(product.id)} onCheck={() => onCheck(product.id)} onEdit={() => onEdit(product.id)} />
}

function DropSlot({ index, nextId, previousId, dragging }: { index: number; nextId?: string; previousId?: string; dragging: boolean }) {
  const { setNodeRef, isOver } = useDroppable({ id: nextId ? `before:${nextId}` : `after:${previousId}`, data: { index, nextId, previousId } })
  const placement = index === 0 ? 'top-0' : nextId ? 'top-0 -translate-y-1/2' : 'bottom-0'
  return <tr aria-hidden="true"><td colSpan={6} className="p-0"><div className="relative h-0">
    <div ref={setNodeRef} className={`pointer-events-none absolute inset-x-0 z-10 flex h-3 items-center ${placement}`}>
      {isOver && dragging && <span className="h-0.5 w-full rounded-full bg-primary" />}
    </div>
  </div></td></tr>
}

export default function ProductList({ products, checked, dragging, onCheck, onCheckAll, onEdit }: Props) {
  if (!products.length) return <p className="px-4 py-6 text-center text-text-muted">No products found.</p>
  const list = products.map((product, index) => <Fragment key={product.id}>
    {products.length > 1 && <DropSlot index={index} nextId={product.id} dragging={dragging} />}
    <ProductItem product={product} draggable={products.length > 1} {...{ checked, onCheck, onEdit }} />
  </Fragment>)
  const end = products.length > 1 && <DropSlot index={products.length} previousId={products.at(-1)?.id} dragging={dragging} />

  const allSelected = products.every(product => checked.has(product.id))
  const someSelected = products.some(product => checked.has(product.id))
  return <div tabIndex={0} role="region" aria-label="Product list" className="relative overflow-x-auto">
    <table className="w-full min-w-[42rem] table-fixed text-left" aria-label="Products">
      <colgroup><col className="w-14" /><col className="w-[22%]" /><col className="w-[24%]" /><col className="w-[17%]" /><col /><col className="w-30" /></colgroup>
      <thead className="bg-surface-subtle text-label uppercase text-text-muted"><tr>
        <th scope="col" className="py-2 pl-3"><input type="checkbox" aria-label="Select all visible products" checked={allSelected}
          ref={node => { if (node) node.indeterminate = someSelected && !allSelected }} onChange={onCheckAll} className="ml-5 size-4 align-middle accent-primary" /></th>
        {['Name', 'Technology', 'ID', 'Price'].map(label => <th scope="col" key={label} className="px-2 py-2">{label}</th>)}
        <th scope="col"><span className="sr-only">Actions</span></th>
      </tr></thead>
      <tbody>{list}{end}</tbody>
    </table>
  </div>
}
