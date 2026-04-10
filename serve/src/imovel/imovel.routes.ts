import { Router } from 'express';
import ImovelController from '../imovel/imovel.controller'; 

const router = Router();


router.get('/imovel', ImovelController.listarimoveis); 
router.get('/imovel/:id', ImovelController.listarImovel); 
router.post('/imovel', ImovelController.criarImovel);
router.put('/imovel/:id', ImovelController.atualizarimovel);
router.delete('/imovel/:id', ImovelController.deletarImovel)



export default router;




