import { InputHTMLAttributes } from 'react'
import { Input } from '@atoms/Input'
import { FieldError, UseFormRegisterReturn } from 'react-hook-form'

/**
 * FormField Molecule Component
 * Combines Input atom with form validation
 * UI + Logic integration layer
 */
export interface FormFieldProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string
  error?: FieldError
  register: (name: string) => UseFormRegisterReturn
  name: string
}

export function FormField({ label, error, register, name, ...props }: FormFieldProps) {
  return (
    <Input
      label={label}
      error={error?.message}
      {...register(name)}
      {...props}
    />
  )
}

