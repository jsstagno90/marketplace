import prisma from "../lib/prisma.js";

export const createSubcategory = async (req, res) => {
  try {
    const { name, priceModifier, categoryId } = req.body;

    if (!name || !categoryId) {
      return res
        .status(400)
        .json({ error: "Name and categoryId are required" });
    }

    const subcategory = await prisma.subcategory.create({
      data: {
        name,
        priceModifier: priceModifier || 0,
        categoryId,
      },
    });

    res.status(201).json(subcategory);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error creating subcategory" });
  }
};

export const getSubcategories = async (req, res) => {
  try {
    const subcategories = await prisma.subcategory.findMany({
      include: {
        category: true,
      },
    });

    res.json(subcategories);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error fetching subcategories" });
  }
};
