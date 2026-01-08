import express from "express";
import {
  createProduct,
  getProducts,
  getMyProducts,
} from "../controllers/product.controller.js";
import { verifyToken } from "../middlewares/auth.middleware.js";

const router = express.Router();

// públicas
router.get("/", getProducts);

// privadas
router.post("/", verifyToken, createProduct);
router.get("/mine", verifyToken, getMyProducts);

export default router;
