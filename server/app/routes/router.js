import { Router } from "express"
import { router as productRouter } from "./product.js"
import { router as priceRouter } from "./price.js"

export const router = Router()

router.use(productRouter);
router.use(priceRouter);
