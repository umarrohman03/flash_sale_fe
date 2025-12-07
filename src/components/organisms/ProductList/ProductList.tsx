import { Product } from '@types'
import { ProductCard } from '../ProductCard'
import { Spinner } from '@atoms/Spinner'
import './ProductList.css'

/**
 * ProductList Organism Component
 * Composes ProductCard organisms
 * UI Layer - Presentational component
 */
export interface ProductListProps {
  products: Product[]
  loading?: boolean
  onAddToCart?: (productId: string) => void
}

export function ProductList({ products, loading, onAddToCart }: ProductListProps) {
  if (loading) {
    return (
      <div className="product-list__loading">
        <Spinner size="large" />
      </div>
    )
  }

  if (products.length === 0) {
    return (
      <div className="product-list__empty">
        <p>No products found</p>
      </div>
    )
  }

  return (
    <div className="product-list">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} onAddToCart={onAddToCart} />
      ))}
    </div>
  )
}

