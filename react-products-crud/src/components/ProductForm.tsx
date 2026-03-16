
import { useState } from "react"
import type { Product } from "../types/Products"

interface Props {
  product: Product | null
  onSave: (product: Product) => void
  onCancel: () => void
}

function ProductForm({ product, onSave, onCancel }: Props) {

  const [name, setName] = useState(product?.name ?? "")
  const [price, setPrice] = useState(product?.price ?? "")
  const [category, setCategory] = useState(product?.category ?? "")

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    onSave({
      id: product?.id,
      name,
      price,
      category
    })
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
        data-testid="product-name-input"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <input
        data-testid="product-price-input"
        value={price}
        onChange={(e) => setPrice(e.target.value)}
      />

      <input
        data-testid="product-category-input"
        value={category}
        onChange={(e) => setCategory(e.target.value)}
      />

      <button data-testid="save-product-button">
        Salvar
      </button>

      <button
        type="button"
        data-testid="cancel-product-button"
        onClick={onCancel}
      >
        Cancelar
      </button>
    </form>
  )
}

export default ProductForm