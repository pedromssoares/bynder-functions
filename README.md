# Bynder Functions API

REST API built with Express.js and TypeScript for integration with Bynder Digital Asset Management.

## 🚀 Features

- **Express.js** with TypeScript
- **ts-node-dev** for development with hot reload
- **Modular structure** with controllers, services and routes
- **Complete integration** with Bynder API v4
- **Mock mode** for development without Bynder credentials
- **OAuth 2.0 authentication** with token management
- **Security middleware** (Helmet, CORS)
- **Centralized error handling**
- **Environment variables** with dotenv
- **ESLint** configured for TypeScript

## 📁 Project Structure

```
src/
├── app.ts                 # Main server
├── controllers/           # API controllers
│   ├── bynderController.ts
│   └── authController.ts
├── services/             # Integration services
│   ├── bynderService.ts
│   ├── authService.ts
│   ├── mockBynderService.ts
│   └── mockAuthService.ts
├── routes/               # Route definitions
│   ├── bynderRoutes.ts
│   ├── authRoutes.ts
│   └── mockRoutes.ts
├── middleware/           # Custom middlewares
│   ├── errorHandler.ts
│   ├── notFoundHandler.ts
│   └── authMiddleware.ts
├── mocks/               # Mock data
│   └── bynderData.ts
└── types/               # TypeScript definitions
    └── bynder.ts
```

## 🛠️ Installation

1. **Clone the repository**
```bash
git clone <repository-url>
cd bynder-functions
```

2. **Install dependencies**
```bash
npm install
```

3. **Configure environment variables**
```bash
cp env.example .env
```

## 🔧 Mock Mode (Development Without Bynder Credentials)

The application includes a comprehensive mock mode that simulates the Bynder API without requiring real credentials. This is perfect for development, testing, and demonstrations.

### Enable Mock Mode

Set the following in your `.env` file:
```env
USE_MOCK=true
```

### Mock Features

- **Mock OAuth 2.0 Flow**: Complete authentication simulation
- **Mock Asset Data**: 6 sample assets with different types (images, videos, documents)
- **Mock Collections**: 3 sample collections with assets
- **Mock API Responses**: Realistic delays and data structures
- **Mock File Upload**: Simulated upload process
- **Mock Token Management**: Token generation, refresh, and revocation

### Mock Endpoints

#### `GET /mock/stats`
Get mock service statistics and information.

**Response:**
```json
{
  "success": true,
  "data": {
    "mode": "MOCK",
    "message": "Running in mock mode - no real Bynder API calls",
    "features": [
      "Mock OAuth 2.0 flow",
      "Mock asset search and retrieval",
      "Mock collections management",
      "Mock file upload simulation",
      "Mock token management"
    ],
    "mockData": {
      "totalAssets": 6,
      "totalCollections": 3,
      "assetTypes": ["image", "video", "document"],
      "sampleAssetIds": ["asset_001", "asset_002", "asset_003", "asset_004", "asset_005", "asset_006"],
      "sampleCollectionIds": ["collection_001", "collection_002", "collection_003"]
    }
  }
}
```

#### `GET /mock-auth`
Mock OAuth authorization page for testing the authentication flow.

#### `POST /mock/simulate-callback`
Generate a mock OAuth callback URL for testing.

**Body:**
```json
{
  "state": "your_state_parameter"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "callbackUrl": "/auth/callback?code=mock_auth_code_abc123&state=your_state_parameter",
    "message": "Mock callback generated successfully"
  }
}
```

## ⚙️ Bynder Configuration

### 1. Get OAuth 2.0 Credentials

1. **Access your company's Bynder Admin Panel**
2. **Go to Settings > API** or **Developer Settings**
3. **Create a new OAuth 2.0 application:**
   - **Application Name**: `Bynder Functions API`
   - **Redirect URI**: `http://localhost:3000/auth/callback`
   - **Scopes**: Select the necessary permissions:
     - `offline` - For refresh tokens
     - `current user:read` - Read current user
     - `current user:write` - Write current user
     - `asset:read` - Read assets
     - `asset:write` - Write assets
     - `collection:read` - Read collections
     - `collection:write` - Write collections

### 2. Configure Environment Variables

Edit the `.env` file with your credentials:

```env
# Server configuration
PORT=3000
NODE_ENV=development

# CORS configuration
ALLOWED_ORIGINS=http://localhost:3000,http://localhost:3001

# Bynder configuration (required)
BYNDER_BASE_URL=https://your-company.getbynder.com
BYNDER_CLIENT_ID=your_oauth_client_id
BYNDER_CLIENT_SECRET=your_oauth_client_secret
BYNDER_REDIRECT_URI=http://localhost:3000/auth/callback

# Static token (optional - for fallback)
BYNDER_TOKEN=your_static_access_token
```

