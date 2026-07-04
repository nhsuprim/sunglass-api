import { IFile } from "./../../interface/file";
import { fileUploader } from "../../helpers/fileUploaders";
import prisma from "../../shared/prisma";
import { Request, Response } from "express";

const addProduct = async (req: Request) => {
    try {
        const {
            title,
            description,
            basePrice,
            discountPrice,
            brand,
            categories,
            variants,
        } = req.body;

        // ✅ files type cast
        const files = req.files as IFile[];

        // ✅ thumbnail file
        const thumbnailFile = files.find(
            (file) => file.fieldname === "thumbnail",
        );

        // ✅ thumbnail upload
        let thumbnailImage = "";

        if (thumbnailFile) {
            const uploaded =
                await fileUploader.uploadToCloudinary(thumbnailFile);

            thumbnailImage = uploaded?.secure_url || "";
        }

        // ✅ variant wise image upload
        const variantImageUrls: string[][] = await Promise.all(
            variants.map(async (_: any, index: number) => {
                const variantFiles = files.filter(
                    (file) => file.fieldname === `files_${index}`,
                );

                const uploadedUrls: string[] = [];

                for (const file of variantFiles) {
                    const uploaded =
                        await fileUploader.uploadToCloudinary(file);

                    if (uploaded?.secure_url) {
                        uploadedUrls.push(uploaded.secure_url);
                    }
                }

                return uploadedUrls;
            }),
        );

        // ✅ create product
        const product = await prisma.product.create({
            data: {
                title,
                description,

                basePrice: parseFloat(basePrice),

                discountPrice: discountPrice ? parseFloat(discountPrice) : null,

                thumbnailImages: thumbnailImage,

                brand,

                categories: {
                    create: categories.map((categoryId: string) => ({
                        category: {
                            connect: {
                                id: categoryId,
                            },
                        },
                    })),
                },

                variants: {
                    create: variants.map((variant: any, index: number) => ({
                        color: variant.color,

                        // ✅ each variant own images
                        images: variantImageUrls[index],

                        sizes: {
                            create: variant.sizes.map((size: any) => ({
                                size: size.size,
                                stock: parseInt(size.stock),
                            })),
                        },
                    })),
                },
            },

            include: {
                variants: {
                    include: {
                        sizes: true,
                    },
                },

                categories: {
                    include: {
                        category: true,
                    },
                },
            },
        });

        return product;
    } catch (error) {
        console.error("Error adding product:", error);
        throw new Error("Failed to add product");
    }
};
const getAllProducts = async () => {
    try {
        const products = await prisma.product.findMany({
            include: {
                variants: {
                    include: {
                        sizes: true, // Ensure sizes are included for each variant
                    },
                },
                categories: {
                    select: {
                        category: true, // Retrieves the full `Category` object
                    },
                },
            },
        });

        return products;
    } catch (error) {
        console.error("Error fetching products:", error);
        throw new Error("Failed to fetch products");
    }
};

const getProductById = async (id: string) => {
    try {
        const product = await prisma.product.findUnique({
            where: {
                id,
            },
            include: {
                variants: {
                    include: {
                        sizes: true,
                    },
                },
                categories: {
                    select: {
                        category: true,
                    },
                },
            },
        });

        if (!product) {
            throw new Error("Product not found");
        }

        return product;
    } catch (error) {
        console.error(`Error fetching product with ID ${id}:`, error);
        throw new Error("Failed to fetch product");
    }
};

//delete product
const deleteProduct = async (id: string) => {
    try {
        // Check if the product exists
        const existingProduct = await prisma.product.findUnique({
            where: { id },
            include: {
                variants: {
                    include: {
                        sizes: true,
                    },
                },
                categories: true,
            },
        });

        if (!existingProduct) {
            throw new Error("Product not found");
        }

        // 1. Delete all sizes of each variant
        for (const variant of existingProduct.variants) {
            await prisma.size.deleteMany({
                where: {
                    variantId: variant.id,
                },
            });
        }

        // 2. Delete all variants of the product
        await prisma.variant.deleteMany({
            where: {
                productId: id,
            },
        });

        // 3. Delete category relations
        await prisma.productCategory.deleteMany({
            where: {
                productId: id,
            },
        });

        // 4. Delete the product itself
        const deletedProduct = await prisma.product.delete({
            where: {
                id,
            },
        });

        return deletedProduct;
    } catch (error) {
        console.error(`Error deleting product with ID ${id}:`, error);
        throw new Error("Failed to delete product");
    }
};

export const productService = {
    addProduct,
    getAllProducts,
    getProductById,
    deleteProduct,
};
