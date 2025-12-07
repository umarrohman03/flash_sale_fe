export interface LoginRequest {
  username: string
  password: string
}

export interface LoginResponse {
  token: string
  userId: string
}

export interface AuthUser {
  userId: string
  username: string
  email?: string
}

export interface JwtPayload {
  userId: string
  username: string
  iat?: number
  exp?: number
}

export interface PurchaseAttemptRequest {
  saleId: number
}

export interface PurchaseAttemptResponse {
  success: boolean
  message: string
}

export interface RegisterRequest {
  username: string
  email: string
  password: string
  fullName?: string
}

export interface RegisterResponse {
  userId: string
  username: string
  email: string
  fullName?: string
}

