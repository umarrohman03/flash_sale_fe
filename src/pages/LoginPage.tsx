import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuthContext } from '@contexts/AuthContext'
import { useFormValidation } from '@hooks/useFormValidation'
import { loginSchema, registerSchema } from '@types/validation'
import { Card } from '@atoms/Card'
import { Button } from '@atoms/Button'
import { FormField } from '@molecules/FormField'
import { Spinner } from '@atoms/Spinner'
import './LoginPage.css'

/**
 * LoginPage - Page Component
 * Handles user authentication and registration
 */
export function LoginPage() {
  const navigate = useNavigate()
  const { login, register: registerUser } = useAuthContext()
  const [isRegisterMode, setIsRegisterMode] = useState(false)
  const [submitError, setSubmitError] = useState<string | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const {
    register: registerForm,
    handleSubmit,
    formState: { errors },
    reset,
  } = useFormValidation(isRegisterMode ? registerSchema : loginSchema)

  const toggleMode = () => {
    setIsRegisterMode(!isRegisterMode)
    setSubmitError(null)
    reset()
  }

  const onLoginSubmit = async (data: { username: string; password: string }) => {
    setIsSubmitting(true)
    setSubmitError(null)

    const result = await login(data.username, data.password)

    if (result.success) {
      navigate('/dashboard')
    } else {
      setSubmitError(result.error || 'Login failed. Please try again.')
    }

    setIsSubmitting(false)
  }

  const onRegisterSubmit = async (data: { username: string; email: string; password: string; fullName?: string }) => {
    setIsSubmitting(true)
    setSubmitError(null)

    const result = await registerUser(data.username, data.email, data.password, data.fullName)

    if (result.success) {
      navigate('/dashboard')
    } else {
      setSubmitError(result.error || 'Registration failed. Please try again.')
    }

    setIsSubmitting(false)
  }

  return (
    <div className="login-page">
      <Card className="login-page__card" padding="large">
        <div className="login-page__header">
          <h1 className="login-page__title">{isRegisterMode ? 'Register' : 'Login'}</h1>
          <p className="login-page__subtitle">
            {isRegisterMode ? 'Create a new account to access flash sale' : 'Sign in to access flash sale'}
          </p>
        </div>

        <form 
          onSubmit={handleSubmit(isRegisterMode ? onRegisterSubmit : onLoginSubmit)} 
          className="login-page__form"
        >
          <FormField
            label="Username"
            type="text"
            name="username"
            register={registerForm}
            error={errors.username}
            placeholder="Enter your username"
            autoComplete="username"
          />

          {isRegisterMode && (
            <>
              <FormField
                label="Email"
                type="email"
                name="email"
                register={registerForm}
                error={errors.email}
                placeholder="Enter your email"
                autoComplete="email"
              />

              <FormField
                label="Full Name"
                type="text"
                name="fullName"
                register={registerForm}
                error={errors.fullName}
                placeholder="Enter your full name"
                autoComplete="name"
              />
            </>
          )}

          <FormField
            label="Password"
            type="password"
            name="password"
            register={registerForm}
            error={errors.password}
            placeholder={isRegisterMode ? 'Enter a password (min 6 characters)' : 'Enter your password'}
            autoComplete={isRegisterMode ? 'new-password' : 'current-password'}
          />

          {submitError && (
            <div className="login-page__error">
              <p>{submitError}</p>
            </div>
          )}

          <Button
            type="submit"
            variant="primary"
            size="large"
            fullWidth
            disabled={isSubmitting}
            className="login-page__submit"
          >
            {isSubmitting ? (
              <>
                <Spinner size="small" />
                {isRegisterMode ? 'Registering...' : 'Logging in...'}
              </>
            ) : (
              isRegisterMode ? 'Register' : 'Login'
            )}
          </Button>

          <div className="login-page__toggle">
            <p>
              {isRegisterMode ? 'Already have an account? ' : "Don't have an account? "}
              <button
                type="button"
                onClick={toggleMode}
                className="login-page__toggle-link"
              >
                {isRegisterMode ? 'Login' : 'Register'}
              </button>
            </p>
          </div>
        </form>
      </Card>
    </div>
  )
}

