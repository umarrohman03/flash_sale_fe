import { useState, useEffect, useCallback } from 'react'
import { productService } from '@services/api/productService'
import { Product } from '@types'
import { ApiError } from '@types'

/**
 * Custom Hook - Logic Layer
 * Manages single product data fetching
 */
export function useProduct(id: string) {
  const [product, setProduct] = useState<Product | null>(null)
  const [loading, setLoading] = useState<boolean>(false)
  const [error, setError] = useState<ApiError | null>(null)

  const fetchProduct = useCallback(async () => {
    if (!id) return

    setLoading(true)
    setError(null)
    try {
      const response = await productService.getById(id)
      if (response.success) {
        setProduct(response.data)
      }
    } catch (err) {
      setError(err as ApiError)
    } finally {
      setLoading(false)
    }
  }, [id])

  useEffect(() => {
    fetchProduct()
  }, [fetchProduct])

  const refetch = useCallback(() => {
    fetchProduct()
  }, [fetchProduct])

  return {
    product,
    loading,
    error,
    refetch,
  }
}

