"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.categoryRoutes = void 0;
const category_controllers_1 = require("./category.controllers");
const express_1 = __importDefault(require("express"));
const fileUploaders_1 = require("../../helpers/fileUploaders");
const category_validation_1 = require("./category.validation");
const router = express_1.default.Router();
router.post("/", 
// auth(UserRole.ADMIN, UserRole.SUPERADMIN),
fileUploaders_1.fileUploader.upload.single("file"), 
// Route handler
(req, res, next) => {
    try {
        req.body = category_validation_1.categoryValidation.addCategory.parse(JSON.parse(req.body.data));
        return category_controllers_1.categoryController.addCategory(req, res);
    }
    catch (error) {
        next(error);
    }
});
router.get("/", category_controllers_1.categoryController.getCategories);
router.get("/:id", category_controllers_1.categoryController.getCategoryById);
exports.categoryRoutes = router;
