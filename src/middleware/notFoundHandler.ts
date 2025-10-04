import { Request, Response, NextFunction } from 'express';
import { ApiResponse } from '../types/bynder';

export const notFoundHandler = (
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  const response: ApiResponse = {
    success: false,
    error: `Route not found: ${req.method} ${req.originalUrl}`
  };

  res.status(404).json(response);
};
