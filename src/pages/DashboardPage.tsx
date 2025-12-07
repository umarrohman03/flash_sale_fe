import { useState, useEffect } from 'react'
import { useAuthContext } from '@contexts/AuthContext'
import { usePurchase } from '@hooks/usePurchase'
import { useFlashSaleStatus } from '@hooks/useFlashSaleStatus'
import { useOrderStatus } from '@hooks/useOrderStatus'
import { Card } from '@atoms/Card'
import { Button } from '@atoms/Button'
import { Input } from '@atoms/Input'
import { Spinner } from '@atoms/Spinner'
import './DashboardPage.css'

/**
 * DashboardPage - Page Component
 * Shows user information and purchase functionality
 */
export function DashboardPage() {
  const { user } = useAuthContext()
  const { attemptPurchase, loading, lastResult } = usePurchase()
  const { status, loading: statusLoading, error: statusError } = useFlashSaleStatus()
  const [saleId, setSaleId] = useState<string>('1')
  const [productId, setProductId] = useState<string>('')
  const productIdNum = productId ? parseInt(productId, 10) : null
  const { orderStatus, loading: orderLoading, error: orderError, startChecking } = useOrderStatus(
    productIdNum && !isNaN(productIdNum) && productIdNum > 0 ? productIdNum : null
  )

  // Auto-populate sale ID from status when available
  useEffect(() => {
    if (status?.id) {
      setSaleId(status.id.toString())
    }
  }, [status?.id])

  // Auto-populate product ID from status when available
  useEffect(() => {
    if (status?.productId) {
      setProductId(status.productId.toString())
    }
  }, [status?.productId])

  const handlePurchase = async () => {
    const id = parseInt(saleId, 10)
    if (isNaN(id) || id <= 0) {
      alert('Please enter a valid sale ID')
      return
    }

    // Verify token exists before attempting purchase
    const token = localStorage.getItem('authToken')
    if (!token) {
      alert('You must be logged in to make a purchase. Please login again.')
      return
    }

    console.log('Dashboard: Attempting purchase with token:', token ? 'Token exists' : 'No token')
    const result = await attemptPurchase(id)
    
    // If purchase attempt was successful, start checking for order status
    // This will trigger auto-refresh to check for the order
    if (result.success) {
      // Ensure productId is set from status if available
      if (status?.productId && !productId) {
        setProductId(status.productId.toString())
      }
      // Wait a moment for the order to be created, then start checking
      setTimeout(() => {
        startChecking()
      }, 1000)
    }
  }

  if (!user) {
    return null
  }

  return (
    <div className="dashboard-page">
      <div className="dashboard-page__header">
        <h1 className="dashboard-page__title">Dashboard</h1>
      </div>

      <div className="dashboard-page__content">
        <Card className="dashboard-page__user-card" padding="large">
          <h2 className="dashboard-page__section-title">User Information</h2>
          <div className="dashboard-page__user-info">
            <div className="dashboard-page__info-item">
              <span className="dashboard-page__info-label">User ID:</span>
              <span className="dashboard-page__info-value">{user.userId}</span>
            </div>
            <div className="dashboard-page__info-item">
              <span className="dashboard-page__info-label">Username:</span>
              <span className="dashboard-page__info-value">{user.username}</span>
            </div>
            {user.email && (
              <div className="dashboard-page__info-item">
                <span className="dashboard-page__info-label">Email:</span>
                <span className="dashboard-page__info-value">{user.email}</span>
              </div>
            )}
          </div>
        </Card>

        <Card className="dashboard-page__status-card" padding="large">
          <h2 className="dashboard-page__section-title">Flash Sale Status</h2>
          {statusLoading ? (
            <div className="dashboard-page__status-loading">
              <Spinner size="medium" />
              <p>Loading flash sale status...</p>
            </div>
          ) : statusError ? (
            <div className="dashboard-page__status-error">
              <p>Error loading flash sale status: {statusError.message}</p>
            </div>
          ) : status ? (
            <div className="dashboard-page__status-info">
              <div className="dashboard-page__status-header">
                <span className={`dashboard-page__status-badge dashboard-page__status-badge--${status.status}`}>
                  {status.status.toUpperCase()}
                </span>
              </div>
              
              <div className="dashboard-page__status-details">
                <div className="dashboard-page__status-item">
                  <span className="dashboard-page__status-label">Product Name:</span>
                  <span className="dashboard-page__status-value">{status.productName}</span>
                </div>
                
                <div className="dashboard-page__status-item">
                  <span className="dashboard-page__status-label">Description:</span>
                  <span className="dashboard-page__status-value">{status.productDescription}</span>
                </div>
                
                <div className="dashboard-page__status-item">
                  <span className="dashboard-page__status-label">Start Time:</span>
                  <span className="dashboard-page__status-value">
                    {new Date(status.startTime).toLocaleString()}
                  </span>
                </div>
                
                <div className="dashboard-page__status-item">
                  <span className="dashboard-page__status-label">End Time:</span>
                  <span className="dashboard-page__status-value">
                    {new Date(status.endTime).toLocaleString()}
                  </span>
                </div>
                
                <div className="dashboard-page__status-item">
                  <span className="dashboard-page__status-label">Sale ID:</span>
                  <span className="dashboard-page__status-value">{status.id}</span>
                </div>
                
                {status.productId && (
                  <div className="dashboard-page__status-item">
                    <span className="dashboard-page__status-label">Product ID:</span>
                    <span className="dashboard-page__status-value">{status.productId}</span>
                  </div>
                )}
              </div>
            </div>
          ) : (
            <div className="dashboard-page__status-empty">
              <p>No flash sale information available</p>
            </div>
          )}
        </Card>

        <Card className="dashboard-page__purchase-card" padding="large">
          <h2 className="dashboard-page__section-title">Flash Sale Purchase</h2>
          <p className="dashboard-page__description">
            {status?.status === 'active' 
              ? 'The flash sale is currently active! Click "BUY NOW" to attempt a purchase.'
              : status?.status === 'upcoming'
              ? 'The flash sale is upcoming. It will start soon.'
              : status?.status === 'ended'
              ? 'The flash sale has ended.'
              : 'Enter a flash sale ID and click "BUY NOW" to attempt a purchase.'}
          </p>

          <div className="dashboard-page__purchase-form">
            <Input
              label="Product ID"
              type="number"
              value={productId}
              onChange={(e) => setProductId(e.target.value)}
              placeholder="Enter product ID for order status"
              min="1"
            />

            <Button
              variant="primary"
              size="large"
              fullWidth
              onClick={handlePurchase}
              disabled={loading || status?.status !== 'active'}
              className="dashboard-page__buy-button"
            >
              {loading ? (
                <>
                  <Spinner size="small" />
                  Processing...
                </>
              ) : (
                'BUY NOW'
              )}
            </Button>
          </div>

          {lastResult && (
            <div
              className={`dashboard-page__result ${
                lastResult.success
                  ? 'dashboard-page__result--success'
                  : 'dashboard-page__result--error'
              }`}
            >
              <p>{lastResult.message}</p>
            </div>
          )}

          <div className="dashboard-page__purchase-status">
            <h3 className="dashboard-page__status-title">Purchase Status</h3>
            {orderLoading ? (
              <div className="dashboard-page__status-loading">
                <Spinner size="small" />
                <span>Checking status...</span>
              </div>
            ) : orderError ? (
              <div className="dashboard-page__status-error">
                <p>Error loading purchase status: {orderError.message}</p>
              </div>
            ) : orderStatus ? (
              <div className="dashboard-page__order-info">
                <div className="dashboard-page__order-item">
                  <span className="dashboard-page__order-label">Status:</span>
                  <span className={`dashboard-page__order-status dashboard-page__order-status--${orderStatus.status.toLowerCase()}`}>
                    {orderStatus.status}
                  </span>
                </div>
                <div className="dashboard-page__order-item">
                  <span className="dashboard-page__order-label">Product ID:</span>
                  <span className="dashboard-page__order-value">{orderStatus.productId}</span>
                </div>
                <div className="dashboard-page__order-item">
                  <span className="dashboard-page__order-label">User ID:</span>
                  <span className="dashboard-page__order-value">{orderStatus.userId}</span>
                </div>
              </div>
            ) : (
              <div className="dashboard-page__status-empty">
                <p>No purchase found for this product. Click "BUY NOW" to attempt a purchase.</p>
              </div>
            )}
          </div>
        </Card>
      </div>
    </div>
  )
}

