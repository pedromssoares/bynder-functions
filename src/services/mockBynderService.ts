import { BynderAsset, BynderCollection, BynderSearchParams, BynderUploadParams } from '../types/bynder';
import { 
  mockAssets, 
  mockCollections, 
  simulateApiDelay, 
  generateMockAssetId, 
  generateMockCollectionId 
} from '../mocks/bynderData';

export class MockBynderService {
  private assets: BynderAsset[] = [...mockAssets];
  private collections: BynderCollection[] = [...mockCollections];

  /**
   * Search assets in Bynder with optional filters
   */
  async searchAssets(params: BynderSearchParams = {}): Promise<BynderAsset[]> {
    await simulateApiDelay();
    
    let filteredAssets = [...this.assets];

    // Apply query filter
    if (params.query) {
      const query = params.query.toLowerCase();
      filteredAssets = filteredAssets.filter(asset => 
        asset.name.toLowerCase().includes(query) ||
        asset.description?.toLowerCase().includes(query) ||
        asset.tags.some(tag => tag.toLowerCase().includes(query))
      );
    }

    // Apply tags filter
    if (params.tags && params.tags.length > 0) {
      filteredAssets = filteredAssets.filter(asset =>
        params.tags!.some(tag => asset.tags.includes(tag))
      );
    }

    // Apply type filter
    if (params.type) {
      filteredAssets = filteredAssets.filter(asset => asset.type === params.type);
    }

    // Apply sorting
    if (params.sortBy) {
      filteredAssets.sort((a, b) => {
        let aValue: any, bValue: any;
        
        switch (params.sortBy) {
          case 'dateCreated':
            aValue = new Date(a.dateCreated).getTime();
            bValue = new Date(b.dateCreated).getTime();
            break;
          case 'dateModified':
            aValue = new Date(a.dateModified).getTime();
            bValue = new Date(b.dateModified).getTime();
            break;
          case 'name':
            aValue = a.name.toLowerCase();
            bValue = b.name.toLowerCase();
            break;
          case 'fileSize':
            aValue = a.fileSize;
            bValue = b.fileSize;
            break;
          default:
            return 0;
        }

        if (params.sortOrder === 'asc') {
          return aValue > bValue ? 1 : -1;
        } else {
          return aValue < bValue ? 1 : -1;
        }
      });
    }

    // Apply pagination
    const offset = params.offset || 0;
    const limit = params.limit || 50;
    
    return filteredAssets.slice(offset, offset + limit);
  }

  /**
   * Get specific asset by ID
   */
  async getAsset(assetId: string): Promise<BynderAsset> {
    await simulateApiDelay();
    
    const asset = this.assets.find(a => a.id === assetId);
    if (!asset) {
      throw new Error(`Asset with ID ${assetId} not found`);
    }
    
    return asset;
  }

  /**
   * Get user collections
   */
  async getCollections(): Promise<BynderCollection[]> {
    await simulateApiDelay();
    return [...this.collections];
  }

  /**
   * Get specific collection by ID
   */
  async getCollection(collectionId: string): Promise<BynderCollection> {
    await simulateApiDelay();
    
    const collection = this.collections.find(c => c.id === collectionId);
    if (!collection) {
      throw new Error(`Collection with ID ${collectionId} not found`);
    }
    
    return collection;
  }

  /**
   * Upload file to Bynder
   */
  async uploadAsset(file: Buffer, filename: string, params: BynderUploadParams): Promise<BynderAsset> {
    await simulateApiDelay(500, 1500); // Longer delay for upload simulation
    
    const newAsset: BynderAsset = {
      id: generateMockAssetId(),
      name: params.name,
      description: params.description || '',
      type: this.getFileType(filename),
      fileSize: file.length,
      width: this.getImageDimensions(filename).width,
      height: this.getImageDimensions(filename).height,
      dateCreated: new Date().toISOString(),
      dateModified: new Date().toISOString(),
      tags: params.tags || [],
      metadata: params.metadata || {},
      thumbnails: {
        mini: `https://cdn.getbynder.com/mock/thumbnails/${generateMockAssetId()}_mini.jpg`,
        thul: `https://cdn.getbynder.com/mock/thumbnails/${generateMockAssetId()}_thul.jpg`,
        webimage: `https://cdn.getbynder.com/mock/thumbnails/${generateMockAssetId()}_web.jpg`,
        zerb: `https://cdn.getbynder.com/mock/thumbnails/${generateMockAssetId()}_zerb.jpg`
      },
      downloadUrl: `https://cdn.getbynder.com/mock/downloads/${filename}`
    };

    this.assets.push(newAsset);
    
    // Add to collection if specified
    if (params.collectionId) {
      const collection = this.collections.find(c => c.id === params.collectionId);
      if (collection) {
        collection.assets.push({
          id: newAsset.id,
          name: newAsset.name,
          type: newAsset.type
        });
        collection.assetCount = collection.assets.length;
        collection.dateModified = new Date().toISOString();
      }
    }

    return newAsset;
  }

