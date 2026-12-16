import { Request, Response, NextFunction } from 'express';
import { env } from '../config/env';

export function globalErrorHandler(
  err: unknown,
  _req: Request,
  res: Response,
  _next: NextFunction
): void {
  if (err instanceof SyntaxError && 'body' in err) {
    res.status(400).json({ message: 'Malformed JSON request payload' });
    return;
  }

  console.error('Unhandled API Error:', err);
  const message =
    env.NODE_ENV === 'production'
      ? 'An unexpected internal server error occurred'
      : err instanceof Error
      ? err.message
      : 'Internal server error';

  res.status(500).json({ message });
}