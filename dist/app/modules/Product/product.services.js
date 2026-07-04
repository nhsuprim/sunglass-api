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
exports.productService = void 0;
const fileUploaders_1 = require("../../helpers/fileUploaders");
const prisma_1 = __importDefault(require("../../shared/prisma"));
const addProduct = (req) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { title, description, basePrice, discountPrice, brand, categories, variants, } = req.body;
        // ✅ files type cast
        const files = req.files;
        // ✅ thumbnail file
        const thumbnailFile = files.find((file) => file.fieldname === "thumbnail");
        // ✅ thumbnail upload
        let thumbnailImage = "";
        if (thumbnailFile) {
            const uploaded = yield fileUploaders_1.fileUploader.uploadToCloudinary(thumbnailFile);
            thumbnailImage = (uploaded === null || uploaded === void 0 ? void 0 : uploaded.secure_url) || "";
        }
        // ✅ variant wise image upload
        const variantImageUrls = yield Promise.all(variants.map((_, index) => __awaiter(void 0, void 0, void 0, function* () {
            const variantFiles = files.filter((file) => file.fieldname === `files_${index}`);
            const uploadedUrls = [];
            for (const file of variantFiles) {
                const uploaded = yield fileUploaders_1.fileUploader.uploadToCloudinary(file);
                if (uploaded === null || uploaded === void 0 ? void 0 : uploaded.secure_url) {
                    uploadedUrls.push(uploaded.secure_url);
                }
            }
            return uploadedUrls;
        })));
        // ✅ create product
        const product = yield prisma_1.default.product.create({
            data: {
                title,
                description,
                basePrice: parseFloat(basePrice),
                discountPrice: discountPrice ? parseFloat(discountPrice) : null,
                thumbnailImages: thumbnailImage,
                brand,
                categories: {
                    create: categories.map((categoryId) => ({
                        category: {
                            connect: {
                                id: categoryId,
                            },
                        },
                    })),
                },
                variants: {
                    create: variants.map((variant, index) => ({
                        color: variant.color,
                        // ✅ each variant own images
                        images: variantImageUrls[index],
                        sizes: {
                            create: variant.sizes.map((size) => ({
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
    }
    catch (error) {
        console.error("Error adding product:", error);
        throw new Error("Failed to add product");
    }
});
const getAllProducts = () => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const products = yield prisma_1.default.product.findMany({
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
    }
    catch (error) {
        console.error("Error fetching products:", error);
        throw new Error("Failed to fetch products");
    }
});
const getProductById = (id) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const product = yield prisma_1.default.product.findUnique({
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
    }
    catch (error) {
        console.error(`Error fetching product with ID ${id}:`, error);
        throw new Error("Failed to fetch product");
    }
});
//delete product
const deleteProduct = (id) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        // Check if the product exists
        const existingProduct = yield prisma_1.default.product.findUnique({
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
            yield prisma_1.default.size.deleteMany({
                where: {
                    variantId: variant.id,
                },
            });
        }
        // 2. Delete all variants of the product
        yield prisma_1.default.variant.deleteMany({
            where: {
                productId: id,
            },
        });
        // 3. Delete category relations
        yield prisma_1.default.productCategory.deleteMany({
            where: {
                productId: id,
            },
        });
        // 4. Delete the product itself
        const deletedProduct = yield prisma_1.default.product.delete({
            where: {
                id,
            },
        });
        return deletedProduct;
    }
    catch (error) {
        console.error(`Error deleting product with ID ${id}:`, error);
        throw new Error("Failed to delete product");
    }
});
exports.productService = {
    addProduct,
    getAllProducts,
    getProductById,
    deleteProduct,
};
