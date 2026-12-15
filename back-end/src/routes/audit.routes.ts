import { Router } from 'express';
import { auditController } from '../controllers/audit.controller.js';
import { requireAuth } from '../middlewares/authMiddlewares.js';
import { requiredAdmin } from '../middlewares/requiredAdmin.js';
import { asyncHandler } from '../utils/asyncHandler.js';

const router = Router();
// Middleware para definir o cabeçalho Cache-Control, a fim de impedir o armazenamento em cache de logs de auditoria. Isso impede que informações sensíveis de auditoria sejam armazenadas em cache no navegador ou em caches intermediários, garantindo que cada solicitação obtenha os dados mais recentes e protegendo a privacidade e a segurança das informações de auditoria.
router.use((_req, res, next) => {
  res.setHeader('Cache-Control', 'private, no-store, no-cache, must-revalidate, max-age=0');
  next();
});
router.use(requireAuth, requiredAdmin);
router.get('/', asyncHandler(auditController.list));
export default router;
