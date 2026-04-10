import { Request, Response } from "express";
import ImovelRepository from './imovel.repository';

class ImovelController{
    async criarImovel(req: Request, res: Response){
        try {
            const imovel = await ImovelRepository.create(req.body);
            res.status(201).json(imovel);
        } catch (error: any) {
            res.status(400).json({message: error.message});
        }
    }
    
   async listarImovel(req: Request, res: Response){
        try {
            const imovel = await ImovelRepository.findByID(req.params.id as string);
            res.status(200).json(imovel);
        } catch (error: any) {
            res.status(500).json({message: error.message})
            
        }
    }

      async listarimoveis(req: Request, res: Response){
        try {
            const imovel = await ImovelRepository.findAll();
            res.status(201).json(imovel)
        } catch (error: any) {
            res.status(400).json({message: error.message})
        }
    }

       async atualizarimovel(req: Request, res: Response){
        try {
            const imovel = await ImovelRepository.update(req.body, req.params.id as string);
            res.status(201).json(imovel)
        } catch (error: any) {
            res.status(400).json({message: error.message})
            
        }
    }

    async deletarImovel(req: Request, res: Response){
        try {
            const imovel = await ImovelRepository.delete(req.params.id as string);
            res.status(201).json(imovel)
        } catch (error: any) {
            res.status(400).json({message: error.message})            
        }
    }
}


    export default new ImovelController();










