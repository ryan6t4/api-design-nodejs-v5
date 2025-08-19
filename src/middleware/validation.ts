import type { Request, Response, NextFunction } from 'express'
import { ZodError, type ZodSchema } from 'zod'

export const validateBody = (schema: ZodSchema) => {
  return (req: Request, res: Response, next: NextFunction) => {
    try {
      const validatedData = schema.parse(req.body)
      req.body = validatedData
      next()
    } catch (e) {
      if (e instanceof ZodError || (e as any)?.name === 'ZodError') {
        const zodError = e as ZodError
        return res.status(400).json({
          error: 'Validation failed',
          details: zodError.issues.map((err) => ({
            field: err.path.join('.'),
            message: err.message,
          })),
        })
      }
    }
  }
}

export const validateParams = (schema: ZodSchema) => {
  return (req: Request, res: Response, next: NextFunction) => {
    try {
      schema.parse(req.params)
      next()
    } catch (e) {
      if (e instanceof ZodError || (e as any)?.name === 'ZodError') {
        const zodError = e as ZodError
        return res.status(400).json({
          error: 'invalid params',
          details: zodError.issues.map((err) => ({
            field: err.path.join('.'),
            message: err.message,
          })),
        })
      }
    }
  }
}

export const validateQuery = (schema: ZodSchema) => {
  return (req: Request, res: Response, next: NextFunction) => {
    try {
      schema.parse(req.query)
      next()
    } catch (e) {
      if (e instanceof ZodError || (e as any)?.name === 'ZodError') {
        const zodError = e as ZodError
        return res.status(400).json({
          error: 'invalid query',
          details: zodError.issues.map((err) => ({
            field: err.path.join('.'),
            message: err.message,
          })),
        })
      }
    }
  }
}
