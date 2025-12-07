import { useState, useEffect, useCallback } from 'react'
import { purchaseService } from '@services/api/purchaseService'
import { FlashSaleStatus } from '../types/flashSale'
import { ApiError } from '../types'

/**
 * Custom Hook - Logic Layer
 * Manages flash sale status data fetching
 * Follows Single Responsibility Principle
 */
export function useFlashSaleStatus() {
  const [status, setStatus] = useState<FlashSaleStatus | null>(null)
  const [loading, setLoading] = useState<boolean>(false)
  const [error, setError] = useState<ApiError | null>(null)

  const fetchStatus = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const statusData = await purchaseService.getStatus()
      setStatus(statusData)
    } catch (err) {
      const apiError = err as ApiError
      setError(apiError)
      console.error('useFlashSaleStatus: Error fetching status:', apiError)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    // Fetch status once when component mounts
    fetchStatus()
  }, [fetchStatus])

  return {
    status,
    loading,
    error,
    refetch: fetchStatus,
  }
}

