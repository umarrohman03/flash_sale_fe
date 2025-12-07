import axios, { AxiosInstance, AxiosError, AxiosRequestConfig } from 'axios'
import { ApiError } from '@types'

/**
 * API Client - Data Layer
 * Handles all HTTP communication following Single Responsibility Principle
 */
class ApiClient {
  private client: AxiosInstance

  constructor(baseURL: string = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000/api') {
    this.client = axios.create({
      baseURL,
      timeout: 10000,
      headers: {
        'Content-Type': 'application/json',
      },
    })

    this.setupInterceptors()
  }

  private setupInterceptors(): void {
    // Request interceptor
    this.client.interceptors.request.use(
      (config) => {
        // Add auth token if available
        const token = localStorage.getItem('authToken')
        if (token) {
          config.headers.Authorization = `Bearer ${token}`
          console.log('API Client: Added Authorization header with token')
        } else {
          console.warn('API Client: No auth token found in localStorage')
        }
        return config
      },
      (error) => Promise.reject(error)
    )

    // Response interceptor
    this.client.interceptors.response.use(
      (response) => response,
      (error: AxiosError) => {
        const apiError: ApiError = {
          message: error.message || 'An unexpected error occurred',
          code: error.code,
        }

        if (error.response) {
          const responseData = error.response.data as any
          
          // Include HTTP status code
          apiError.status = error.response.status
          
          // Extract error message from various possible response formats
          if (responseData?.message) {
            apiError.message = responseData.message
          } else if (responseData?.error) {
            apiError.message = responseData.error
          } else if (typeof responseData === 'string') {
            apiError.message = responseData
          }
          
          // Extract validation errors if present
          if (responseData?.errors) {
            apiError.errors = responseData.errors
          }
        } else if (error.request) {
          // Network error - no response received
          apiError.message = 'Network error. Please check your connection.'
        }

        return Promise.reject(apiError)
      }
    )
  }

  async get<T>(url: string, config?: AxiosRequestConfig): Promise<T> {
    const response = await this.client.get<T>(url, config)
    return response.data
  }

  async post<T>(url: string, data?: unknown, config?: AxiosRequestConfig): Promise<T> {
    const response = await this.client.post<T>(url, data, config)
    return response.data
  }

  async put<T>(url: string, data?: unknown, config?: AxiosRequestConfig): Promise<T> {
    const response = await this.client.put<T>(url, data, config)
    return response.data
  }

  async patch<T>(url: string, data?: unknown, config?: AxiosRequestConfig): Promise<T> {
    const response = await this.client.patch<T>(url, data, config)
    return response.data
  }

  async delete<T>(url: string, config?: AxiosRequestConfig): Promise<T> {
    const response = await this.client.delete<T>(url, config)
    return response.data
  }
}

// Singleton instance - following Dependency Inversion Principle
export const apiClient = new ApiClient()

