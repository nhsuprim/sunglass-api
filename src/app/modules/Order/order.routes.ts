import express, { NextFunction, Request, Response } from "express";
import { orderControllers } from "./order.controllers";
import { fileUploader } from "../../helpers/fileUploaders";

const router = express.Router();

router.post(
    "/",
    fileUploader.upload.any(),
    (req: Request, res: Response, next: NextFunction) => {
        orderControllers.createOrder(req, res, next);
    },
);
router.get("/", (req: Request, res: Response, next: NextFunction) => {
    orderControllers.getAllOrders(req, res, next);
});

export const orderRoutes = router;
