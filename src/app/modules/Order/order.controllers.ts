import { NextFunction, Request, Response } from "express";
import { orderServices } from "./order.services";

const createOrder = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const result = await orderServices.createOrder(req, res);

        res.status(201).json({
            success: true,
            message: "Order created successfully",
            data: result,
        });
    } catch (error: any) {
        next(error);
    }
};

const getAllOrders = async (
    req: Request,
    res: Response,
    next: NextFunction,
) => {
    try {
        const result = await orderServices.getAllOrders(req, res);
        res.status(200).json({
            success: true,
            message: "Orders retrieved successfully",
            data: result,
        });
    } catch (error: any) {
        next(error);
    }
};

export const orderControllers = {
    createOrder,
    getAllOrders,
};
