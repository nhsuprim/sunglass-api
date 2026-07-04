import express, { NextFunction, Request, Response } from "express";
import { lensesController } from "./lenses.controllers";

const router = express.Router();

router.post("/", (req: Request, res: Response, next: NextFunction) => {
    try {
        return lensesController.addlenses(req, res, next);
    } catch (error) {
        next(error);
    }
});

router.get("/", (req: Request, res: Response, next: NextFunction) => {
    try {
        return lensesController.getLenses(req, res, next);
    } catch (error) {
        next(error);
    }
});

export const lensesRoutes = router;
