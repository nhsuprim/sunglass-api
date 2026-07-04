import { Request, Response } from "express";
import { categoryService } from "./category.services";

const addCategory = async (req: Request, res: Response) => {
    try {
        const result = await categoryService.addCategory(req);

        res.status(201).json({
            success: true,
            message: "Category added successfully",
            data: result,
        });
    } catch (error: any) {
        res.status(400).json({
            success: false,
            message: "Failed to add category",
            error: error.message,
        });
    }
};

const getCategories = async (req: Request, res: Response) => {
    try {
        const result = await categoryService.getAllCategories();

        res.status(200).json({
            success: true,
            message: "Categories retrieved successfully",
            data: result,
        });
    } catch (error: any) {
        res.status(500).json({
            success: false,
            message: "Failed to retrieve categories",
            error: error.message,
        });
    }
};
// get category by id

const getCategoryById = async (req: Request, res: Response) => {
    try {
        const result = await categoryService.getCategoryById(req.params.id);

        if (!result) {
            return res.status(404).json({
                success: false,
                message: "Category not found",
            });
        }

        res.status(200).json({
            success: true,
            message: "Category retrieved successfully",
            data: result,
        });
    } catch (error: any) {
        res.status(500).json({
            success: false,
            message: "Failed to retrieve category",
            error: error.message,
        });
    }
};

export const categoryController = {
    addCategory,
    getCategories,
    getCategoryById,
};
