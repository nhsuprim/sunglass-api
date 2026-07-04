"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.orderRoutes = void 0;
const express_1 = __importDefault(require("express"));
const order_controllers_1 = require("./order.controllers");
const router = express_1.default.Router();
router.post("/", (req, res, next) => {
    order_controllers_1.orderControllers.createOrder(req, res, next);
});
router.get("/", (req, res, next) => {
    order_controllers_1.orderControllers.getAllOrders(req, res, next);
});
exports.orderRoutes = router;
