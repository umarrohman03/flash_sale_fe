// Domain types
export interface Product {
  id: string
  name: string
  description: string
  price: number
  originalPrice: number
  imageUrl: string
  stock: number
  category: string
  createdAt: string
  updatedAt: string
}

export interface User {
  id: string
  email: string
  name: string
  createdAt: string
}

export interface ApiResponse<T> {
  data: T
  message?: string
  success: boolean
}

export interface ApiError {
  message: string
  code?: string
  status?: number
  errors?: Record<string, string[]>
}

