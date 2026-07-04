"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.productRoutes = void 0;
const express_1 = __importDefault(require("express"));
const product_controllers_1 = require("./product.controllers");
const fileUploaders_1 = require("../../helpers/fileUploaders");
const product_validation_1 = require("./product.validation");
const router = express_1.default.Router();
router.post("/", 
// auth(UserRole.ADMIN, UserRole.SUPERADMIN),
// fileUploader.upload.single("file"),
// fileUploader.upload.array("files", 10),
fileUploaders_1.fileUploader.upload.any(), 
// Route handler
(req, res, next) => {
    try {
        req.body = product_validation_1.productValidation.createProduct.parse(JSON.parse(req.body.data));
        return product_controllers_1.productControllers.addProduct(req, res, next);
    }
    catch (error) {
        next(error);
    }
});
router.get("/", product_controllers_1.productControllers.getAllProducts);
router.get("/:id", product_controllers_1.productControllers.getProductById);
router.delete("/:id", product_controllers_1.productControllers.deletedProduct);
exports.productRoutes = router;
