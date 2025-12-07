import { useForm, UseFormReturn } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { ZodSchema } from 'zod'

/**
 * Custom Hook - Logic Layer
 * Provides form validation using react-hook-form and Zod
 * Follows Open/Closed Principle - can be extended for different schemas
 */
export function useFormValidation<T extends Record<string, unknown>>(
  schema: ZodSchema<T>,
  defaultValues?: Partial<T>
): UseFormReturn<T> {
  return useForm<T>({
    resolver: zodResolver(schema),
    defaultValues: defaultValues as T,
    mode: 'onChange',
  })
}

