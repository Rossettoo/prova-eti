import { Request, Response } from "express";
import comodoRepository from "./comodo.repository";


class ComodoController{
    async criarComodo(req: Request, res: Response){
        try {
            const comodo = await comodoRepository.create(req.body);
            res.status(201).json(comodo)
        } catch (error: any) {
            res.status(400).json({message: error.message})            
        }
    }
    async listarComodo(req: Request, res: Response){
        try {
            const comodo = await comodoRepository.findByID(req.params.id as string)
            res.status(201).json (comodo)
        } catch (error: any) {
            res.status(400).json({message: error.message})
        }
    }

    async listarComodos(req: Request, res: Response){
        try {
            const comodo = await comodoRepository.findAll();
            res.status(201).json(comodo)
        } catch (error: any) {
            res.status(400).json({message: error.message})
        }
    }

    async atualizarComodo(req: Request, res: Response){
        try {
            const comodo = await comodoRepository.update(req.body, req.params.id as string);
            res.status(201).json(comodo)
        } catch (error: any) {
            res.status(400).json({message: error.message})
        }
    }

    async deletarComodo(req: Request, res: Response){
        try {
            const comodo = await comodoRepository.delete(req.params.id as string);
            res.status(201).json(comodo)
        } catch (error: any) {
            res.status(400).json({message: error.message})
            
        }
    }
    
}

    export default new ComodoController();