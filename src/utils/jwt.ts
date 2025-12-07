/**
 * JWT Utility Functions
 * Decodes JWT token without verification (client-side only)
 * For production, tokens should be verified on the server
 */

export interface JwtPayload {
  userId: string
  username: string
  iat?: number
  exp?: number
}

/**
 * Decodes a JWT token and returns the payload
 * Note: This does not verify the signature - only decodes the payload
 */
export function decodeJwt(token: string): JwtPayload | null {
  try {
    const base64Url = token.split('.')[1]
    if (!base64Url) {
      return null
    }

    const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/')
    const jsonPayload = decodeURIComponent(
      atob(base64)
        .split('')
        .map((c) => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
        .join('')
    )

    return JSON.parse(jsonPayload) as JwtPayload
  } catch (error) {
    console.error('Error decoding JWT:', error)
    return null
  }
}