  /**
   * Update asset metadata
   */
  async updateAsset(assetId: string, updates: Partial<BynderUploadParams>): Promise<BynderAsset> {
    await simulateApiDelay();
    
    const assetIndex = this.assets.findIndex(a => a.id === assetId);
    if (assetIndex === -1) {
      throw new Error(`Asset with ID ${assetId} not found`);
    }

    const asset = this.assets[assetIndex];
    
    // Update asset properties
    if (updates.name) asset.name = updates.name;
    if (updates.description) asset.description = updates.description;
    if (updates.tags) asset.tags = updates.tags;
    if (updates.metadata) asset.metadata = { ...asset.metadata, ...updates.metadata };
    
    asset.dateModified = new Date().toISOString();
    
    return asset;
  }

  /**
   * Delete asset
   */
  async deleteAsset(assetId: string): Promise<boolean> {
    await simulateApiDelay();
    
    const assetIndex = this.assets.findIndex(a => a.id === assetId);
    if (assetIndex === -1) {
      throw new Error(`Asset with ID ${assetId} not found`);
    }

    // Remove from assets array
    this.assets.splice(assetIndex, 1);
    
    // Remove from collections
    this.collections.forEach(collection => {
      const assetInCollectionIndex = collection.assets.findIndex(a => a.id === assetId);
      if (assetInCollectionIndex !== -1) {
        collection.assets.splice(assetInCollectionIndex, 1);
        collection.assetCount = collection.assets.length;
        collection.dateModified = new Date().toISOString();
      }
    });

    return true;
  }

  /**
   * Get asset download URL
   */
  async getDownloadUrl(assetId: string, format?: string): Promise<string> {
    await simulateApiDelay();
    
    const asset = this.assets.find(a => a.id === assetId);
    if (!asset) {
      throw new Error(`Asset with ID ${assetId} not found`);
    }

    const baseUrl = asset.downloadUrl || `https://cdn.getbynder.com/mock/downloads/${assetId}`;
    const token = 'mock_download_token_' + Math.random().toString(36).substring(7);
    
    return `${baseUrl}?token=${token}&format=${format || 'original'}`;
  }

  /**
   * Helper method to determine file type from filename
   */
  private getFileType(filename: string): string {
    const extension = filename.split('.').pop()?.toLowerCase();
    
    switch (extension) {
      case 'jpg':
      case 'jpeg':
      case 'png':
      case 'gif':
      case 'svg':
      case 'webp':
        return 'image';
      case 'mp4':
      case 'avi':
      case 'mov':
      case 'wmv':
        return 'video';
      case 'pdf':
      case 'doc':
      case 'docx':
      case 'txt':
        return 'document';
      case 'mp3':
      case 'wav':
      case 'aac':
        return 'audio';
      default:
        return 'document';
    }
  }

  /**
   * Helper method to get mock image dimensions
   */
  private getImageDimensions(filename: string): { width?: number; height?: number } {
    const extension = filename.split('.').pop()?.toLowerCase();
    
    if (['jpg', 'jpeg', 'png', 'gif', 'svg', 'webp'].includes(extension || '')) {
      // Return random but realistic dimensions
      const widths = [800, 1200, 1920, 2560];
      const heights = [600, 800, 1080, 1440];
      
      return {
        width: widths[Math.floor(Math.random() * widths.length)],
        height: heights[Math.floor(Math.random() * heights.length)]
      };
    }
    
    return {};
  }

  /**
   * Get mock service statistics
   */
  getStats(): { totalAssets: number; totalCollections: number; totalSize: number } {
    const totalSize = this.assets.reduce((sum, asset) => sum + asset.fileSize, 0);
    
    return {
      totalAssets: this.assets.length,
      totalCollections: this.collections.length,
      totalSize
    };
  }
}
