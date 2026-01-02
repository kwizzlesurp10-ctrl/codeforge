import { Request, Response, NextFunction } from 'express';

export function errorHandler(
  err: Error,
  req: Request,
  res: Response,
  next: NextFunction
): void {
  console.error('Error:', err);

  // Hugging Face API errors
  if (err.message.includes('Hugging Face')) {
    res.status(502).json({
      error: 'Hugging Face API error',
      message: err.message,
    });
    return;
  }

  // Validation errors
  if (err.message.includes('Invalid request')) {
    res.status(400).json({
      error: 'Validation error',
      message: err.message,
    });
    return;
  }

  // Default error
  res.status(500).json({
    error: 'Internal server error',
    message: process.env.NODE_ENV === 'development' ? err.message : 'An unexpected error occurred',
  });
}

