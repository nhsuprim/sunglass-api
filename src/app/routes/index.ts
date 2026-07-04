import express from "express";
import { userRoutes } from "../modules/User/user.routes";
import { AuthRoutes } from "../modules/Auth/auth.routes";
import { productRoutes } from "../modules/Product/product.routes";
import { categoryRoutes } from "../modules/Category/category.routes";
import { orderRoutes } from "../modules/Order/order.routes";
import { lensesRoutes } from "../modules/Lens/lenses.routes";

const router = express.Router();

const moduleRoutes = [
    {
        path: "/user",
        route: userRoutes,
    },
    {
        path: "/auth",
        route: AuthRoutes,
    },
    {
        path: "/category",
        route: categoryRoutes,
    },
    {
        path: "/products",
        route: productRoutes,
    },
    {
        path: "/orders",
        route: orderRoutes,
    },
    {
        path: "/lenses",
        route: lensesRoutes,
    },

    // {
    //     path: "/admin",
    //     route: adminRoutes,
    // },
];
moduleRoutes.forEach((route) => router.use(route.path, route.route));

export default router;
