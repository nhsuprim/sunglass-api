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
Object.defineProperty(exports, "__esModule", { value: true });
exports.categoryController = void 0;
const category_services_1 = require("./category.services");
const addCategory = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const result = yield category_services_1.categoryService.addCategory(req);
        res.status(201).json({
            success: true,
            message: "Category added successfully",
            data: result,
        });
    }
    catch (error) {
        res.status(400).json({
            success: false,
            message: "Failed to add category",
            error: error.message,
        });
    }
});
const getCategories = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const result = yield category_services_1.categoryService.getAllCategories();
        res.status(200).json({
            success: true,
            message: "Categories retrieved successfully",
            data: result,
        });
    }
    catch (error) {
        res.status(500).json({
            success: false,
            message: "Failed to retrieve categories",
            error: error.message,
        });
    }
});
// get category by id
const getCategoryById = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const result = yield category_services_1.categoryService.getCategoryById(req.params.id);
        if (!result) {
            return res.status(404).json({
                success: false,
                message: "Category not found",
            });
        }
        res.status(200).json({
            success: true,
            message: "Category retrieved successfully",
            data: result,
        });
    }
    catch (error) {
        res.status(500).json({
            success: false,
            message: "Failed to retrieve category",
            error: error.message,
        });
    }
});
exports.categoryController = {
    addCategory,
    getCategories,
    getCategoryById,
};