### 3. Corporate Settings

For corporate environment usage, consider:

- **HTTPS mandatory** in production
- **Custom domain** for redirect URI
- **Rate limiting** configured
- **Centralized logs**
- **Token and request monitoring**
- **OAuth configuration backup**

## 🚀 Running the Application

### Development
```bash
npm run dev
```

### Production
```bash
npm run build
npm start
```

## 📚 API Documentation

### 🔐 OAuth 2.0 Authentication

#### `GET /auth/login`
Initiates OAuth 2.0 authentication flow with Bynder.

**Query Parameters:**
- `userId` (optional): User identifier (default: "default")

**Response:**
```json
{
  "success": true,
  "data": {
    "authUrl": "https://your-company.getbynder.com/api/v4/authentication/oauth2/auth?response_type=code&client_id=...",
    "state": "random_state_value",
    "message": "Redirect the user to the authorization URL"
  },
  "message": "Authorization URL generated successfully"
}
```

#### `GET /auth/callback`
Processes Bynder's return after user authorization.

**Query Parameters:**
- `code`: Authorization code from Bynder
- `state`: State parameter for CSRF validation
- `error` (optional): Authorization error

**Success Response:**
```json
{
  "success": true,
  "data": {
    "tokens": {
      "access_token": "eyJhbGciOiJSUzI1NiIsInR5cCI6IkpXVCJ9...",
      "token_type": "Bearer",
      "expires_in": 3600,
      "expires_at": "2024-01-01T12:00:00.000Z",
      "scope": "offline current user:read asset:read asset:write"
    },
      "message": "Authentication completed successfully"
  },
  "message": "Tokens obtained successfully. Use the access_token for API requests."
}
```

#### `GET /auth/status`
Checks the current authentication status.

**Query Parameters:**
- `userId` (optional): User identifier

**Response:**
```json
{
  "success": true,
  "data": {
    "authenticated": true,
    "tokenValid": true,
    "expiresAt": "2024-01-01T12:00:00.000Z",
    "scope": "offline current user:read asset:read asset:write"
  },
    "message": "User authenticated and tokens valid"
}
```

#### `POST /auth/refresh`
Renews access tokens using the refresh token.

**Query Parameters:**
- `userId` (optional): User identifier

**Response:**
```json
{
  "success": true,
  "data": {
    "tokens": {
      "access_token": "eyJhbGciOiJSUzI1NiIsInR5cCI6IkpXVCJ9...",
      "token_type": "Bearer",
      "expires_in": 3600,
      "expires_at": "2024-01-01T12:00:00.000Z",
      "scope": "offline current user:read asset:read asset:write"
    },
      "message": "Tokens renewed successfully"
  },
      "message": "Tokens renewed successfully"
}
```

#### `POST /auth/logout`
Revokes tokens and performs logout.

**Query Parameters:**
- `userId` (optional): User identifier

**Response:**
```json
{
  "success": true,
  "message": "Logout completed successfully"
}
```

### 📁 Assets

#### `GET /api/bynder/assets`
Searches assets in Bynder with optional filters.

**Query Parameters:**
- `q` (optional): Query string for search
- `tags` (optional): Tags separated by comma
- `type` (optional): File type (image, video, document, etc.)
- `limit` (optional): Maximum number of results (default: 50)
- `offset` (optional): Offset for pagination (default: 0)
- `sortBy` (optional): Field for sorting (dateCreated, dateModified, name, fileSize)
- `sortOrder` (optional): Sort order (asc, desc)

**Request Example:**
```bash
curl "http://localhost:3000/api/bynder/assets?q=logo&tags=branding,marketing&limit=10&sortBy=dateCreated&sortOrder=desc"
```

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": "12345",
      "name": "Company Logo",
      "description": "Main company logo for branding",
      "type": "image",
      "fileSize": 245760,
      "width": 1200,
      "height": 600,
      "dateCreated": "2024-01-01T10:00:00.000Z",
      "dateModified": "2024-01-01T10:00:00.000Z",
      "tags": ["branding", "marketing", "logo"],
      "metadata": {
        "altText": "Company Logo",
        "usage": "branding"
      },
      "thumbnails": {
        "mini": "https://cdn.getbynder.com/...",
        "thul": "https://cdn.getbynder.com/...",
        "webimage": "https://cdn.getbynder.com/...",
        "zerb": "https://cdn.getbynder.com/..."
      }
    }
  ],
  "message": "1 assets found"
}
```

#### `GET /api/bynder/assets/:id`
Gets a specific asset by ID.

**Path Parameters:**
- `id`: Asset ID

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "12345",
    "name": "Company Logo",
    "description": "Main company logo for branding",
    "type": "image",
    "fileSize": 245760,
    "width": 1200,
    "height": 600,
    "dateCreated": "2024-01-01T10:00:00.000Z",
    "dateModified": "2024-01-01T10:00:00.000Z",
    "tags": ["branding", "marketing", "logo"],
    "metadata": {
      "altText": "Company Logo",
      "usage": "branding"
    },
    "thumbnails": {
      "mini": "https://cdn.getbynder.com/...",
      "thul": "https://cdn.getbynder.com/...",
      "webimage": "https://cdn.getbynder.com/...",
      "zerb": "https://cdn.getbynder.com/..."
    }
  },
  "message": "Asset retrieved successfully"
}
```

