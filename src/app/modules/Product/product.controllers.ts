import { NextFunction, Request, Response } from "express";
import { productService } from "./product.services";

const addProduct = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const result = await productService.addProduct(req);

        res.status(201).json({
            success: true,
            message: "Product added successfully",
            data: result,
        });
    } catch (error: any) {
        res.status(400).json({
            success: false,
            message: "Failed to add product",
            error: error.message,
        });
    }
};

const getAllProducts = async (req: Request, res: Response) => {
    try {
        const result = await productService.getAllProducts();

        res.status(200).json({
            success: true,
            message: "Products retrieved successfully",
            data: result,
        });
    } catch (error: any) {
        res.status(500).json({
            success: false,
            message: "Failed to retrieve products",
            error: error.message,
        });
    }
};

const getProductById = async (req: Request, res: Response) => {
    try {
        const result = await productService.getProductById(req.params.id);

        res.status(200).json({
            success: true,
            message: "Product retrieved successfully",
            data: result,
        });
    } catch (error: any) {
        res.status(404).json({
            success: false,
            message: "Product not found",
            error: error.message,
        });
    }
};
const deletedProduct = async (req: Request, res: Response) => {
    try {
        const result = await productService.deleteProduct(req.params.id);

        res.status(200).json({
            success: true,
            message: "Product deleted successfully",
            data: result,
        });
    } catch (error: any) {
        res.status(404).json({
            success: false,
            message: "Product not found",
            error: error.message,
        });
    }
};

export const productControllers = {
    addProduct,
    getAllProducts,
    getProductById,
    deletedProduct,
};
