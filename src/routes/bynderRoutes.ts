import { Router } from 'express';
import { BynderController } from '../controllers/bynderController';

const router = Router();
const bynderController = new BynderController();

// Rota raiz da API Bynder
router.get('/', bynderController.getApiInfo);

// Rotas para assets
router.get('/assets', bynderController.searchAssets);
router.get('/assets/:id', bynderController.getAsset);
router.put('/assets/:id', bynderController.updateAsset);
router.delete('/assets/:id', bynderController.deleteAsset);
router.get('/assets/:id/download', bynderController.getDownloadUrl);

// Rotas para coleções
router.get('/collections', bynderController.getCollections);
router.get('/collections/:id', bynderController.getCollection);

// Rota para upload (requer middleware multer)
router.post('/upload', bynderController.uploadAsset);

export { router as bynderRoutes };
