import express, { NextFunction, Request, Response } from "express";
import auth from "../../middleware/authMiddleware";
import { UserRole } from "@prisma/client";
import { productControllers } from "./product.controllers";
import { fileUploader } from "../../helpers/fileUploaders";
import { productValidation } from "./product.validation";

const router = express.Router();

router.post(
    "/",

    // auth(UserRole.ADMIN, UserRole.SUPERADMIN),
    // fileUploader.upload.single("file"),
    // fileUploader.upload.array("files", 10),
    fileUploader.upload.any(),

    // Route handler
    (req: Request, res: Response, next: NextFunction) => {
        try {
            req.body = productValidation.createProduct.parse(
                JSON.parse(req.body.data),
            );

            return productControllers.addProduct(req, res, next);
        } catch (error) {
            next(error);
        }
    },
);

router.get("/", productControllers.getAllProducts);

router.get("/:id", productControllers.getProductById);
router.delete("/:id", productControllers.deletedProduct);

export const productRoutes = router;
