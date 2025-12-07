import { useState, useCallback } from 'react'
import { purchaseService } from '@services/api/purchaseService'
import { ApiError } from '@types'

/**
 * Custom Hook - Logic Layer
 * Manages purchase attempts
 * Follows Single Responsibility Principle
 */
export function usePurchase() {
  const [loading, setLoading] = useState<boolean>(false)
  const [error, setError] = useState<ApiError | null>(null)
  const [lastResult, setLastResult] = useState<{ success: boolean; message: string } | null>(null)

  const attemptPurchase = useCallback(async (saleId: number) => {
    setLoading(true)
    setError(null)
    setLastResult(null)

    try {
      console.log('usePurchase: Attempting purchase for saleId:', saleId)
      const response = await purchaseService.attemptPurchase(saleId)
      console.log('usePurchase: Response received:', response)
      
      // Backend returns flat structure: { success: boolean, message: string }
      if (response && typeof response === 'object' && 'success' in response) {
        const result: { success: boolean; message: string } = {
          success: response.success,
          message: response.message || 'Purchase attempt processed',
        }
        
        console.log('usePurchase: Setting result:', result)
        setLastResult(result)
        return result
      }
      
      console.error('usePurchase: Unexpected response format:', response)
      throw new Error('Unexpected response format')
    } catch (err: any) {
      console.error('usePurchase: Error caught:', err)
      console.error('usePurchase: Error details:', {
        message: err?.message,
        response: err?.response?.data,
        status: err?.response?.status,
      })
      
      const apiError = err as ApiError
      
      // Extract error message from various sources
      let errorMessage = 'Failed to process purchase attempt'
      if (apiError.message) {
        errorMessage = apiError.message
      } else if (err?.response?.data?.message) {
        errorMessage = err.response.data.message
      } else if (err?.message) {
        errorMessage = err.message
      }
      
      const result = {
        success: false,
        message: errorMessage,
      }
      
      setError(apiError)
      setLastResult(result)
      console.log('usePurchase: Setting error result:', result)
      return result
    } finally {
      setLoading(false)
    }
  }, [])

  const reset = useCallback(() => {
    setError(null)
    setLastResult(null)
  }, [])

  return {
    attemptPurchase,
    loading,
    error,
    lastResult,
    reset,
  }
}

