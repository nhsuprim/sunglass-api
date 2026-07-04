import { z } from "zod";

const createProduct = z.object({
    title: z.string({
        required_error: "Title is required",
    }),

    description: z.string({
        required_error: "Description is required",
    }),

    basePrice: z.coerce
        .number({
            required_error: "Base price is required",
        })
        .positive(),

    discountPrice: z.coerce.number().optional(),

    brand: z.string({
        required_error: "Brand is required",
    }),

    categories: z.array(z.string()).nonempty(),

    variants: z
        .array(
            z.object({
                color: z.string(),

                sizes: z.array(
                    z.object({
                        size: z.string(),

                        stock: z.coerce.number(),
                    }),
                ),
            }),
        )
        .nonempty(),
});

export const productValidation = {
    createProduct,
};
