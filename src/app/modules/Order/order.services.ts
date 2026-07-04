import { Request, Response } from "express";
import prisma from "../../shared/prisma";
import { fileUploader } from "../../helpers/fileUploaders";

const createOrder = async (req: Request, res: Response) => {
    try {
        const {
            customerName,
            customerEmail,
            number,
            address,
            district,
            totalAmount,
            status,
            prescriptionText,
        } = req.body;

        // ✅ FormData তে items string হিসেবে আসে, তাই parse করতে হবে
        let items: any[] = [];
        try {
            items = JSON.parse(req.body.items);
        } catch {
            throw new Error("Invalid items format");
        }

        if (
            !customerName ||
            !number ||
            !address ||
            !district ||
            !totalAmount ||
            !items
        ) {
            throw new Error("Missing required order fields");
        }
        if (items.length === 0) {
            throw new Error("Order must contain at least one item");
        }

        // Validate all products exist
        const productIds = items.map((item: any) => item.productId);
        const products = await prisma.product.findMany({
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

        // ✅ upload.any() ব্যবহার করলে req.files একটা array,
        // তাই fieldname দিয়ে filter করে বের করতে হয়
        let prescriptionImage = "";

        const files = req.files as Express.Multer.File[] | undefined;
        const prescriptionFile = files?.find(
            (f) => f.fieldname === "prescriptionImage",
        );

        if (prescriptionFile) {
            const uploaded = await fileUploader.uploadToCloudinary(
                prescriptionFile as any, // Express.Multer.File এ buffer, originalname ইত্যাদি থাকে যা IFile এর সাথে compatible
            );
            prescriptionImage = uploaded?.secure_url || "";
        }

        const order = await prisma.order.create({
            data: {
                customerName,
                customerEmail: customerEmail || "",
                number,
                address,
                district,
                totalAmount: Number(totalAmount), // ✅ FormData তে সব string আসে
                status: status,
                prescriptionText: prescriptionText || "",
                prescriptionImage: prescriptionImage || "",
                items: {
                    create: items.map((item: any) => ({
                        productId: item.productId,
                        quantity: item.quantity,
                        price: item.price,
                        size: item.size || "",
                        color: item.color || "",
                        lensId: item.lensIds?.[0] || null,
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
                        lens: true,
                    },
                },
            },
        });

        return res.status(201).json({
            success: true,
            message: "Order created successfully",
            data: order,
        });
    } catch (error: any) {
        console.error("Error creating order:", error);
        return res.status(500).json({
            success: false,
            message: error.message || "Failed to create order",
        });
    }
};

const getAllOrders = async (req: Request, res: Response) => {
    try {
        const orders = await prisma.order.findMany({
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
    } catch (error: any) {
        console.error("Error retrieving orders:", error);
        return res.status(500).json({
            success: false,
            message: error.message || "Failed to retrieve orders",
        });
    }
};

export const orderServices = {
    createOrder,
    getAllOrders,
};
