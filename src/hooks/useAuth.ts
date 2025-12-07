import { useState, useEffect, useCallback } from 'react'
import { authService } from '@services/api/authService'
import { decodeJwt } from '@utils/jwt'
import { AuthUser } from '@types/auth'
import { ApiError } from '@types'

/**
 * Custom Hook - Logic Layer
 * Manages authentication state and operations
 * Follows Single Responsibility Principle
 */
export function useAuth() {
  const [user, setUser] = useState<AuthUser | null>(null)
  const [loading, setLoading] = useState<boolean>(true)
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false)

  useEffect(() => {
    // Check if user is already authenticated
    const token = authService.getToken()
    const storedUserInfo = authService.getUserInfo()

    if (token && storedUserInfo) {
      // Decode token to get username if not in stored info
      const decoded = decodeJwt(token)
      if (decoded) {
        setUser({
          userId: storedUserInfo.userId || decoded.userId,
          username: storedUserInfo.username || decoded.username,
          email: storedUserInfo.email,
        })
        setIsAuthenticated(true)
      }
    }

    setLoading(false)
  }, [])

  const login = useCallback(async (username: string, password: string) => {
    try {
      console.log('useAuth: Attempting login for username:', username)
      const response = await authService.login({ username, password })
      console.log('useAuth: Login response received:', response)
      console.log('useAuth: Response type:', typeof response)
      console.log('useAuth: Response keys:', response ? Object.keys(response) : 'null')
      
      // Check if response is successful and has data
      if (response && typeof response === 'object' && 'success' in response) {
        if (response.success && response.data) {
          const { token, userId } = response.data
          
          console.log('useAuth: Token received:', token ? 'Yes' : 'No')
          console.log('useAuth: UserId received:', userId)
          
          if (!token || !userId) {
            console.error('useAuth: Missing token or userId')
            return {
              success: false,
              error: 'Invalid response: missing token or userId',
            }
          }
          
          // Decode token to get username
          const decoded = decodeJwt(token)
          if (!decoded) {
            console.error('useAuth: Failed to decode token')
            return {
              success: false,
              error: 'Failed to decode authentication token',
            }
          }

          console.log('useAuth: Token decoded successfully, username:', decoded.username)

          // Store token and user info
          authService.setToken(token)
          
          const userInfo: AuthUser = {
            userId,
            username: decoded.username,
            // Email would need to come from a separate API call or be included in login response
            // For now, we'll use username as identifier
          }
          
          authService.setUserInfo(userInfo)
          setUser(userInfo)
          setIsAuthenticated(true)
          
          console.log('useAuth: Login successful, user set:', userInfo)
          return { success: true }
        } else {
          // Response exists but success is false
          const errorMsg = (response as any).message || 'Login failed'
          console.error('useAuth: Login failed:', errorMsg)
          return {
            success: false,
            error: errorMsg,
          }
        }
      }
      
      console.error('useAuth: Invalid response format:', response)
      return {
        success: false,
        error: 'Invalid response format from server',
      }
    } catch (error: any) {
      // Handle axios errors and other exceptions
      console.error('useAuth: Login exception caught:', error)
      console.error('useAuth: Error type:', error?.constructor?.name)
      console.error('useAuth: Error details:', {
        message: error?.message,
        response: error?.response?.data,
        status: error?.response?.status,
      })
      
      const apiError = error as ApiError
      
      // Extract error message
      let errorMessage = 'Login failed'
      if (apiError.message) {
        errorMessage = apiError.message
      } else if (error?.response?.data?.message) {
        errorMessage = error.response.data.message
      } else if (error?.message) {
        errorMessage = error.message
      }
      
      return {
        success: false,
        error: errorMessage,
      }
    }
  }, [])

  const register = useCallback(async (username: string, email: string, password: string, fullName?: string) => {
    try {
      console.log('useAuth: Attempting registration for username:', username)
      const response = await authService.register({ username, email, password, fullName })
      console.log('useAuth: Registration response received:', response)
      
      if (response && response.success && response.data) {
        // After successful registration, automatically log the user in
        // We need to call login here, but login is defined as a useCallback
        // So we'll manually perform the login logic
        try {
          const loginResponse = await authService.login({ username, password })
          if (loginResponse && loginResponse.success && loginResponse.data) {
            const { token, userId } = loginResponse.data
            const decoded = decodeJwt(token)
            if (decoded) {
              authService.setToken(token)
              const userInfo: AuthUser = {
                userId,
                username: decoded.username,
                email: response.data.email,
              }
              authService.setUserInfo(userInfo)
              setUser(userInfo)
              setIsAuthenticated(true)
              return { success: true }
            }
          }
        } catch (loginError) {
          console.error('useAuth: Auto-login after registration failed:', loginError)
          return {
            success: false,
            error: 'Registration successful but login failed. Please try logging in.',
          }
        }
      }
      
      return {
        success: false,
        error: 'Registration failed',
      }
    } catch (error: any) {
      console.error('useAuth: Registration exception caught:', error)
      
      const apiError = error as ApiError
      let errorMessage = 'Registration failed'
      if (apiError.message) {
        errorMessage = apiError.message
      } else if (error?.response?.data?.message) {
        errorMessage = error.response.data.message
      } else if (error?.message) {
        errorMessage = error.message
      }
      
      return {
        success: false,
        error: errorMessage,
      }
    }
  }, [])

  const logout = useCallback(() => {
    authService.logout()
    setUser(null)
    setIsAuthenticated(false)
  }, [])

  return {
    user,
    loading,
    isAuthenticated,
    login,
    register,
    logout,
  }
}

