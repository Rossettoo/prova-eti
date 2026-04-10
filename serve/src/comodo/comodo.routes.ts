import { Router } from "express";
import comodoController from "./comodo.controller";

const router = Router();
const caminho = "/comodo";

router.post(caminho, comodoController.criarComodo);
router.get(`${caminho}/:id`, comodoController.listarComodo);
router.get(caminho, comodoController.listarComodos);
router.put(`${caminho}/:id`, comodoController.atualizarComodo);
router.delete(`${caminho}/:id`, comodoController.deletarComodo);


export default router;
