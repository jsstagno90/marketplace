import express from "express";
import {
  createCategory,
  getCategories,
} from "../controllers/category.controller.js";
import { verifyToken } from "../middlewares/auth.middleware.js";

const router = express.Router();

// protegidas
router.post("/", verifyToken, createCategory);
router.get("/", getCategories);

export default router;
