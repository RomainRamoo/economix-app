import { Router } from "express";
import * as productController from "../controllers/productController.js"

export const router = Router()

router.get("/products",productController.getAll);
router.post("/products",productController.createOneProduct);