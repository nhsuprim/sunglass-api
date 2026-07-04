import { Request } from "express";
import { IFile } from "../../interface/file";
import prisma from "../../shared/prisma";
import { fileUploader } from "../../helpers/fileUploaders";
import { Category } from "@prisma/client";

const addCategory = async (req: Request): Promise<Category> => {
    const file = req.file as IFile;

    if (file) {
        const uploadToCloudinary = await fileUploader.uploadToCloudinary(file);
        req.body.image = uploadToCloudinary?.secure_url;
    }

    const { name } = req.body;

    if (!name) {
        throw new Error("Category name is required");
    }

    const existingCategory = await prisma.category.findFirst({
        where: {
            name: {
                equals: name,
                mode: "insensitive",
            },
        },
    });

    if (existingCategory) {
        throw new Error("This category name is already listed");
    }

    const result = await prisma.category.create({
        data: {
            name: req.body.name,
            image: req.body.image,
        },
    });
    return result;
};

const getAllCategories = async (): Promise<Category[]> => {
    const categories = await prisma.category.findMany();
    return categories;
};

const getCategoryById = async (id: string): Promise<Category | null> => {
    const category = await prisma.category.findUnique({
        where: {
            id,
        },
    });
    return category;
};

export const categoryService = {
    addCategory,
    getAllCategories,
    getCategoryById,
};