#### `PUT /api/bynder/assets/:id`
Updates asset metadata.

**Path Parameters:**
- `id`: Asset ID

**Body (JSON):**
```json
{
  "name": "Updated Asset Name",
  "description": "Updated description",
  "tags": ["new", "tag", "list"],
  "metadata": {
    "altText": "Updated alt text",
    "usage": "updated usage"
  }
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "12345",
    "name": "Updated Asset Name",
    "description": "Updated description",
    "tags": ["new", "tag", "list"],
    "metadata": {
      "altText": "Updated alt text",
      "usage": "updated usage"
    }
  },
  "message": "Asset updated successfully"
}
```

#### `DELETE /api/bynder/assets/:id`
Removes an asset from Bynder.

**Path Parameters:**
- `id`: Asset ID

**Response:**
```json
{
  "success": true,
  "message": "Asset deleted successfully"
}
```

#### `GET /api/bynder/assets/:id/download`
Gets download URL for an asset.

**Path Parameters:**
- `id`: Asset ID

**Query Parameters:**
- `format` (optional): Specific format for download

**Response:**
```json
{
  "success": true,
  "data": {
    "downloadUrl": "https://cdn.getbynder.com/download/12345?token=..."
  },
  "message": "Download URL obtained successfully"
}
```

### 📚 Collections

#### `GET /api/bynder/collections`
Lists all user collections.

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": "67890",
      "name": "Marketing Assets",
      "description": "Collection of marketing materials",
      "dateCreated": "2024-01-01T10:00:00.000Z",
      "dateModified": "2024-01-01T10:00:00.000Z",
      "assetCount": 25,
      "assets": []
    }
  ],
  "message": "1 collections found"
}
```

#### `GET /api/bynder/collections/:id`
Gets a specific collection with its assets.

**Path Parameters:**
- `id`: Collection ID

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "67890",
    "name": "Marketing Assets",
    "description": "Collection of marketing materials",
    "dateCreated": "2024-01-01T10:00:00.000Z",
    "dateModified": "2024-01-01T10:00:00.000Z",
    "assetCount": 25,
    "assets": [
      {
        "id": "12345",
        "name": "Company Logo",
        "type": "image"
      }
    ]
  },
  "message": "Collection retrieved successfully"
}
```

### 📤 Upload

#### `POST /api/bynder/upload`
Uploads a file to Bynder (requires multer middleware).

**Body (multipart/form-data):**
- `file`: File to be uploaded
- `name`: Asset name
- `description` (optional): Description
- `tags` (optional): Tags separated by comma
- `metadata` (optional): Metadata in JSON
- `collectionId` (optional): Collection ID

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "new_asset_id",
    "name": "Uploaded File",
    "status": "uploaded"
  },
  "message": "File uploaded successfully"
}
```

### 🏥 Health Check

#### `GET /health`
Checks the application status.

**Response:**
```json
{
  "status": "OK",
  "timestamp": "2024-01-01T12:00:00.000Z",
  "uptime": 3600
}
```

## 🔧 Available Scripts

- `npm run dev` - Runs in development mode with hot reload
- `npm run build` - Compiles TypeScript to JavaScript
- `npm start` - Runs the compiled application
- `npm run lint` - Runs the linter
- `npm run lint:fix` - Automatically fixes linter issues

## 🔒 Security

- **Helmet** for security headers
- **CORS** configured
- **Input validation** in controllers
- **Centralized error handling**
- **Structured logs**

## 🚀 How to Run Locally

### 1. Initial Setup

```bash
# Clone the repository
git clone <repository-url>
cd bynder-functions

# Install dependencies
npm install

# Configure environment variables
cp env.example .env
# Edit the .env file with your Bynder credentials (or use mock mode)
```

### 2. Run in Development

```bash
npm run dev
```

The API will be available at `http://localhost:3000`

### 3. Test the API

