"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.categoryValidation = void 0;
const zod_1 = require("zod");
const addCategory = zod_1.z.object({
    name: zod_1.z.string({
        required_error: "Title is required",
    }),
});
exports.categoryValidation = {
    addCategory,
};
