import Edit from '../../assets/edit.svg?react'
import Grip from '../../assets/grip.svg?react'
import type { Product } from '../../type/product.type'
import type { useDraggable } from '@dnd-kit/core'

export type ProductItemProps = {
  product: Product
  checked: boolean
  onCheck: () => void
  onEdit: () => void
  drag: ReturnType<typeof useDraggable>
  draggable: boolean
}

const priceFormat = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 0 })

export function ProductCheckbox({ product, checked, onCheck }: ProductItemProps) {
  return <input type="checkbox" className="size-4 accent-primary" checked={checked} onChange={onCheck} aria-label={`Select ${product.name}`} />
}

export function ProductHandle({ drag, draggable, product }: ProductItemProps) {
  if (!draggable) return null
  return <button type="button" ref={drag.setActivatorNodeRef} {...drag.listeners} {...drag.attributes}
    aria-label={`Move ${product.name}`} className={`icon-btn size-5 touch-none ${drag.isDragging ? 'cursor-grabbing!' : 'cursor-grab!'}`}>
    <Grip aria-hidden="true" className="size-4" />
  </button>
}

export function ProductEdit({ onEdit, product }: ProductItemProps) {
  return <button type="button" className="btn-primary min-h-8 whitespace-nowrap py-1.5" onClick={onEdit} aria-label={`Edit ${product.name}`}>
    <Edit aria-hidden="true" className="size-4" />Edit item
  </button>
}

export function ProductName({ product }: { product: Product }) {
  return <><div className="font-semibold">{product.name}</div><div className="text-label text-text-muted">{product.subtitle}</div></>
}

export function ProductPrice({ product }: { product: Product }) {
  return <span className="font-semibold">{priceFormat.format(product.price)}</span>
}

export default function ProductRow(props: ProductItemProps) {
  const { product, checked, drag } = props
  return <tr ref={drag.setNodeRef} className={`border-b border-border [&>td]:px-2 [&>td]:py-1.5 ${checked ? 'bg-surface-subtle' : 'bg-surface hover:bg-page'} ${drag.isDragging ? 'opacity-40' : ''}`}>
    <td className="pl-3!"><div className="flex min-w-9 items-center"><ProductHandle {...props} /><ProductCheckbox {...props} /></div></td>
    <td className="wrap-anywhere"><ProductName product={product} /></td>
    <td>{product.technology}</td><td>{product.code}</td><td><ProductPrice product={product} /></td>
    <td className="pr-3! text-right"><ProductEdit {...props} /></td>
  </tr>
}
