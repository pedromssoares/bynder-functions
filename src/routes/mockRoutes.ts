import { Router, Request, Response } from 'express';
import { MockAuthService } from '../services/mockAuthService';
import { ApiResponse } from '../types/api';

const router = Router();
const mockAuthService = new MockAuthService();

console.log('🔧 Mock routes module loaded');

// Test route
router.get('/test', (req: Request, res: Response) => {
  res.json({ success: true, message: 'Mock routes are working!' });
});

/**
 * Mock OAuth authorization page
 * GET /mock-auth
 */
router.get('/auth', (req: Request, res: Response) => {
  const { state, userId } = req.query;
  
  if (!state) {
    return res.status(400).send('Missing state parameter');
  }

  // Simple HTML page for mock authorization
  const html = `
    <!DOCTYPE html>
    <html>
    <head>
      <title>Mock Bynder Authorization</title>
      <style>
        body { font-family: Arial, sans-serif; max-width: 600px; margin: 50px auto; padding: 20px; }
        .container { background: #f5f5f5; padding: 30px; border-radius: 8px; }
        .button { background: #007bff; color: white; padding: 12px 24px; border: none; border-radius: 4px; cursor: pointer; font-size: 16px; }
        .button:hover { background: #0056b3; }
        .info { background: #e7f3ff; padding: 15px; border-radius: 4px; margin: 20px 0; }
      </style>
    </head>
    <body>
      <div class="container">
        <h1>🔧 Mock Bynder Authorization</h1>
        <div class="info">
          <strong>State:</strong> ${state}<br>
          <strong>User ID:</strong> ${userId || 'default'}
        </div>
        <p>This is a mock authorization page for development purposes.</p>
        <p>Click the button below to simulate successful authorization:</p>
        <button class="button" onclick="authorize()">Authorize Application</button>
        <button class="button" onclick="deny()" style="background: #dc3545; margin-left: 10px;">Deny Authorization</button>
      </div>
      
      <script>
        function authorize() {
          const callbackUrl = \`/auth/callback?code=mock_auth_code_${Math.random().toString(36).substring(7)}&state=${state}\`;
          window.location.href = callbackUrl;
        }
        
        function deny() {
          const callbackUrl = \`/auth/callback?error=access_denied&error_description=User+denied+authorization&state=${state}\`;
          window.location.href = callbackUrl;
        }
      </script>
    </body>
    </html>
  `;
  
  res.send(html);
});

/**
 * Get mock service statistics
 * GET /mock/stats
 */
router.get('/stats', (req: Request, res: Response) => {
  const response: ApiResponse = {
    success: true,
    data: {
      mode: 'MOCK',
      message: 'Running in mock mode - no real Bynder API calls',
      features: [
        'Mock OAuth 2.0 flow',
        'Mock asset search and retrieval',
        'Mock collections management',
        'Mock file upload simulation',
        'Mock token management'
      ],
      mockData: {
        totalAssets: 6,
        totalCollections: 3,
        assetTypes: ['image', 'video', 'document'],
        sampleAssetIds: ['asset_001', 'asset_002', 'asset_003', 'asset_004', 'asset_005', 'asset_006'],
        sampleCollectionIds: ['collection_001', 'collection_002', 'collection_003']
      }
    },
    message: 'Mock service statistics retrieved successfully'
  };
  
  res.status(200).json(response);
});

/**
 * Simulate OAuth callback for testing
 * POST /mock/simulate-callback
 */
router.post('/simulate-callback', (req: Request, res: Response) => {
  try {
    const { state } = req.body;
    
    if (!state) {
      const response: ApiResponse = {
        success: false,
        error: 'State parameter is required'
      };
      return res.status(400).json(response);
    }

    const mockCallback = mockAuthService.simulateOAuthCallback(state);
    
    const response: ApiResponse = {
      success: true,
      data: {
        callbackUrl: `/auth/callback?code=${mockCallback.code}&state=${mockCallback.state}`,
        message: 'Mock callback generated successfully'
      },
      message: 'Use the callbackUrl to simulate OAuth callback'
    };
    
    res.status(200).json(response);
  } catch (error) {
    const response: ApiResponse = {
      success: false,
      error: error instanceof Error ? error.message : 'Internal server error'
    };
    res.status(500).json(response);
  }
});

export { router as mockRoutes };
