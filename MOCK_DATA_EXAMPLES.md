# Mock Data Examples

This document provides examples of the mock data available when running the API in mock mode.

## 🎭 Mock Assets

The API includes 6 sample assets with different types and metadata:

### Asset 001 - Company Logo
```json
{
  "id": "asset_001",
  "name": "Company Logo - Primary",
  "description": "Main company logo for branding and marketing materials",
  "type": "image",
  "fileSize": 245760,
  "width": 1200,
  "height": 600,
  "dateCreated": "2024-01-15T10:30:00.000Z",
  "dateModified": "2024-01-20T14:45:00.000Z",
  "tags": ["branding", "logo", "primary", "marketing"],
  "metadata": {
    "altText": "Company Logo - Primary Brand",
    "usage": "branding",
    "colorProfile": "RGB",
    "format": "PNG"
  },
  "thumbnails": {
    "mini": "https://cdn.getbynder.com/mock/thumbnails/asset_001_mini.jpg",
    "thul": "https://cdn.getbynder.com/mock/thumbnails/asset_001_thul.jpg",
    "webimage": "https://cdn.getbynder.com/mock/thumbnails/asset_001_web.jpg",
    "zerb": "https://cdn.getbynder.com/mock/thumbnails/asset_001_zerb.jpg"
  },
  "downloadUrl": "https://cdn.getbynder.com/mock/downloads/asset_001.png"
}
```

### Asset 002 - Product Hero Image
```json
{
  "id": "asset_002",
  "name": "Product Hero Image",
  "description": "Hero image for product landing pages and marketing campaigns",
  "type": "image",
  "fileSize": 1024000,
  "width": 1920,
  "height": 1080,
  "dateCreated": "2024-01-10T09:15:00.000Z",
  "dateModified": "2024-01-18T16:20:00.000Z",
  "tags": ["product", "hero", "marketing", "landing-page"],
  "metadata": {
    "altText": "Product Hero Image",
    "usage": "marketing",
    "colorProfile": "RGB",
    "format": "JPG"
  }
}
```

### Asset 003 - Brand Guidelines Document
```json
{
  "id": "asset_003",
  "name": "Brand Guidelines Document",
  "description": "Complete brand guidelines and style guide for the company",
  "type": "document",
  "fileSize": 5120000,
  "width": null,
  "height": null,
  "dateCreated": "2024-01-05T11:00:00.000Z",
  "dateModified": "2024-01-22T13:30:00.000Z",
  "tags": ["branding", "guidelines", "document", "style-guide"],
  "metadata": {
    "altText": "Brand Guidelines Document",
    "usage": "branding",
    "format": "PDF",
    "pages": 45
  }
}
```

### Asset 004 - Product Demo Video
```json
{
  "id": "asset_004",
  "name": "Product Demo Video",
  "description": "Product demonstration video for marketing and sales presentations",
  "type": "video",
  "fileSize": 25600000,
  "width": 1920,
  "height": 1080,
  "dateCreated": "2024-01-12T15:45:00.000Z",
  "dateModified": "2024-01-19T10:15:00.000Z",
  "tags": ["product", "video", "demo", "marketing", "sales"],
  "metadata": {
    "altText": "Product Demo Video",
    "usage": "marketing",
    "format": "MP4",
    "duration": 120,
    "fps": 30
  }
}
```

## 📚 Mock Collections

The API includes 3 sample collections:

### Collection 001 - Marketing Assets
```json
{
  "id": "collection_001",
  "name": "Marketing Assets",
  "description": "Collection of all marketing materials and promotional content",
  "dateCreated": "2024-01-01T08:00:00.000Z",
  "dateModified": "2024-01-22T17:30:00.000Z",
  "assetCount": 4,
  "assets": [
    {
      "id": "asset_001",
      "name": "Company Logo - Primary",
      "type": "image"
    },
    {
      "id": "asset_002",
      "name": "Product Hero Image",
      "type": "image"
    },
    {
      "id": "asset_004",
      "name": "Product Demo Video",
      "type": "video"
    },
    {
      "id": "asset_005",
      "name": "Social Media Banner",
      "type": "image"
    }
  ]
}
```

### Collection 002 - Brand Guidelines
```json
{
  "id": "collection_002",
  "name": "Brand Guidelines",
  "description": "Official brand guidelines and style documentation",
  "dateCreated": "2024-01-02T10:15:00.000Z",
  "dateModified": "2024-01-22T13:30:00.000Z",
  "assetCount": 2,
  "assets": [
    {
      "id": "asset_001",
      "name": "Company Logo - Primary",
      "type": "image"
    },
    {
      "id": "asset_003",
      "name": "Brand Guidelines Document",
      "type": "document"
    }
  ]
}
```

## 🔐 Mock OAuth Tokens

When using mock mode, the OAuth flow generates realistic token responses:

```json
{
  "access_token": "mock_access_token_12345abcdef",
  "refresh_token": "mock_refresh_token_67890ghijkl",
  "token_type": "Bearer",
  "expires_in": 3600,
  "expires_at": 1704110400000,
  "scope": "offline current user:read current user:write asset:read asset:write collection:read collection:write"
}
```

## 🧪 Testing Scenarios

### Search Scenarios
- **Search by query**: `?q=logo` - Returns assets with "logo" in name, description, or tags
- **Search by type**: `?type=image` - Returns only image assets
- **Search by tags**: `?tags=branding,marketing` - Returns assets with specific tags
- **Combined search**: `?q=product&type=video&limit=2` - Complex search with multiple filters

### Filtering and Sorting
- **Sort by date**: `?sortBy=dateCreated&sortOrder=desc`
- **Sort by name**: `?sortBy=name&sortOrder=asc`
- **Sort by file size**: `?sortBy=fileSize&sortOrder=desc`
- **Pagination**: `?limit=3&offset=0`

### Asset Operations
- **Get asset**: `/api/bynder/assets/asset_001`
- **Update asset**: `PUT /api/bynder/assets/asset_001` with JSON body
- **Delete asset**: `DELETE /api/bynder/assets/asset_001`
- **Download URL**: `/api/bynder/assets/asset_001/download?format=original`

## 🎯 Mock Behavior

### Realistic Delays
- **Search operations**: 100-500ms delay
- **Upload operations**: 500-1500ms delay
- **Token operations**: 100-800ms delay

### Error Simulation
- **Invalid asset ID**: Returns 404 error
- **Invalid collection ID**: Returns 404 error
- **Expired OAuth state**: Returns authentication error
- **Invalid file format**: Returns validation error

### Data Persistence
- **In-memory storage**: Data persists during server session
- **Asset updates**: Changes are reflected in subsequent requests
- **Collection updates**: Asset additions/removals update collection counts
- **Token management**: Tokens are stored and can be refreshed/revoked

## 🔄 Mock OAuth Flow

1. **Start login**: `GET /auth/login` returns mock authorization URL
2. **Mock authorization page**: `GET /mock-auth` shows authorization interface
3. **User interaction**: Click "Authorize" or "Deny" buttons
4. **Callback simulation**: Automatic redirect to `/auth/callback`
5. **Token generation**: Mock tokens are created and stored
6. **API access**: Use tokens for subsequent API calls

This mock system provides a complete development environment without requiring real Bynder credentials!
