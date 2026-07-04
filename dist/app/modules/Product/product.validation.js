"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.productValidation = void 0;
const zod_1 = require("zod");
const createProduct = zod_1.z.object({
    title: zod_1.z.string({
        required_error: "Title is required",
    }),
    description: zod_1.z.string({
        required_error: "Description is required",
    }),
    basePrice: zod_1.z.coerce
        .number({
        required_error: "Base price is required",
    })
        .positive(),
    discountPrice: zod_1.z.coerce.number().optional(),
    brand: zod_1.z.string({
        required_error: "Brand is required",
    }),
    categories: zod_1.z.array(zod_1.z.string()).nonempty(),
    variants: zod_1.z
        .array(zod_1.z.object({
        color: zod_1.z.string(),
        sizes: zod_1.z.array(zod_1.z.object({
            size: zod_1.z.string(),
            stock: zod_1.z.coerce.number(),
        })),
    }))
        .nonempty(),
});
exports.productValidation = {
    createProduct,
};
