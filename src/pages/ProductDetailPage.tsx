import { useParams, useNavigate } from 'react-router-dom'
import { useProduct } from '@hooks/useProduct'
import { Card } from '@atoms/Card'
import { Button } from '@atoms/Button'
import { Spinner } from '@atoms/Spinner'
import './ProductDetailPage.css'

/**
 * ProductDetailPage - Page Component
 * Logic + UI integration layer
 */
export function ProductDetailPage() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const { product, loading, error } = useProduct(id || '')

  if (loading) {
    return (
      <div className="product-detail-page__loading">
        <Spinner size="large" />
      </div>
    )
  }

  if (error || !product) {
    return (
      <div className="product-detail-page__error">
        <p>{error?.message || 'Product not found'}</p>
        <Button onClick={() => navigate('/products')}>Back to Products</Button>
      </div>
    )
  }

  const discount = Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
  const isOutOfStock = product.stock === 0

  const handleAddToCart = () => {
    if (!isOutOfStock) {
      console.log('Add to cart:', product.id)
    }
  }

  return (
    <div className="product-detail-page">
      <Button variant="outline" onClick={() => navigate(-1)} className="product-detail-page__back">
        ← Back
      </Button>
      <div className="product-detail-page__content">
        <div className="product-detail-page__image-section">
          <img src={product.imageUrl} alt={product.name} className="product-detail-page__image" />
          {discount > 0 && (
            <span className="product-detail-page__discount-badge">-{discount}% OFF</span>
          )}
        </div>
        <Card className="product-detail-page__info" padding="large">
          <h1 className="product-detail-page__title">{product.name}</h1>
          <p className="product-detail-page__description">{product.description}</p>
          <div className="product-detail-page__pricing">
            <span className="product-detail-page__price">${product.price.toFixed(2)}</span>
            {product.originalPrice > product.price && (
              <span className="product-detail-page__original-price">${product.originalPrice.toFixed(2)}</span>
            )}
          </div>
          <div className="product-detail-page__meta">
            <div className="product-detail-page__meta-item">
              <span className="product-detail-page__meta-label">Category:</span>
              <span className="product-detail-page__meta-value">{product.category}</span>
            </div>
            <div className="product-detail-page__meta-item">
              <span className="product-detail-page__meta-label">Stock:</span>
              <span className={`product-detail-page__meta-value ${isOutOfStock ? 'product-detail-page__meta-value--out' : ''}`}>
                {isOutOfStock ? 'Out of Stock' : `${product.stock} available`}
              </span>
            </div>
          </div>
          <Button
            variant="primary"
            size="large"
            fullWidth
            disabled={isOutOfStock}
            onClick={handleAddToCart}
            className="product-detail-page__add-button"
          >
            {isOutOfStock ? 'Out of Stock' : 'Add to Cart'}
          </Button>
        </Card>
      </div>
    </div>
  )
}

