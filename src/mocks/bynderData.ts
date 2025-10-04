import { BynderAsset, BynderCollection } from '../types/bynder';

// Mock assets data
export const mockAssets: BynderAsset[] = [
  {
    id: 'asset_001',
    name: 'Company Logo - Primary',
    description: 'Main company logo for branding and marketing materials',
    type: 'image',
    fileSize: 245760,
    width: 1200,
    height: 600,
    dateCreated: '2024-01-15T10:30:00.000Z',
    dateModified: '2024-01-20T14:45:00.000Z',
    tags: ['branding', 'logo', 'primary', 'marketing'],
    metadata: {
      altText: 'Company Logo - Primary Brand',
      usage: 'branding',
      colorProfile: 'RGB',
      format: 'PNG'
    },
    thumbnails: {
      mini: 'https://cdn.getbynder.com/mock/thumbnails/asset_001_mini.jpg',
      thul: 'https://cdn.getbynder.com/mock/thumbnails/asset_001_thul.jpg',
      webimage: 'https://cdn.getbynder.com/mock/thumbnails/asset_001_web.jpg',
      zerb: 'https://cdn.getbynder.com/mock/thumbnails/asset_001_zerb.jpg'
    },
    downloadUrl: 'https://cdn.getbynder.com/mock/downloads/asset_001.png'
  },
  {
    id: 'asset_002',
    name: 'Product Hero Image',
    description: 'Hero image for product landing pages and marketing campaigns',
    type: 'image',
    fileSize: 1024000,
    width: 1920,
    height: 1080,
    dateCreated: '2024-01-10T09:15:00.000Z',
    dateModified: '2024-01-18T16:20:00.000Z',
    tags: ['product', 'hero', 'marketing', 'landing-page'],
    metadata: {
      altText: 'Product Hero Image',
      usage: 'marketing',
      colorProfile: 'RGB',
      format: 'JPG'
    },
    thumbnails: {
      mini: 'https://cdn.getbynder.com/mock/thumbnails/asset_002_mini.jpg',
      thul: 'https://cdn.getbynder.com/mock/thumbnails/asset_002_thul.jpg',
      webimage: 'https://cdn.getbynder.com/mock/thumbnails/asset_002_web.jpg',
      zerb: 'https://cdn.getbynder.com/mock/thumbnails/asset_002_zerb.jpg'
    },
    downloadUrl: 'https://cdn.getbynder.com/mock/downloads/asset_002.jpg'
  },
  {
    id: 'asset_003',
    name: 'Brand Guidelines Document',
    description: 'Complete brand guidelines and style guide for the company',
    type: 'document',
    fileSize: 5120000,
    width: undefined,
    height: undefined,
    dateCreated: '2024-01-05T11:00:00.000Z',
    dateModified: '2024-01-22T13:30:00.000Z',
    tags: ['branding', 'guidelines', 'document', 'style-guide'],
    metadata: {
      altText: 'Brand Guidelines Document',
      usage: 'branding',
      format: 'PDF',
      pages: 45
    },
    thumbnails: {
      mini: 'https://cdn.getbynder.com/mock/thumbnails/asset_003_mini.jpg',
      thul: 'https://cdn.getbynder.com/mock/thumbnails/asset_003_thul.jpg',
      webimage: 'https://cdn.getbynder.com/mock/thumbnails/asset_003_web.jpg',
      zerb: 'https://cdn.getbynder.com/mock/thumbnails/asset_003_zerb.jpg'
    },
    downloadUrl: 'https://cdn.getbynder.com/mock/downloads/asset_003.pdf'
  },
  {
    id: 'asset_004',
    name: 'Product Demo Video',
    description: 'Product demonstration video for marketing and sales presentations',
    type: 'video',
    fileSize: 25600000,
    width: 1920,
    height: 1080,
    dateCreated: '2024-01-12T15:45:00.000Z',
    dateModified: '2024-01-19T10:15:00.000Z',
    tags: ['product', 'video', 'demo', 'marketing', 'sales'],
    metadata: {
      altText: 'Product Demo Video',
      usage: 'marketing',
      format: 'MP4',
      duration: 120,
      fps: 30
    },
    thumbnails: {
      mini: 'https://cdn.getbynder.com/mock/thumbnails/asset_004_mini.jpg',
      thul: 'https://cdn.getbynder.com/mock/thumbnails/asset_004_thul.jpg',
      webimage: 'https://cdn.getbynder.com/mock/thumbnails/asset_004_web.jpg',
      zerb: 'https://cdn.getbynder.com/mock/thumbnails/asset_004_zerb.jpg'
    },
    downloadUrl: 'https://cdn.getbynder.com/mock/downloads/asset_004.mp4'
  },
  {
    id: 'asset_005',
    name: 'Social Media Banner',
    description: 'Banner image for social media campaigns and posts',
    type: 'image',
    fileSize: 180000,
    width: 1200,
    height: 630,
    dateCreated: '2024-01-08T14:20:00.000Z',
    dateModified: '2024-01-21T09:30:00.000Z',
    tags: ['social-media', 'banner', 'marketing', 'campaign'],
    metadata: {
      altText: 'Social Media Banner',
      usage: 'social-media',
      colorProfile: 'RGB',
      format: 'JPG'
    },
    thumbnails: {
      mini: 'https://cdn.getbynder.com/mock/thumbnails/asset_005_mini.jpg',
      thul: 'https://cdn.getbynder.com/mock/thumbnails/asset_005_thul.jpg',
      webimage: 'https://cdn.getbynder.com/mock/thumbnails/asset_005_web.jpg',
      zerb: 'https://cdn.getbynder.com/mock/thumbnails/asset_005_zerb.jpg'
    },
    downloadUrl: 'https://cdn.getbynder.com/mock/downloads/asset_005.jpg'
  },
  {
    id: 'asset_006',
    name: 'Icon Set - UI Elements',
    description: 'Complete icon set for user interface elements and applications',
    type: 'image',
    fileSize: 320000,
    width: 512,
    height: 512,
    dateCreated: '2024-01-03T12:00:00.000Z',
    dateModified: '2024-01-17T11:45:00.000Z',
    tags: ['icons', 'ui', 'interface', 'design-system'],
    metadata: {
      altText: 'Icon Set - UI Elements',
      usage: 'ui-design',
      colorProfile: 'RGB',
      format: 'SVG'
    },
    thumbnails: {
      mini: 'https://cdn.getbynder.com/mock/thumbnails/asset_006_mini.jpg',
      thul: 'https://cdn.getbynder.com/mock/thumbnails/asset_006_thul.jpg',
      webimage: 'https://cdn.getbynder.com/mock/thumbnails/asset_006_web.jpg',
      zerb: 'https://cdn.getbynder.com/mock/thumbnails/asset_006_zerb.jpg'
    },
    downloadUrl: 'https://cdn.getbynder.com/mock/downloads/asset_006.svg'
  }
];

