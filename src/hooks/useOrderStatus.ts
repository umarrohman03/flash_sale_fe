import { useState, useEffect, useCallback, useRef } from 'react'
import { purchaseService } from '@services/api/purchaseService'
import { OrderStatusData } from '../types/order'
import { ApiError } from '../types'

/**
 * Custom Hook - Logic Layer
 * Manages order status data fetching with auto-refresh
 * Follows Single Responsibility Principle
 * Auto-refreshes only when:
 * - productId is available
 * - Order status is not SUCCESS
 * - Response data is not empty (order exists) OR shouldKeepCheckingRef is true (after purchase attempt)
 */
export function useOrderStatus(productId: number | null) {
  const [orderStatus, setOrderStatus] = useState<OrderStatusData | null>(null)
  const [loading, setLoading] = useState<boolean>(false)
  const [error, setError] = useState<ApiError | null>(null)
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null)
  const shouldKeepCheckingRef = useRef<boolean>(false) // Flag to keep checking even if order is null

  const fetchOrderStatus = useCallback(async () => {
    if (!productId) {
      setOrderStatus(null)
      return
    }

    setLoading(true)
    setError(null)
    try {
      const response = await purchaseService.getOrderStatus(productId)
      
      if (response.success && response.data) {
        setOrderStatus(response.data)
        
        // Order found, clear the flag
        shouldKeepCheckingRef.current = false
        
        // If status is SUCCESS, stop auto-refreshing
        if (response.data.status.toUpperCase() === 'SUCCESS') {
          if (intervalRef.current) {
            clearInterval(intervalRef.current)
            intervalRef.current = null
          }
        }
      } else {
        // Response data is empty - no order found
        setOrderStatus(null)
        
        // Only stop auto-refreshing if we're not expecting an order (shouldKeepCheckingRef is false)
        // If shouldKeepCheckingRef is true, it means we just made a purchase attempt
        // and should keep checking until the order appears
        if (!shouldKeepCheckingRef.current) {
          if (intervalRef.current) {
            clearInterval(intervalRef.current)
            intervalRef.current = null
          }
        }
      }
    } catch (err) {
      const apiError = err as ApiError
      
      // If it's a 400 Bad Request, don't show error and stop auto-refreshing
      if (apiError.status === 400) {
        console.log('useOrderStatus: Bad request (400) - stopping auto-refresh and hiding error')
        setError(null) // Don't show error for bad requests
        setOrderStatus(null)
        
        // Stop auto-refreshing
        if (intervalRef.current) {
          clearInterval(intervalRef.current)
          intervalRef.current = null
        }
        shouldKeepCheckingRef.current = false
      } else {
        // For other errors, show them
        setError(apiError)
        console.error('useOrderStatus: Error fetching order status:', apiError)
      }
    } finally {
      setLoading(false)
    }
  }, [productId])

  useEffect(() => {
    if (!productId) {
      setOrderStatus(null)
      // Clear interval if productId is not available
      if (intervalRef.current) {
        clearInterval(intervalRef.current)
        intervalRef.current = null
      }
      return
    }

    // Fetch immediately
    fetchOrderStatus()
    
    // Clear any existing interval
    if (intervalRef.current) {
      clearInterval(intervalRef.current)
      intervalRef.current = null
    }
    
    // Auto-refresh every 10 seconds only if:
    // 1. productId is available
    // 2. Order status is not SUCCESS (checked in fetchOrderStatus)
    // 3. Response data is not empty (checked in fetchOrderStatus)
    intervalRef.current = setInterval(async () => {
      // Fetch latest status
      // The fetchOrderStatus function will check and stop interval if:
      // - Status is SUCCESS
      // - Response data is empty
      await fetchOrderStatus()
    }, 10000)

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current)
        intervalRef.current = null
      }
    }
  }, [fetchOrderStatus, productId])

  // Stop auto-refresh when order status becomes SUCCESS
  useEffect(() => {
    if (orderStatus && orderStatus.status.toUpperCase() === 'SUCCESS') {
      if (intervalRef.current) {
        clearInterval(intervalRef.current)
        intervalRef.current = null
      }
    }
  }, [orderStatus?.status])

  // Function to start checking for order (called after purchase attempt)
  const startChecking = useCallback(() => {
    if (!productId) {
      return
    }
    
    // Set flag to keep checking even if order is null initially
    shouldKeepCheckingRef.current = true
    
    // Clear any existing interval
    if (intervalRef.current) {
      clearInterval(intervalRef.current)
      intervalRef.current = null
    }
    
    // Fetch immediately
    fetchOrderStatus()
    
    // Start auto-refresh
    intervalRef.current = setInterval(async () => {
      await fetchOrderStatus()
    }, 10000)
  }, [fetchOrderStatus, productId])

  return {
    orderStatus,
    loading,
    error,
    refetch: fetchOrderStatus,
    startChecking,
  }
}

