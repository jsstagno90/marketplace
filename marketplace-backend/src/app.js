import express from "express";
import cors from "cors";
import prisma from "./lib/prisma.js";
import authRoutes from "./routes/auth.routes.js";
import { verifyToken } from "./middlewares/auth.middleware.js";
import categoryRoutes from "./routes/category.routes.js";
import subcategoryRoutes from "./routes/subcategory.routes.js";
import productRoutes from "./routes/product.routes.js";
import productImageRoutes from "./routes/productImage.routes.js";

const app = express();

app.use(cors());
app.use(express.json());

// Rutas públicas
app.use("/auth", authRoutes);
app.use("/categories", categoryRoutes);
app.use("/subcategories", subcategoryRoutes); 
app.use("/products", productRoutes);
app.use("/product-images", productImageRoutes);

app.get("/health", (req, res) => {
  res.json({ status: "ok", message: "API running 🚀" });
});

app.get("/users", async (req, res) => {
  try {
    const users = await prisma.user.findMany();
    res.json(users);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error fetching users" });
  }
});

// Ruta protegida
app.get("/me", verifyToken, (req, res) => {
  res.json({
    message: "Access granted",
    user: req.user,
  });
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});


