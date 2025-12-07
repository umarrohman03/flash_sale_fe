import { apiClient } from './client'
import { ApiResponse } from '../../types'
import { LoginRequest, LoginResponse, RegisterRequest, RegisterResponse } from '../../types/auth'

/**
 * Auth Service - Data Layer
 * Handles all authentication-related API calls
 * Follows Single Responsibility Principle
 */
export class AuthService {
  private readonly basePath = '/auth'

  async login(credentials: LoginRequest): Promise<ApiResponse<LoginResponse>> {
    try {
      const response = await apiClient.post<ApiResponse<LoginResponse>>(
        `${this.basePath}/login`,
        credentials
      )
      console.log('AuthService login response:', response)
      return response
    } catch (error) {
      console.error('AuthService login error:', error)
      throw error
    }
  }

  async register(credentials: RegisterRequest): Promise<ApiResponse<RegisterResponse>> {
    try {
      const response = await apiClient.post<ApiResponse<RegisterResponse>>(
        `${this.basePath}/register`,
        credentials
      )
      console.log('AuthService register response:', response)
      return response
    } catch (error) {
      console.error('AuthService register error:', error)
      throw error
    }
  }

  logout(): void {
    localStorage.removeItem('authToken')
    localStorage.removeItem('userInfo')
  }

  getToken(): string | null {
    return localStorage.getItem('authToken')
  }

  setToken(token: string): void {
    localStorage.setItem('authToken', token)
  }

  getUserInfo(): { userId: string; username: string; email?: string } | null {
    const userInfo = localStorage.getItem('userInfo')
    return userInfo ? JSON.parse(userInfo) : null
  }

  setUserInfo(userInfo: { userId: string; username: string; email?: string }): void {
    localStorage.setItem('userInfo', JSON.stringify(userInfo))
  }

  isAuthenticated(): boolean {
    return !!this.getToken()
  }
}

// Export singleton instance
export const authService = new AuthService()