// Mock collections data
export const mockCollections: BynderCollection[] = [
  {
    id: 'collection_001',
    name: 'Marketing Assets',
    description: 'Collection of all marketing materials and promotional content',
    dateCreated: '2024-01-01T08:00:00.000Z',
    dateModified: '2024-01-22T17:30:00.000Z',
    assetCount: 4,
    assets: [
      {
        id: 'asset_001',
        name: 'Company Logo - Primary',
        type: 'image'
      },
      {
        id: 'asset_002',
        name: 'Product Hero Image',
        type: 'image'
      },
      {
        id: 'asset_004',
        name: 'Product Demo Video',
        type: 'video'
      },
      {
        id: 'asset_005',
        name: 'Social Media Banner',
        type: 'image'
      }
    ]
  },
  {
    id: 'collection_002',
    name: 'Brand Guidelines',
    description: 'Official brand guidelines and style documentation',
    dateCreated: '2024-01-02T10:15:00.000Z',
    dateModified: '2024-01-22T13:30:00.000Z',
    assetCount: 2,
    assets: [
      {
        id: 'asset_001',
        name: 'Company Logo - Primary',
        type: 'image'
      },
      {
        id: 'asset_003',
        name: 'Brand Guidelines Document',
        type: 'document'
      }
    ]
  },
  {
    id: 'collection_003',
    name: 'UI Design System',
    description: 'User interface design elements and components',
    dateCreated: '2024-01-04T14:30:00.000Z',
    dateModified: '2024-01-17T11:45:00.000Z',
    assetCount: 1,
    assets: [
      {
        id: 'asset_006',
        name: 'Icon Set - UI Elements',
        type: 'image'
      }
    ]
  }
];

// Mock user data
export const mockUser = {
  id: 'user_001',
  name: 'John Doe',
  email: 'john.doe@company.com',
  role: 'Marketing Manager',
  isActive: true,
  permissions: [
    'asset:read',
    'asset:write',
    'collection:read',
    'collection:write'
  ]
};

// Mock OAuth tokens
export const mockTokens = {
  access_token: 'mock_access_token_12345abcdef',
  refresh_token: 'mock_refresh_token_67890ghijkl',
  token_type: 'Bearer',
  expires_in: 3600,
  expires_at: Date.now() + (3600 * 1000),
  scope: 'offline current user:read current user:write asset:read asset:write collection:read collection:write'
};

// Helper function to simulate API delay
export const simulateApiDelay = (min: number = 100, max: number = 500): Promise<void> => {
  const delay = Math.random() * (max - min) + min;
  return new Promise(resolve => setTimeout(resolve, delay));
};

// Helper function to generate mock asset ID
export const generateMockAssetId = (): string => {
  return `asset_${String(Math.floor(Math.random() * 10000)).padStart(3, '0')}`;
};

// Helper function to generate mock collection ID
export const generateMockCollectionId = (): string => {
  return `collection_${String(Math.floor(Math.random() * 1000)).padStart(3, '0')}`;
};
