import express from "express";
import { uploadProductImage } from "../controllers/productImage.controller.js";
import upload from "../middlewares/upload.middleware.js";
import { verifyToken } from "../middlewares/auth.middleware.js";

const router = express.Router();

router.post(
  "/",
  verifyToken,
  upload.single("image"),
  uploadProductImage
);

export default router;
