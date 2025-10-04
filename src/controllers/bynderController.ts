import { Request, Response } from 'express';
import { BynderService } from '../services/bynderService';
import { BynderConfig, BynderSearchParams, BynderUploadParams, ApiResponse } from '../types/bynder';

export class BynderController {
  private bynderService: BynderService | null = null;

  private getBynderService(): BynderService {
    if (!this.bynderService) {
      const config: BynderConfig = {
        baseUrl: process.env.BYNDER_BASE_URL || '',
        clientId: process.env.BYNDER_CLIENT_ID || '',
        clientSecret: process.env.BYNDER_CLIENT_SECRET || '',
        redirectUri: process.env.BYNDER_REDIRECT_URI || '',
        token: process.env.BYNDER_TOKEN || ''
      };

      this.bynderService = new BynderService(config);
    }
    return this.bynderService;
  }

  /**
   * API Information
   * GET /api/bynder
   */
  getApiInfo = async (req: Request, res: Response): Promise<void> => {
    const response: ApiResponse = {
      success: true,
      data: {
        name: 'Bynder API',
        version: '1.0.0',
        description: 'REST API for integration with Bynder Digital Asset Management',
        endpoints: {
          assets: {
            'GET /api/bynder/assets': 'Search assets with filters',
            'GET /api/bynder/assets/:id': 'Get specific asset by ID',
            'PUT /api/bynder/assets/:id': 'Update asset metadata',
            'DELETE /api/bynder/assets/:id': 'Delete asset',
            'GET /api/bynder/assets/:id/download': 'Get download URL'
          },
          collections: {
            'GET /api/bynder/collections': 'List all collections',
            'GET /api/bynder/collections/:id': 'Get specific collection by ID'
          },
          upload: {
            'POST /api/bynder/upload': 'Upload file (requires multipart/form-data)'
          }
        },
        parameters: {
          search: {
            q: 'Query string for search',
            tags: 'Tags separated by comma',
            type: 'File type',
            limit: 'Maximum number of results (default: 50)',
            offset: 'Offset for pagination (default: 0)',
            sortBy: 'Field for sorting (dateCreated, dateModified, name, fileSize)',
            sortOrder: 'Sort order (asc, desc)'
          }
        }
      },
      message: 'Bynder API working correctly'
    };

    res.status(200).json(response);
  };

  /**
   * Search assets
   * GET /api/bynder/assets
   */
  searchAssets = async (req: Request, res: Response): Promise<void> => {
    try {
      const searchParams: BynderSearchParams = {
        query: req.query.q as string,
        tags: req.query.tags ? (req.query.tags as string).split(',') : undefined,
        type: req.query.type as string,
        limit: req.query.limit ? parseInt(req.query.limit as string) : 50,
        offset: req.query.offset ? parseInt(req.query.offset as string) : 0,
        sortBy: req.query.sortBy as any,
        sortOrder: req.query.sortOrder as any
      };

            const assets = await this.getBynderService().searchAssets(searchParams);

      const response: ApiResponse = {
        success: true,
        data: assets,
        message: `${assets.length} assets found`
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
   * Get specific asset
   * GET /api/bynder/assets/:id
   */
  getAsset = async (req: Request, res: Response): Promise<void> => {
    try {
      const { id } = req.params;

      if (!id) {
        const response: ApiResponse = {
          success: false,
          error: 'Asset ID is required'
        };
        res.status(400).json(response);
        return;
      }

            const asset = await this.getBynderService().getAsset(id);

      const response: ApiResponse = {
        success: true,
        data: asset,
        message: 'Asset retrieved successfully'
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
   * Get collections
   * GET /api/bynder/collections
   */
  getCollections = async (req: Request, res: Response): Promise<void> => {
    try {
            const collections = await this.getBynderService().getCollections();

      const response: ApiResponse = {
        success: true,
        data: collections,
        message: `${collections.length} collections found`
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
   * Get specific collection
   * GET /api/bynder/collections/:id
   */
  getCollection = async (req: Request, res: Response): Promise<void> => {
    try {
      const { id } = req.params;

      if (!id) {
        const response: ApiResponse = {
          success: false,
          error: 'Collection ID is required'
        };
        res.status(400).json(response);
        return;
      }

            const collection = await this.getBynderService().getCollection(id);

      const response: ApiResponse = {
        success: true,
        data: collection,
        message: 'Collection retrieved successfully'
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
   * Upload file
   * POST /api/bynder/upload
   */
  uploadAsset = async (req: Request, res: Response): Promise<void> => {
    try {
      // This endpoint requires upload middleware (multer)
      // For now, we return an informative error
      const response: ApiResponse = {
        success: false,
        error: 'Upload endpoint requires multer middleware configuration'
      };
      res.status(501).json(response);
    } catch (error) {
      const response: ApiResponse = {
        success: false,
        error: error instanceof Error ? error.message : 'Internal server error'
      };
      res.status(500).json(response);
    }
  };

  /**
   * Update asset
   * PUT /api/bynder/assets/:id
   */
  updateAsset = async (req: Request, res: Response): Promise<void> => {
    try {
      const { id } = req.params;
      const updates = req.body;

      if (!id) {
        const response: ApiResponse = {
          success: false,
          error: 'Asset ID is required'
        };
        res.status(400).json(response);
        return;
      }

            const updatedAsset = await this.getBynderService().updateAsset(id, updates);

      const response: ApiResponse = {
        success: true,
        data: updatedAsset,
        message: 'Asset updated successfully'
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
   * Delete asset
   * DELETE /api/bynder/assets/:id
   */
  deleteAsset = async (req: Request, res: Response): Promise<void> => {
    try {
      const { id } = req.params;

      if (!id) {
        const response: ApiResponse = {
          success: false,
          error: 'Asset ID is required'
        };
        res.status(400).json(response);
        return;
      }

            await this.getBynderService().deleteAsset(id);

      const response: ApiResponse = {
        success: true,
        message: 'Asset deleted successfully'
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
   * Get download URL
   * GET /api/bynder/assets/:id/download
   */
  getDownloadUrl = async (req: Request, res: Response): Promise<void> => {
    try {
      const { id } = req.params;
      const { format } = req.query;

      if (!id) {
        const response: ApiResponse = {
          success: false,
          error: 'Asset ID is required'
        };
        res.status(400).json(response);
        return;
      }

            const downloadUrl = await this.getBynderService().getDownloadUrl(id, format as string);

      const response: ApiResponse = {
        success: true,
        data: { downloadUrl },
        message: 'Download URL obtained successfully'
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
}
