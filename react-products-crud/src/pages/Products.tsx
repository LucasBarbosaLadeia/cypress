import { useState } from "react"
import ProductList from "../components/ProductList"
import ProductForm from "../components/ProductForm"
import type { Product } from "../types/Products"

function Products() {
  const [products, setProducts] = useState<Product[]>([
    {
      id: 1,
      name: "Camiseta",
      price: "49.90",
      category: "Vestuário",
    },
  ])
  const [editingProduct, setEditingProduct] = useState<Product | null>(null)
  const [showForm, setShowForm] = useState(false)

  const createProduct = () => {
    setEditingProduct(null)
    setShowForm(true)
  }

  const saveProduct = (product: Product) => {
    if (product.id) {
      setProducts(products.map(p => (p.id === product.id ? product : p)))
    } else {
      product.id = Date.now()
      setProducts([...products, product])
    }

    setShowForm(false)
  }

  const deleteProduct = (id?: number) => {
    setProducts(products.filter(p => p.id !== id))
  }

  const editProduct = (product: Product) => {
    setEditingProduct(product)
    setShowForm(true)
  }

  return (
    <div>
      <h1>Produtos</h1>

      {!showForm && (
        <>
          <button
            onClick={createProduct}
            data-testid="create-product-button"
          >
            Criar Produto
          </button>

          <ProductList
            products={products}
            onEdit={editProduct}
            onDelete={deleteProduct}
          />
        </>
      )}

      {showForm && (
        <ProductForm
          product={editingProduct}
          onSave={saveProduct}
          onCancel={() => setShowForm(false)}
        />
      )}
    </div>
  )
}

export default Products