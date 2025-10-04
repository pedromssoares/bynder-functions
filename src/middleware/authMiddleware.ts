import { Request, Response, NextFunction } from 'express';
import { AuthService } from '../services/authService';
import { BynderConfig, ApiResponse } from '../types/bynder';

export class AuthMiddleware {
  private authService: AuthService | null = null;

  private getAuthService(): AuthService {
    if (!this.authService) {
      const config: BynderConfig = {
        baseUrl: process.env.BYNDER_BASE_URL || '',
        clientId: process.env.BYNDER_CLIENT_ID || '',
        clientSecret: process.env.BYNDER_CLIENT_SECRET || '',
        redirectUri: process.env.BYNDER_REDIRECT_URI || '',
        token: ''
      };

      this.authService = new AuthService(config);
    }
    return this.authService;
  }

  /**
   * Middleware to check if user is authenticated
   */
  requireAuth = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const userId = req.query.userId as string || req.headers['x-user-id'] as string || 'default';
      
            if (!this.getAuthService().isTokenValid(userId)) {
        const response: ApiResponse = {
          success: false,
          error: 'User not authenticated or tokens expired',
          data: {
            authUrl: `${req.protocol}://${req.get('host')}/auth/login?userId=${userId}`
          }
        };
        res.status(401).json(response);
        return;
      }

      // Add authentication information to request
            req.user = {
              id: userId,
              tokens: this.getAuthService().getTokens(userId)
            };

      next();
    } catch (error) {
      const response: ApiResponse = {
        success: false,
        error: 'Authentication verification error'
      };
      res.status(500).json(response);
    }
  };

  /**
   * Optional middleware to check authentication (does not block if not authenticated)
   */
  optionalAuth = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const userId = req.query.userId as string || req.headers['x-user-id'] as string || 'default';
      
            if (this.getAuthService().isTokenValid(userId)) {
            req.user = {
              id: userId,
              tokens: this.getAuthService().getTokens(userId)
            };
      }

      next();
    } catch (error) {
      // In case of error, continue without authentication
      next();
    }
  };

  /**
   * Middleware to periodically clean up expired states
   */
  cleanupStates = (req: Request, res: Response, next: NextFunction): void => {
    this.getAuthService().cleanupExpiredStates();
    next();
  };
}

// Extend Request interface to include user
declare global {
  namespace Express {
    interface Request {
      user?: {
        id: string;
        tokens: any;
      };
    }
  }
}
