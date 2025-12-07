export interface FlashSaleStatus {
  id: number
  status: 'upcoming' | 'active' | 'ended'
  startTime: string
  endTime: string
  currentTime: string
  productName: string
  productDescription: string
  productId?: number
}

