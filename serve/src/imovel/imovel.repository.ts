import { Prisma } from "../generated/prisma/client";
import { prisma } from "../lib/prisma";

export class ImovelRepository {
    async create(data: Prisma.ImovelCreateInput) {
        return await prisma.imovel.create({ data });
    }

    async findByID(id: string) {
        return await prisma.imovel.findUniqueOrThrow({ 
            where: { id } 
        });
    }

    async findAll() {
        return await prisma.imovel.findMany();
    }

    async update(data: Prisma.ImovelUpdateInput, id: string) {
        return await prisma.imovel.update({
            where: { id },
            data: data
        });
    }

    async delete(id: string) {
        return await prisma.imovel.delete({ 
            where: { id } 
        });
    }
}

export default new ImovelRepository();