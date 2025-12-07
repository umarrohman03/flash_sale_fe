import { useProducts } from '@hooks/useProducts'
import { ProductList } from '@organisms/ProductList'
import { SearchBar } from '@molecules/SearchBar'
import { Spinner } from '@atoms/Spinner'
import './ProductListPage.css'

/**
 * ProductListPage - Page Component
 * Logic + UI integration layer
 */
export function ProductListPage() {
  const { products, loading, error, updateParams } = useProducts({ page: 1, limit: 12 })

  const handleSearch = (query: string) => {
    updateParams({ search: query, page: 1 })
  }

  const handleAddToCart = (productId: string) => {
    console.log('Add to cart:', productId)
  }

  if (error) {
    return (
      <div className="product-list-page__error">
        <p>Error loading products: {error.message}</p>
      </div>
    )
  }

  return (
    <div className="product-list-page">
      <div className="product-list-page__header">
        <h1>All Products</h1>
        <SearchBar onSearch={handleSearch} placeholder="Search products..." />
      </div>
      {loading && products.length === 0 ? (
        <div className="product-list-page__loading">
          <Spinner size="large" />
        </div>
      ) : (
        <ProductList products={products} loading={loading} onAddToCart={handleAddToCart} />
      )}
    </div>
  )
}

