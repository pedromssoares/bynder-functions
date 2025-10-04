import { AuthTokens, AuthState } from './authService';
import { mockTokens, mockUser, simulateApiDelay } from '../mocks/bynderData';

export class MockAuthService {
  private tokens: Map<string, AuthTokens> = new Map();
  private authStates: Map<string, AuthState> = new Map();

  /**
   * Generate OAuth 2.0 authorization URL
   */
  generateAuthUrl(userId: string = 'default'): { url: string; state: string } {
    const state = this.generateState();
    const timestamp = Date.now();
    
    // Save state for later validation
    this.authStates.set(state, { state, timestamp });

    // Mock authorization URL
    const authUrl = `http://localhost:3000/mock-auth?state=${state}&userId=${userId}`;

    return { url: authUrl, state };
  }

  /**
   * Exchange authorization code for tokens
   */
  async exchangeCodeForTokens(code: string, state: string): Promise<AuthTokens> {
    await simulateApiDelay(200, 800);
    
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

    // Generate mock tokens
    const tokens: AuthTokens = {
      ...mockTokens,
      access_token: `mock_access_token_${Math.random().toString(36).substring(7)}`,
      refresh_token: `mock_refresh_token_${Math.random().toString(36).substring(7)}`,
      expires_at: Date.now() + (3600 * 1000) // 1 hour from now
    };
    
    // Save tokens
    this.tokens.set('default', tokens);
    
    // Clear used state
    this.authStates.delete(state);

    return tokens;
  }

  /**
   * Renew tokens using refresh token
   */
  async refreshTokens(userId: string = 'default'): Promise<AuthTokens> {
    await simulateApiDelay(100, 500);
    
    const currentTokens = this.tokens.get(userId);
    if (!currentTokens || !currentTokens.refresh_token) {
      throw new Error('Refresh token not found');
    }

    // Generate new tokens
    const newTokens: AuthTokens = {
      ...mockTokens,
      access_token: `mock_access_token_${Math.random().toString(36).substring(7)}`,
      refresh_token: `mock_refresh_token_${Math.random().toString(36).substring(7)}`,
      expires_at: Date.now() + (3600 * 1000) // 1 hour from now
    };
    
    this.tokens.set(userId, newTokens);
    return newTokens;
  }

  /**
   * Get current tokens
   */
  getTokens(userId: string = 'default'): AuthTokens | null {
    return this.tokens.get(userId) || null;
  }

  /**
   * Check if tokens are valid
   */
  isTokenValid(userId: string = 'default'): boolean {
    const tokens = this.tokens.get(userId);
    if (!tokens) return false;
    
    // Check if not expired (with 5 minute margin)
    return Date.now() < (tokens.expires_at - 5 * 60 * 1000);
  }

  /**
   * Get valid access token (automatically renews if necessary)
   */
  async getValidAccessToken(userId: string = 'default'): Promise<string> {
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
    await simulateApiDelay(100, 300);
    
    const tokens = this.tokens.get(userId);
    if (!tokens) return false;

    // Remove local tokens
    this.tokens.delete(userId);
    return true;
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
    const now = Date.now();
    for (const [state, authState] of this.authStates.entries()) {
      if (now - authState.timestamp > 5 * 60 * 1000) { // 5 minutes
        this.authStates.delete(state);
      }
    }
  }

  /**
   * Get mock user information
   */
  getMockUser() {
    return mockUser;
  }

  /**
   * Simulate OAuth callback for testing
   */
  simulateOAuthCallback(state: string): { code: string; state: string } {
    const savedState = this.authStates.get(state);
    if (!savedState) {
      throw new Error('Invalid state');
    }

    return {
      code: `mock_auth_code_${Math.random().toString(36).substring(7)}`,
      state: state
    };
  }
}
