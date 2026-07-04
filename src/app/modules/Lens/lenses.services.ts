import prisma from "../../shared/prisma";
import { Request } from "express";
import ApiError from "../../erros/ApiError";
import { Lenses } from "@prisma/client";

const addlenses = async (req: Request): Promise<Lenses> => {
    const { name, price } = req.body;
    if (!name || !price) {
        throw new ApiError(400, "Name and price are required");
    }

    const existingLens = await prisma.lenses.findFirst({
        where: {
            name: {
                equals: name,
                mode: "insensitive",
            },
        },
    });
    if (existingLens) {
        throw new ApiError(400, "This lenses name is already listed");
    }

    const result = await prisma.lenses.create({
        data: {
            name,
            price,
        },
    });
    return result;
};

//get all lenses
const getLenses = async (): Promise<Lenses[]> => {
    const result = await prisma.lenses.findMany();
    return result;
};

export const lensesService = {
    addlenses,
    getLenses,
};
