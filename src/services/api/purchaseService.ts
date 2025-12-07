import { apiClient } from './client'
import { PurchaseAttemptResponse } from '../../types/auth'
import { FlashSaleStatus } from '../../types/flashSale'
import { OrderStatusResponse } from '../../types/order'
import { ApiResponse } from '../../types'

/**
 * Purchase Service - Data Layer
 * Handles all purchase-related API calls
 * Follows Single Responsibility Principle
 * 
 * Note: Backend returns flat structure: { success: boolean, message: string }
 * Not wrapped in ApiResponse format
 */
export class PurchaseService {
  private readonly basePath = '/flash-sale'

  async attemptPurchase(saleId: number): Promise<PurchaseAttemptResponse> {
    try {
      console.log('PurchaseService: Attempting purchase for saleId:', saleId)
      // Backend returns: { success: boolean, message: string }
      const response = await apiClient.post<PurchaseAttemptResponse>(
        `${this.basePath}/attempt/${saleId}`,
        {}
      )
      console.log('PurchaseService: Purchase response:', response)
      return response
    } catch (error) {
      console.error('PurchaseService: Purchase error:', error)
      throw error
    }
  }

  async getStatus(): Promise<FlashSaleStatus> {
    try {
      console.log('PurchaseService: Fetching flash sale status')
      // Backend returns: { success: true, data: FlashSaleStatus }
      const response = await apiClient.get<ApiResponse<FlashSaleStatus>>(
        `${this.basePath}/status`
      )
      console.log('PurchaseService: Status response:', response)
      
      if (response.success && response.data) {
        return response.data
      }
      
      throw new Error('Failed to get flash sale status')
    } catch (error) {
      console.error('PurchaseService: Status error:', error)
      throw error
    }
  }

  async getOrderStatus(productId: number): Promise<OrderStatusResponse> {
    try {
      console.log('PurchaseService: Fetching order status for productId:', productId)
      // Backend returns: { success: true, data: { productId: number, userId: string, status: string } }
      const response = await apiClient.get<OrderStatusResponse>(
        `/orders/status/${productId}`
      )
      console.log('PurchaseService: Order status response:', response)
      return response
    } catch (error) {
      console.error('PurchaseService: Order status error:', error)
      throw error
    }
  }
}

// Export singleton instance
export const purchaseService = new PurchaseService()

