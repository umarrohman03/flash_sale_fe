import { ZodError, ZodSchema } from 'zod'

/**
 * Validates data against a Zod schema
 * Returns validation result with type safety
 */
export function validate<T>(
  schema: ZodSchema<T>,
  data: unknown
): { success: true; data: T } | { success: false; errors: Record<string, string> } {
  try {
    const validatedData = schema.parse(data)
    return { success: true, data: validatedData }
  } catch (error) {
    if (error instanceof ZodError) {
      const errors: Record<string, string> = {}
      error.errors.forEach((err) => {
        const path = err.path.join('.')
        errors[path] = err.message
      })
      return { success: false, errors }
    }
    throw error
  }
}

/**
 * Safe parse wrapper that returns typed result
 */
export function safeParse<T>(schema: ZodSchema<T>, data: unknown) {
  return schema.safeParse(data)
}

