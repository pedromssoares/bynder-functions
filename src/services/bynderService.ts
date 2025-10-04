import axios, { AxiosInstance, AxiosResponse } from 'axios';
import { BynderConfig, BynderAsset, BynderCollection, BynderSearchParams, BynderUploadParams } from '../types/bynder';
import { AuthService } from './authService';
import { MockBynderService } from './mockBynderService';

export class BynderService {
  private client: AxiosInstance;
  private config: BynderConfig;
  private authService: AuthService;
  private mockService: MockBynderService;
  private useMock: boolean;

  constructor(config: BynderConfig, authService?: AuthService) {
    this.config = config;
    this.authService = authService || new AuthService(config);
    this.mockService = new MockBynderService();
    this.useMock = process.env.USE_MOCK === 'true';
    
    console.log('🔧 BynderService initialized:');
    console.log('  - USE_MOCK:', process.env.USE_MOCK);
    console.log('  - NODE_ENV:', process.env.NODE_ENV);
    console.log('  - useMock:', this.useMock);
    
    this.client = axios.create({
      baseURL: config.baseUrl,
      headers: {
        'Content-Type': 'application/json',
        'User-Agent': 'Bynder-API-Client/1.0'
      },
      timeout: 30000
    });

    // Interceptor to add authorization token dynamically
    this.client.interceptors.request.use(
      async (config) => {
        try {
          const accessToken = await this.authService.getValidAccessToken();
          config.headers.Authorization = `Bearer ${accessToken}`;
        } catch (error) {
          console.warn('Token not available, using static token:', error);
          if (this.config.token) {
            config.headers.Authorization = `Bearer ${this.config.token}`;
          }
        }
        return config;
      },
      (error) => Promise.reject(error)
    );

    // Interceptor for error handling
    this.client.interceptors.response.use(
      (response) => response,
      (error) => {
        console.error('Bynder API Error:', error.response?.data || error.message);
        throw error;
      }
    );
  }

  /**
   * Search assets in Bynder
   */
  async searchAssets(params: BynderSearchParams = {}): Promise<BynderAsset[]> {
    console.log('🔧 searchAssets called, useMock:', this.useMock);
    if (this.useMock) {
      console.log('🔧 Using mock data for searchAssets');
      return this.mockService.searchAssets(params);
    }

    try {
      const response: AxiosResponse<{ data: BynderAsset[] }> = await this.client.get('/v4/media', {
        params: {
          q: params.query,
          tags: params.tags?.join(','),
          type: params.type,
          limit: params.limit || 50,
          offset: params.offset || 0,
          sortBy: params.sortBy || 'dateCreated',
          sortOrder: params.sortOrder || 'desc'
        }
      });

      return response.data.data || [];
    } catch (error) {
      console.error('Error searching assets:', error);
      throw new Error('Failed to search assets in Bynder');
    }
  }

  /**
   * Get specific asset by ID
   */
  async getAsset(assetId: string): Promise<BynderAsset> {
    if (this.useMock) {
      console.log('🔧 Using mock data for getAsset');
      return this.mockService.getAsset(assetId);
    }

    try {
      const response: AxiosResponse<BynderAsset> = await this.client.get(`/v4/media/${assetId}`);
      return response.data;
    } catch (error) {
      console.error(`Error getting asset ${assetId}:`, error);
      throw new Error(`Failed to get asset ${assetId}`);
    }
  }

  /**
   * Get user collections
   */
  async getCollections(): Promise<BynderCollection[]> {
    if (this.useMock) {
      console.log('🔧 Using mock data for getCollections');
      return this.mockService.getCollections();
    }

    try {
      const response: AxiosResponse<{ data: BynderCollection[] }> = await this.client.get('/v4/collections');
      return response.data.data || [];
    } catch (error) {
      console.error('Error getting collections:', error);
      throw new Error('Failed to get collections from Bynder');
    }
  }

  /**
   * Get specific collection by ID
   */
  async getCollection(collectionId: string): Promise<BynderCollection> {
    if (this.useMock) {
      console.log('🔧 Using mock data for getCollection');
      return this.mockService.getCollection(collectionId);
    }

    try {
      const response: AxiosResponse<BynderCollection> = await this.client.get(`/v4/collections/${collectionId}`);
      return response.data;
    } catch (error) {
      console.error(`Error getting collection ${collectionId}:`, error);
      throw new Error(`Failed to get collection ${collectionId}`);
    }
  }

  /**
   * Upload file to Bynder
   */
  async uploadAsset(file: Buffer, filename: string, params: BynderUploadParams): Promise<BynderAsset> {
    if (this.useMock) {
      console.log('🔧 Using mock data for uploadAsset');
      return this.mockService.uploadAsset(file, filename, params);
    }

    try {
      const formData = new FormData();
      formData.append('file', new Blob([file]), filename);
      formData.append('name', params.name);
      
      if (params.description) {
        formData.append('description', params.description);
      }
      
      if (params.tags && params.tags.length > 0) {
        formData.append('tags', params.tags.join(','));
      }
      
      if (params.metadata) {
        formData.append('metadata', JSON.stringify(params.metadata));
      }
      
      if (params.collectionId) {
        formData.append('collectionId', params.collectionId);
      }

      const response: AxiosResponse<BynderAsset> = await this.client.post('/v4/media', formData, {
        headers: {
          'Content-Type': 'multipart/form-data'
        }
      });

      return response.data;
    } catch (error) {
      console.error('Error uploading:', error);
      throw new Error('Failed to upload to Bynder');
    }
  }

  /**
   * Update asset metadata
   */
  async updateAsset(assetId: string, updates: Partial<BynderUploadParams>): Promise<BynderAsset> {
    if (this.useMock) {
      console.log('🔧 Using mock data for updateAsset');
      return this.mockService.updateAsset(assetId, updates);
    }

    try {
      const response: AxiosResponse<BynderAsset> = await this.client.put(`/v4/media/${assetId}`, updates);
      return response.data;
    } catch (error) {
      console.error(`Error updating asset ${assetId}:`, error);
      throw new Error(`Failed to update asset ${assetId}`);
    }
  }

  /**
   * Delete asset
   */
  async deleteAsset(assetId: string): Promise<boolean> {
    if (this.useMock) {
      console.log('🔧 Using mock data for deleteAsset');
      return this.mockService.deleteAsset(assetId);
    }

    try {
      await this.client.delete(`/v4/media/${assetId}`);
      return true;
    } catch (error) {
      console.error(`Error deleting asset ${assetId}:`, error);
      throw new Error(`Failed to delete asset ${assetId}`);
    }
  }

  /**
   * Get asset download URL
   */
  async getDownloadUrl(assetId: string, format?: string): Promise<string> {
    if (this.useMock) {
      console.log('🔧 Using mock data for getDownloadUrl');
      return this.mockService.getDownloadUrl(assetId, format);
    }

    try {
      const response: AxiosResponse<{ url: string }> = await this.client.get(`/v4/media/${assetId}/download`, {
        params: { format }
      });
      return response.data.url;
    } catch (error) {
      console.error(`Error getting download URL ${assetId}:`, error);
      throw new Error(`Failed to get download URL ${assetId}`);
    }
  }
}
