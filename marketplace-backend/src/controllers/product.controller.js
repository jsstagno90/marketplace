import prisma from "../lib/prisma.js";

/**
 * Calcula el precio final del producto
 * NO se guarda en DB, se calcula dinámicamente
 */
const calculateFinalPrice = (product, category, subcategory) => {
  const basePrice =
    product.offerActive && product.offerPrice
      ? product.offerPrice
      : product.priceBase;

  let finalPrice = basePrice;

  if (category?.priceModifier) {
    finalPrice += basePrice * (category.priceModifier / 100);
  }

  if (subcategory?.priceModifier) {
    finalPrice += basePrice * (subcategory.priceModifier / 100);
  }

  return Number(finalPrice.toFixed(2));
};

/**
 * Crear producto (PROTEGIDO)
 */
export const createProduct = async (req, res) => {
  try {
    const {
      name,
      description,
      priceBase,
      offerPrice,
      offerActive,
      stock,
      categoryId,
      subcategoryId,
    } = req.body;

    // Validaciones
    if (
      !name ||
      priceBase === undefined ||
      !categoryId ||
      !subcategoryId
    ) {
      return res.status(400).json({
        error: "Missing required fields",
      });
    }

    const product = await prisma.product.create({
      data: {
        name,
        description,
        priceBase: Number(priceBase),
        offerPrice: offerPrice ? Number(offerPrice) : null,
        offerActive: Boolean(offerActive),
        stock: stock ? Number(stock) : 0,
        categoryId: Number(categoryId),
        subcategoryId: Number(subcategoryId),
        userId: req.user.userId,
      },
      include: {
        category: true,
        subcategory: true,
        images: true,
      },
    });

    const finalPrice = calculateFinalPrice(
      product,
      product.category,
      product.subcategory
    );

    res.status(201).json({
      ...product,
      finalPrice,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error creating product" });
  }
};

/**
 * Obtener todos los productos (PÚBLICO)
 */
export const getProducts = async (req, res) => {
  try {
    const products = await prisma.product.findMany({
      include: {
        category: true,
        subcategory: true,
        images: true,
      },
    });

    const productsWithFinalPrice = products.map((product) => {
      const finalPrice = calculateFinalPrice(
        product,
        product.category,
        product.subcategory
      );

      const mainImage =
        product.images.find((img) => img.isMain) || null;

      return {
        ...product,
        finalPrice,
        mainImage,
      };
    });

    res.json(productsWithFinalPrice);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error fetching products" });
  }
};

/**
 * Obtener productos del usuario logueado (MIS PRODUCTOS)
 */
export const getMyProducts = async (req, res) => {
  try {
    const products = await prisma.product.findMany({
      where: {
        userId: req.user.userId,
      },
      include: {
        category: true,
        subcategory: true,
        images: true,
      },
    });

    const productsWithFinalPrice = products.map((product) => {
      const finalPrice = calculateFinalPrice(
        product,
        product.category,
        product.subcategory
      );

      const mainImage =
        product.images.find((img) => img.isMain) || null;

      return {
        ...product,
        finalPrice,
        mainImage,
      };
    });

    res.json(productsWithFinalPrice);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error fetching user products" });
  }
};
