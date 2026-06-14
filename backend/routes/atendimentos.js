import router from 'express';
import {
  listarAtendimentos,
  getMetricas,
} from '../controllers/atendimentosController.js';

const atendimentosRouter = router();

atendimentosRouter.get('/metricas', getMetricas);
atendimentosRouter.get('/', listarAtendimentos);

export { atendimentosRouter };