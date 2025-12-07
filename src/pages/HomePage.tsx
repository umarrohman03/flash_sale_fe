import { useProducts } from '@hooks/useProducts'
import { ProductList } from '@organisms/ProductList'
import { SearchBar } from '@molecules/SearchBar'
import { Button } from '@atoms/Button'
import './HomePage.css'

/**
 * HomePage - Page Component
 * Combines organisms, molecules, and atoms
 * Logic + UI integration layer
 */
export function HomePage() {
  const { products, loading, updateParams, params } = useProducts({ page: 1, limit: 8 })

  const handleSearch = (query: string) => {
    updateParams({ search: query, page: 1 })
  }

  const handleAddToCart = (productId: string) => {
    // Logic for adding to cart would go here
    console.log('Add to cart:', productId)
  }

  return (
    <div className="home-page">
      <section className="home-page__hero">
        <h1 className="home-page__title">Flash Sale</h1>
        <p className="home-page__subtitle">Get the best deals on your favorite products</p>
        <SearchBar onSearch={handleSearch} placeholder="Search products..." />
      </section>

      <section className="home-page__products">
        <div className="home-page__section-header">
          <h2>Featured Products</h2>
          <Button variant="outline" onClick={() => updateParams({ page: params.page! + 1 })}>
            Load More
          </Button>
        </div>
        <ProductList products={products} loading={loading} onAddToCart={handleAddToCart} />
      </section>
    </div>
  )
}

