import axios, { AxiosResponse } from 'axios';
import { BynderConfig } from '../types/bynder';
import { MockAuthService } from './mockAuthService';

export interface AuthTokens {
  access_token: string;
  refresh_token: string;
  token_type: string;
  expires_in: number;
  expires_at: number;
  scope: string;
}

export interface AuthState {
  state: string;
  timestamp: number;
}

export class AuthService {
  private config: BynderConfig;
  private tokens: Map<string, AuthTokens> = new Map(); // In production, use Redis or database
  private authStates: Map<string, AuthState> = new Map(); // To validate state parameter
  private mockService: MockAuthService;
  private useMock: boolean;

  constructor(config: BynderConfig) {
    this.config = config;
    this.mockService = new MockAuthService();
    this.useMock = process.env.USE_MOCK === 'true';
  }

  /**
   * Generate OAuth 2.0 authorization URL
   */
  generateAuthUrl(userId: string = 'default'): { url: string; state: string } {
    if (this.useMock) {
      console.log('🔧 Using mock data for generateAuthUrl');
      return this.mockService.generateAuthUrl(userId);
    }

    const state = this.generateState();
    const timestamp = Date.now();
    
    // Save state for later validation
    this.authStates.set(state, { state, timestamp });

    const params = new URLSearchParams({
      response_type: 'code',
      client_id: this.config.clientId,
      redirect_uri: this.config.redirectUri,
      scope: 'offline current user:read current user:write asset:read asset:write collection:read collection:write',
      state: state
    });

    const authUrl = `${this.config.baseUrl}/api/v4/authentication/oauth2/auth?${params.toString()}`;

    return { url: authUrl, state };
  }

  /**
   * Exchange authorization code for tokens
   */
  async exchangeCodeForTokens(code: string, state: string): Promise<AuthTokens> {
    if (this.useMock) {
      console.log('🔧 Using mock data for exchangeCodeForTokens');
      return this.mockService.exchangeCodeForTokens(code, state);
    }

    // Validate state
    const savedState = this.authStates.get(state);
    if (!savedState) {
      throw new Error('Invalid or expired state');
    }

    // Check if state has not expired (5 minutes)
    const now = Date.now();
    if (now - savedState.timestamp > 5 * 60 * 1000) {
      this.authStates.delete(state);
      throw new Error('Expired state');
    }

    try {
      const response: AxiosResponse<AuthTokens> = await axios.post(
        `${this.config.baseUrl}/api/v4/authentication/oauth2/token`,
        {
          grant_type: 'authorization_code',
          client_id: this.config.clientId,
          client_secret: this.config.clientSecret,
          redirect_uri: this.config.redirectUri,
          code: code
        },
        {
          headers: {
            'Content-Type': 'application/x-www-form-urlencoded'
          }
        }
      );

      const tokens = response.data;
      
      // Calculate expiration timestamp
      tokens.expires_at = Date.now() + (tokens.expires_in * 1000);
      
      // Save tokens (in production, use Redis or database)
      this.tokens.set('default', tokens);
      
      // Clear used state
      this.authStates.delete(state);

      return tokens;
    } catch (error) {
      console.error('Error exchanging code for tokens:', error);
      throw new Error('OAuth authentication failed');
    }
  }

  /**
   * Renew tokens using refresh_token
   */
  async refreshTokens(userId: string = 'default'): Promise<AuthTokens> {
    if (this.useMock) {
      console.log('🔧 Using mock data for refreshTokens');
      return this.mockService.refreshTokens(userId);
    }

    const currentTokens = this.tokens.get(userId);
    if (!currentTokens || !currentTokens.refresh_token) {
      throw new Error('Refresh token not found');
    }

    try {
      const response: AxiosResponse<AuthTokens> = await axios.post(
        `${this.config.baseUrl}/api/v4/authentication/oauth2/token`,
        {
          grant_type: 'refresh_token',
          client_id: this.config.clientId,
          client_secret: this.config.clientSecret,
          refresh_token: currentTokens.refresh_token
        },
        {
          headers: {
            'Content-Type': 'application/x-www-form-urlencoded'
          }
        }
      );

      const newTokens = response.data;
      newTokens.expires_at = Date.now() + (newTokens.expires_in * 1000);
      
      // Keep the previous refresh_token if a new one was not provided
      if (!newTokens.refresh_token) {
        newTokens.refresh_token = currentTokens.refresh_token;
      }
      
      this.tokens.set(userId, newTokens);
      return newTokens;
    } catch (error) {
      console.error('Error renewing tokens:', error);
      throw new Error('Failed to renew tokens');
    }
  }

  /**
   * Get current tokens
   */
  getTokens(userId: string = 'default'): AuthTokens | null {
    if (this.useMock) {
      return this.mockService.getTokens(userId);
    }
    return this.tokens.get(userId) || null;
  }

  /**
   * Check if tokens are valid
   */
  isTokenValid(userId: string = 'default'): boolean {
    if (this.useMock) {
      return this.mockService.isTokenValid(userId);
    }
    
    const tokens = this.tokens.get(userId);
    if (!tokens) return false;
    
    // Check if not expired (with 5 minute margin)
    return Date.now() < (tokens.expires_at - 5 * 60 * 1000);
  }

  /**
   * Get valid access token (automatically renews if necessary)
   */
  async getValidAccessToken(userId: string = 'default'): Promise<string> {
    if (this.useMock) {
      return this.mockService.getValidAccessToken(userId);
    }

    if (!this.isTokenValid(userId)) {
      await this.refreshTokens(userId);
    }
    
    const tokens = this.tokens.get(userId);
    if (!tokens) {
      throw new Error('Tokens not found');
    }
    
    return tokens.access_token;
  }

  /**
   * Revoke tokens
   */
  async revokeTokens(userId: string = 'default'): Promise<boolean> {
    if (this.useMock) {
      return this.mockService.revokeTokens(userId);
    }

    const tokens = this.tokens.get(userId);
    if (!tokens) return false;

    try {
      await axios.post(
        `${this.config.baseUrl}/api/v4/authentication/oauth2/revoke`,
        {
          token: tokens.access_token,
          client_id: this.config.clientId,
          client_secret: this.config.clientSecret
        },
        {
          headers: {
            'Content-Type': 'application/x-www-form-urlencoded'
          }
        }
      );

      // Remove local tokens
      this.tokens.delete(userId);
      return true;
    } catch (error) {
      console.error('Error revoking tokens:', error);
      return false;
    }
  }

  /**
   * Generate random state for CSRF protection
   */
  private generateState(): string {
    return Math.random().toString(36).substring(2, 15) + 
           Math.random().toString(36).substring(2, 15);
  }

  /**
   * Clean up expired states
   */
  cleanupExpiredStates(): void {
    if (this.useMock) {
      this.mockService.cleanupExpiredStates();
      return;
    }

    const now = Date.now();
    for (const [state, authState] of this.authStates.entries()) {
      if (now - authState.timestamp > 5 * 60 * 1000) { // 5 minutes
        this.authStates.delete(state);
      }
    }
  }
}
