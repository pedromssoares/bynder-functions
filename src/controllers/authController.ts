import { Request, Response } from 'express';
import { AuthService } from '../services/authService';
import { BynderConfig, ApiResponse } from '../types/bynder';

export class AuthController {
  private authService: AuthService | null = null;

  private getAuthService(): AuthService {
    if (!this.authService) {
      const config: BynderConfig = {
        baseUrl: process.env.BYNDER_BASE_URL || '',
        clientId: process.env.BYNDER_CLIENT_ID || '',
        clientSecret: process.env.BYNDER_CLIENT_SECRET || '',
        redirectUri: process.env.BYNDER_REDIRECT_URI || '',
        token: '' // Será preenchido dinamicamente após OAuth
      };

      this.authService = new AuthService(config);
    }
    return this.authService;
  }

  /**
   * Start OAuth 2.0 flow
   * GET /auth/login
   */
  login = async (req: Request, res: Response): Promise<void> => {
    try {
      const userId = req.query.userId as string || 'default';
      
            const { url, state } = this.getAuthService().generateAuthUrl(userId);

      const response: ApiResponse = {
        success: true,
        data: {
          authUrl: url,
          state: state,
          message: 'Redirecione o usuário para a URL de autorização'
        },
        message: 'URL de autorização gerada com sucesso'
      };

      // Option 1: Return JSON with URL
      res.status(200).json(response);
      
      // Option 2: Redirect directly (uncomment if preferred)
      // res.redirect(url);
    } catch (error) {
      const response: ApiResponse = {
        success: false,
        error: error instanceof Error ? error.message : 'Internal server error'
      };
      res.status(500).json(response);
    }
  };

  /**
   * OAuth 2.0 Callback
   * GET /auth/callback
   */
  callback = async (req: Request, res: Response): Promise<void> => {
    try {
      const { code, state, error } = req.query;

      // Check if there was an authorization error
      if (error) {
        const response: ApiResponse = {
          success: false,
          error: `Authorization error: ${error}`,
          data: { error_description: req.query.error_description }
        };
        res.status(400).json(response);
        return;
      }

      // Check if code was provided
      if (!code || !state) {
        const response: ApiResponse = {
          success: false,
          error: 'Authorization code or state not provided'
        };
        res.status(400).json(response);
        return;
      }

      // Exchange code for tokens
            const tokens = await this.getAuthService().exchangeCodeForTokens(
              code as string, 
              state as string
            );

      const response: ApiResponse = {
        success: true,
        data: {
          tokens: {
            access_token: tokens.access_token,
            token_type: tokens.token_type,
            expires_in: tokens.expires_in,
            expires_at: new Date(tokens.expires_at).toISOString(),
            scope: tokens.scope
            // refresh_token is not returned for security
          },
          message: 'Authentication completed successfully'
        },
        message: 'Tokens obtained successfully. Use the access_token for API requests.'
      };

      res.status(200).json(response);
    } catch (error) {
      const response: ApiResponse = {
        success: false,
        error: error instanceof Error ? error.message : 'Internal server error'
      };
      res.status(500).json(response);
    }
  };

  /**
   * Get authentication status
   * GET /auth/status
   */
  getStatus = async (req: Request, res: Response): Promise<void> => {
    try {
      const userId = req.query.userId as string || 'default';
            const tokens = this.getAuthService().getTokens(userId);
            const isValid = this.getAuthService().isTokenValid(userId);

      const response: ApiResponse = {
        success: true,
        data: {
          authenticated: !!tokens,
          tokenValid: isValid,
          expiresAt: tokens ? new Date(tokens.expires_at).toISOString() : null,
          scope: tokens?.scope || null
        },
        message: isValid ? 'User authenticated and tokens valid' : 'User not authenticated or tokens expired'
      };

      res.status(200).json(response);
    } catch (error) {
      const response: ApiResponse = {
        success: false,
        error: error instanceof Error ? error.message : 'Internal server error'
      };
      res.status(500).json(response);
    }
  };

  /**
   * Renew tokens
   * POST /auth/refresh
   */
  refresh = async (req: Request, res: Response): Promise<void> => {
    try {
      const userId = req.query.userId as string || 'default';
      
            const tokens = await this.getAuthService().refreshTokens(userId);

      const response: ApiResponse = {
        success: true,
        data: {
          tokens: {
            access_token: tokens.access_token,
            token_type: tokens.token_type,
            expires_in: tokens.expires_in,
            expires_at: new Date(tokens.expires_at).toISOString(),
            scope: tokens.scope
          },
          message: 'Tokens renewed successfully'
        },
        message: 'Tokens renewed successfully'
      };

      res.status(200).json(response);
    } catch (error) {
      const response: ApiResponse = {
        success: false,
        error: error instanceof Error ? error.message : 'Internal server error'
      };
      res.status(500).json(response);
    }
  };

  /**
   * Revoke tokens (logout)
   * POST /auth/logout
   */
  logout = async (req: Request, res: Response): Promise<void> => {
    try {
      const userId = req.query.userId as string || 'default';
      
            const success = await this.getAuthService().revokeTokens(userId);

      const response: ApiResponse = {
        success: success,
        message: success ? 'Logout completed successfully' : 'Error performing logout'
      };

      res.status(success ? 200 : 500).json(response);
    } catch (error) {
      const response: ApiResponse = {
        success: false,
        error: error instanceof Error ? error.message : 'Internal server error'
      };
      res.status(500).json(response);
    }
  };
}
