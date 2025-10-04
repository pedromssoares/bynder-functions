// Tipos para integração com Bynder API

export interface BynderConfig {
  baseUrl: string;
  clientId: string;
  clientSecret: string;
  redirectUri: string;
  token: string;
}

export interface BynderAsset {
  id: string;
  name: string;
  description?: string;
  type: string;
  fileSize: number;
  width?: number;
  height?: number;
  dateCreated: string;
  dateModified: string;
  tags: string[];
  metadata: Record<string, any>;
  thumbnails: {
    mini: string;
    thul: string;
    webimage: string;
    zerb: string;
  };
  downloadUrl?: string;
}

export interface BynderCollection {
  id: string;
  name: string;
  description?: string;
  dateCreated: string;
  dateModified: string;
  assetCount: number;
  assets: BynderAsset[];
}

export interface BynderUser {
  id: string;
  name: string;
  email: string;
  role: string;
  isActive: boolean;
}

export interface BynderSearchParams {
  query?: string;
  tags?: string[];
  type?: string;
  limit?: number;
  offset?: number;
  sortBy?: 'dateCreated' | 'dateModified' | 'name' | 'fileSize';
  sortOrder?: 'asc' | 'desc';
}

export interface BynderUploadParams {
  name: string;
  description?: string;
  tags?: string[];
  metadata?: Record<string, any>;
  collectionId?: string;
}

export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
  pagination?: {
    total: number;
    limit: number;
    offset: number;
    hasMore: boolean;
  };
}
