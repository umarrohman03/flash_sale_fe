export interface Order {
  id: number
  userId: string
  productId: string
  saleId: number
  status: 'SUCCESS' | 'PENDING' | 'FAILED' | string
  attemptId: string
  createdAt: string
  updatedAt: string
}

export interface OrderStatusData {
  productId: number
  userId: string
  status: 'SUCCESS' | 'PENDING' | 'FAILED' | string
}

export interface OrderStatusResponse {
  success: boolean
  data: OrderStatusData
}

