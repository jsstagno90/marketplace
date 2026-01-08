import express from "express";
import {
  createSubcategory,
  getSubcategories,
} from "../controllers/subcategory.controller.js";
import { verifyToken } from "../middlewares/auth.middleware.js";

const router = express.Router();

// protegidas
router.post("/", verifyToken, createSubcategory);

// públicas
router.get("/", getSubcategories);

export default router;
    