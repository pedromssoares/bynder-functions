import { Request, Response, NextFunction } from 'express';
import { ApiResponse } from '../types/bynder';

export const errorHandler = (
  error: Error,
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  console.error('Error Handler:', {
    message: error.message,
    stack: error.stack,
    url: req.url,
    method: req.method,
    timestamp: new Date().toISOString()
  });

  const response: ApiResponse = {
    success: false,
        error: process.env.NODE_ENV === 'production' 
      ? 'Internal server error' 
      : error.message
  };

  // Determine status code based on error type
  let statusCode = 500;
  
  if (error.name === 'ValidationError') {
    statusCode = 400;
  } else if (error.name === 'UnauthorizedError') {
    statusCode = 401;
  } else if (error.name === 'ForbiddenError') {
    statusCode = 403;
  } else if (error.name === 'NotFoundError') {
    statusCode = 404;
  }

  res.status(statusCode).json(response);
};
