import { Prisma } from "../generated/prisma/client";
import { prisma } from "../lib/prisma";

export class ComodoRepository {
    async create(data: Prisma.ComodoCreateInput) {
        return await prisma.comodo.create({ data });
    }

    async findByID(id: string) {
        return await prisma.comodo.findUniqueOrThrow({ 
            where: { id },
            include: {imovel: true} 
        });
    }

    async findAll() {
        return await prisma.comodo.findMany({
            include: {imovel: true}
        });
    }

    async update(data: Prisma.ComodoUpdateInput, id: string) {
        return await prisma.comodo.update({
            where: { id },
            data: data
        });
    }

    async delete(id: string) {
        return await prisma.comodo.delete({ 
            where: { id } 
        });
    }
}

export default new ComodoRepository();