"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.orderServices = void 0;
const prisma_1 = __importDefault(require("../../shared/prisma"));
const createOrder = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { customerName, customerEmail, number, address, district, inside, totalAmount, status, items, } = req.body;
        if (!customerName ||
            !number ||
            !address ||
            !district ||
            !totalAmount ||
            !items) {
            throw new Error("Missing required order fields");
        }
        if (items.length === 0) {
            throw new Error("Order must contain at least one item");
        }
        // Validate all products exist
        const productIds = items.map((item) => item.productId);
        const products = yield prisma_1.default.product.findMany({
            where: {
                id: { in: productIds },
            },
        });
        for (const item of items) {
            const product = products.find((p) => p.id === item.productId);
            if (!product) {
                throw new Error(`Product does not exist`);
            }
        }
        const order = yield prisma_1.default.order.create({
            data: {
                customerName,
                customerEmail: customerEmail || "",
                number,
                address,
                district,
                inside,
                totalAmount,
                status: status,
                prescriptionText: req.body.prescriptionText || "",
                prescriptionImage: req.body.prescriptionImage || "",
                items: {
                    create: items.map((item) => ({
                        productId: item.productId,
                        quantity: item.quantity,
                    })),
                },
            },
            include: {
                items: {
                    include: {
                        product: {
                            include: {
                                variants: true,
                                categories: {
                                    include: {
                                        category: true,
                                    },
                                },
                            },
                        },
                    },
                },
            },
        });
        return res.status(201).json({
            success: true,
            message: "Order created successfully",
            data: order,
        });
    }
    catch (error) {
        console.error("Error creating order:", error);
        return res.status(500).json({
            success: false,
            message: error.message || "Failed to create order",
        });
    }
});
const getAllOrders = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const orders = yield prisma_1.default.order.findMany({
            include: {
                items: {
                    include: {
                        product: true,
                    },
                },
            },
        });
        return res.status(200).json({
            success: true,
            totalOrders: orders.length,
            message: "Orders retrieved successfully",
            data: orders,
        });
    }
    catch (error) {
        console.error("Error retrieving orders:", error);
        return res.status(500).json({
            success: false,
            message: error.message || "Failed to retrieve orders",
        });
    }
});
exports.orderServices = {
    createOrder,
    getAllOrders,
};
