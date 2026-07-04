import { NextFunction, Request, Response } from "express";
import { lensesService } from "./lenses.services";

const addlenses = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const result = await lensesService.addlenses(req);

        res.status(201).json({
            success: true,
            message: "Lens added successfully",
            data: result,
        });
    } catch (error: any) {
        next(error);
    }
};

const getLenses = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const result = await lensesService.getLenses();
        res.status(200).json({
            success: true,
            message: "Lenses retrieved successfully",
            data: result,
        });
    } catch (error: any) {
        next(error);
    }
};

export const lensesController = {
    addlenses,
    getLenses,
};
