import { useEffect, useRef, useState } from 'react'
import Trash from '../../assets/trashcan.svg?react'
import UploadImage from '../../assets/upload-image.svg?react'
import { sharedProductDetails, sharedProductImages } from '../../mock-data/products'
import type { Product, ProductFields } from '../../type/product.type'

type Props = {
  product?: Product
  onClose: () => void
  onSave: (fields: ProductFields) => void
  onDelete: () => void
}

export default function ProductFormModal({ product, onClose, onSave, onDelete }: Props) {
  const dialog = useRef<HTMLDialogElement>(null)
  const [photos, setPhotos] = useState(sharedProductImages)
  useEffect(() => {
    const element = dialog.current
    const opener = document.activeElement
    element?.showModal()
    return () => {
      if (element?.open) element.close()
      if (opener instanceof HTMLElement && opener.isConnected) opener.focus()
    }
  }, [])

  const fields = [
    { label: 'Product Name', name: 'name', value: product?.name },
    { label: 'Category', name: 'category', value: product?.category },
    { label: 'Brand', name: 'brand', value: product?.brand },
    { label: 'Price', name: 'price', value: product?.price },
  ]

  return <dialog ref={dialog} aria-labelledby="product-dialog-title" onCancel={event => { event.preventDefault(); onClose() }}
    onClick={event => { if (event.target === event.currentTarget) onClose() }}
    className="m-auto max-h-[95dvh] w-[calc(100%-1rem)] max-w-[45rem] overflow-hidden rounded-dialog bg-surface text-text-primary shadow-dialog backdrop:bg-overlay tablet:w-[calc(100%-3rem)]">
    <form className="flex max-h-[95dvh] flex-col" onSubmit={event => {
      event.preventDefault()
      const data = new FormData(event.currentTarget)
      const name = String(data.get('name')).trim()
      if (!name) return
      onSave({ name, category: String(data.get('category')).trim(), brand: String(data.get('brand')).trim(), price: Number(data.get('price')) })
    }}>
      <header className="flex shrink-0 items-center justify-between border-b border-border p-4">
        <h2 id="product-dialog-title" className="section-title">{product ? 'Edit Product' : 'Add product'}</h2>
        <button type="button" className="icon-btn text-2xl" aria-label="Close" onClick={onClose}>×</button>
      </header>
      <div className="min-h-0 space-y-4 overflow-y-auto px-4 py-4 tablet:px-5">
        <div className="grid gap-4 tablet:grid-cols-2">
          {fields.map(({ label, name, value }) => <label key={name} className="space-y-1.5 font-medium">
            <span>{label}</span><input className="field font-normal" name={name} defaultValue={value} required={name === 'name' || name === 'price'}
              type={name === 'price' ? 'number' : 'text'} min={name === 'price' ? 0 : undefined} step={name === 'price' ? '0.01' : undefined} />
          </label>)}
        </div>
        <label className="block space-y-1.5 font-medium"><span>Details</span><textarea readOnly rows={7} value={sharedProductDetails} className="field resize-y font-normal text-text-muted" /></label>
        <ul className="flex flex-wrap gap-3">{photos.map(photo => {
          const number = sharedProductImages.indexOf(photo) + 1
          return <li key={photo} className="w-24 tablet:w-28">
            <img src={photo} alt={`Product view ${number}`} className="aspect-[4/3] w-full object-contain" />
            <button type="button" className="icon-btn text-danger hover:text-danger" aria-label={`Remove photo ${number} from preview`}
              onClick={() => setPhotos(current => current.filter(item => item !== photo))}><Trash aria-hidden="true" className="size-4" /></button>
          </li>
        })}</ul>
        <div className="flex min-h-28 items-center justify-center gap-2 rounded-card border border-dashed border-border bg-page text-text-muted"><UploadImage aria-hidden="true" className="size-6" />Drop files to upload</div>
      </div>
      <footer className="flex shrink-0 flex-wrap gap-2 border-t border-border p-4">
        <button className="btn-primary" type="submit">Save</button>
        {product && <button className="btn-danger" type="button" onClick={onDelete}>× Delete product</button>}
      </footer>
    </form>
  </dialog>
}
