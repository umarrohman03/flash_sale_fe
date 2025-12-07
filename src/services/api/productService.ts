import { apiClient } from './client'
import { Product, ApiResponse } from '@types'
import { ProductQueryParams } from '@types/validation'

/**
 * Product Service - Data Layer
 * Handles all product-related API calls
 * Follows Single Responsibility Principle
 */
export class ProductService {
  private readonly basePath = '/products'

  async getAll(params?: ProductQueryParams): Promise<ApiResponse<Product[]>> {
    return apiClient.get<ApiResponse<Product[]>>(this.basePath, { params })
  }

  async getById(id: string): Promise<ApiResponse<Product>> {
    return apiClient.get<ApiResponse<Product>>(`${this.basePath}/${id}`)
  }

  async create(product: Omit<Product, 'id' | 'createdAt' | 'updatedAt'>): Promise<ApiResponse<Product>> {
    return apiClient.post<ApiResponse<Product>>(this.basePath, product)
  }

  async update(id: string, product: Partial<Product>): Promise<ApiResponse<Product>> {
    return apiClient.put<ApiResponse<Product>>(`${this.basePath}/${id}`, product)
  }

  async delete(id: string): Promise<ApiResponse<void>> {
    return apiClient.delete<ApiResponse<void>>(`${this.basePath}/${id}`)
  }
}

// Export singleton instance
export const productService = new ProductService()

