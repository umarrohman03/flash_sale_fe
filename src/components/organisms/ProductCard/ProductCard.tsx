import { Link } from 'react-router-dom'
import { Product } from '@types'
import { Card } from '@atoms/Card'
import { Button } from '@atoms/Button'
import './ProductCard.css'

/**
 * ProductCard Organism Component
 * Combines multiple atoms and molecules
 * UI Layer - Presentational component
 */
export interface ProductCardProps {
  product: Product
  onAddToCart?: (productId: string) => void
}

export function ProductCard({ product, onAddToCart }: ProductCardProps) {
  const discount = Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
  const isOutOfStock = product.stock === 0

  return (
    <Card className="product-card">
      <Link to={`/products/${product.id}`} className="product-card__link">
        <div className="product-card__image-wrapper">
          <img src={product.imageUrl} alt={product.name} className="product-card__image" />
          {discount > 0 && (
            <span className="product-card__discount-badge">-{discount}%</span>
          )}
        </div>
        <div className="product-card__content">
          <h3 className="product-card__title">{product.name}</h3>
          <p className="product-card__description">{product.description}</p>
          <div className="product-card__pricing">
            <span className="product-card__price">${product.price.toFixed(2)}</span>
            {product.originalPrice > product.price && (
              <span className="product-card__original-price">${product.originalPrice.toFixed(2)}</span>
            )}
          </div>
          <div className="product-card__meta">
            <span className="product-card__category">{product.category}</span>
            <span className={`product-card__stock ${isOutOfStock ? 'product-card__stock--out' : ''}`}>
              {isOutOfStock ? 'Out of Stock' : `${product.stock} left`}
            </span>
          </div>
        </div>
      </Link>
      {onAddToCart && (
        <Button
          variant="primary"
          fullWidth
          disabled={isOutOfStock}
          onClick={() => onAddToCart(product.id)}
          className="product-card__button"
        >
          {isOutOfStock ? 'Out of Stock' : 'Add to Cart'}
        </Button>
      )}
    </Card>
  )
}

