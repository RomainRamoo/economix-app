import { Router } from "express";
import * as priceController from "../controllers/priceController.js"

export const router = Router()

router.get("/prices",priceController.getAll);
router.post("/prices",priceController.createOnePrice);