#### With Mock Mode (Recommended for Testing)
```bash
# Check if the API is working
curl http://localhost:3000/health

# Get API information
curl http://localhost:3000/api/bynder

# Check mock mode status
curl http://localhost:3000/mock/stats

# Test authentication flow
curl http://localhost:3000/auth/login

# Test asset search
curl "http://localhost:3000/api/bynder/assets?q=logo&limit=5"

# Test specific asset
curl http://localhost:3000/api/bynder/assets/asset_001

# Test collections
curl http://localhost:3000/api/bynder/collections
```

#### Automated Testing Script
For comprehensive testing, use the provided test script:

```bash
# Make the script executable
chmod +x test-mock-api.sh

# Run the test script
./test-mock-api.sh
```

This script will:
- Test all API endpoints
- Simulate the complete OAuth flow
- Verify asset and collection operations
- Show detailed results with color-coded output

#### With Real Bynder Credentials
```bash
# Check if the API is working
curl http://localhost:3000/health

# Get API information
curl http://localhost:3000/api/bynder

# Start OAuth flow
curl http://localhost:3000/auth/login
```

## 📝 Usage Examples

### Complete Authentication Flow (Mock Mode)

#### 1. Start Login
```bash
curl "http://localhost:3000/auth/login"
```

**Response:**
```json
{
  "success": true,
  "data": {
    "authUrl": "http://localhost:3000/mock-auth?state=abc123def456&userId=default",
    "state": "abc123def456",
    "message": "Redirect the user to the authorization URL"
  }
}
```

#### 2. Authorize in Mock Page
Open the `authUrl` in your browser. You'll see a mock authorization page where you can:
- Click "Authorize Application" to simulate successful authorization
- Click "Deny Authorization" to simulate denial

#### 3. Automatic Callback
The mock page will redirect to:
```
http://localhost:3000/auth/callback?code=mock_auth_code_xyz789&state=abc123def456
```

#### 4. Check Status
```bash
curl "http://localhost:3000/auth/status"
```

**Response:**
```json
{
  "success": true,
  "data": {
    "authenticated": true,
    "tokenValid": true,
    "expiresAt": "2024-01-01T13:00:00.000Z",
    "scope": "offline current user:read current user:write asset:read asset:write collection:read collection:write"
  },
  "message": "User authenticated and tokens valid"
}
```

### Complete Authentication Flow (Real Bynder)

#### 1. Start Login
```bash
curl "http://localhost:3000/auth/login"
```

**Response:**
```json
{
  "success": true,
  "data": {
    "authUrl": "https://your-company.getbynder.com/api/v4/authentication/oauth2/auth?response_type=code&client_id=...",
    "state": "abc123def456",
    "message": "Redirect the user to the authorization URL"
  }
}
```

#### 2. Authorize in Bynder
Open the `authUrl` in your browser and authorize the application.

#### 3. Automatic Callback
Bynder will redirect to:
```
http://localhost:3000/auth/callback?code=AUTH_CODE&state=abc123def456
```

#### 4. Check Status
```bash
curl "http://localhost:3000/auth/status"
```

### Using API with Authentication

#### Search Assets
```bash
curl "http://localhost:3000/api/bynder/assets?q=logo&tags=branding&limit=5"
```

#### Get Specific Asset
```bash
curl "http://localhost:3000/api/bynder/assets/12345"
```

#### Update Asset
```bash
curl -X PUT "http://localhost:3000/api/bynder/assets/12345" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Updated Logo Name",
    "description": "Updated description",
    "tags": ["branding", "updated", "logo"]
  }'
```

#### List Collections
```bash
curl "http://localhost:3000/api/bynder/collections"
```

#### Get Download URL
```bash
curl "http://localhost:3000/api/bynder/assets/12345/download"
```

### Token Management

#### Renew Tokens
```bash
curl -X POST "http://localhost:3000/auth/refresh"
```

#### Logout
```bash
curl -X POST "http://localhost:3000/auth/logout"
```

## 🏢 Corporate Usage Considerations

### Security
- **Use HTTPS** in production
- **Configure CORS** appropriately for your domains
- **Implement rate limiting** to prevent abuse
- **Monitor** access attempts and tokens
- **Use short-lived tokens** with automatic refresh

### Scalability
- **Migrate tokens** to Redis or database
- **Implement cache** for frequently accessed assets
- **Use load balancer** for multiple instances
- **Configure centralized logs**

### Monitoring
- **Structured logs** for analysis
- **Performance and usage metrics**
- **Alerts** for authentication failures
- **API status dashboard**

### Backup and Recovery
- **Backup** OAuth configurations
- **Documentation** of emergency procedures
- **Disaster recovery tests**

## 🧪 Development

The project is configured with:
- **TypeScript** with strict settings
- **ESLint** for code quality
- **Path mapping** for clean imports
- **Hot reload** with ts-node-dev

## 📄 License

MIT