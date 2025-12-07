import { useState, useEffect, useCallback } from 'react'
import { productService } from '@services/api/productService'
import { Product } from '@types'
import { ProductQueryParams } from '@types/validation'
import { ApiError } from '@types'

/**
 * Custom Hook - Logic Layer
 * Manages product data fetching and state
 * Follows Single Responsibility and Separation of Concerns
 */
export function useProducts(initialParams?: ProductQueryParams) {
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState<boolean>(false)
  const [error, setError] = useState<ApiError | null>(null)
  const [params, setParams] = useState<ProductQueryParams>(initialParams || { page: 1, limit: 10 })

  const fetchProducts = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const response = await productService.getAll(params)
      if (response.success) {
        setProducts(response.data)
      }
    } catch (err) {
      setError(err as ApiError)
    } finally {
      setLoading(false)
    }
  }, [params])

  useEffect(() => {
    fetchProducts()
  }, [fetchProducts])

  const updateParams = useCallback((newParams: Partial<ProductQueryParams>) => {
    setParams((prev) => ({ ...prev, ...newParams }))
  }, [])

  const refetch = useCallback(() => {
    fetchProducts()
  }, [fetchProducts])

  return {
    products,
    loading,
    error,
    params,
    updateParams,
    refetch,
  }
}

