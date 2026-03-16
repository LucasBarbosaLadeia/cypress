import type { Product } from "../types/Products"

interface Props {
  products: Product[]
  onEdit: (product: Product) => void
  onDelete: (id?: number) => void
}

function ProductList({ products, onEdit, onDelete }: Props) {
  return (
    <table>
      <thead>
        <tr>
          <th>Nome</th>
          <th>Preço</th>
          <th>Categoria</th>
          <th>Ações</th>
        </tr>
      </thead>

      <tbody>
        {products.map((product) => (
          <tr key={product.id} data-testid="product-row">
            <td>{product.name}</td>
            <td>{product.price}</td>
            <td>{product.category}</td>

            <td>
              <button
                data-testid="edit-product-button"
                onClick={() => onEdit(product)}
              >
                Editar
              </button>

              <button
                data-testid="delete-product-button"
                onClick={() => onDelete(product.id)}
              >
                Excluir
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}

export default ProductList