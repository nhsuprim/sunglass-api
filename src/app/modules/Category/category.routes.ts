import { categoryController } from "./category.controllers";
import express, { NextFunction, Request, Response } from "express";
import auth from "../../middleware/authMiddleware";
import { UserRole } from "@prisma/client";

import { fileUploader } from "../../helpers/fileUploaders";
import { categoryValidation } from "./category.validation";

const router = express.Router();

router.post(
    "/",

    // auth(UserRole.ADMIN, UserRole.SUPERADMIN),

    fileUploader.upload.single("file"),

    // Route handler
    (req: Request, res: Response, next: NextFunction) => {
        try {
            req.body = categoryValidation.addCategory.parse(
                JSON.parse(req.body.data)
            );

            return categoryController.addCategory(req, res);
        } catch (error) {
            next(error);
        }
    }
);

router.get("/", categoryController.getCategories);

router.get("/:id", categoryController.getCategoryById);

export const categoryRoutes = router;
