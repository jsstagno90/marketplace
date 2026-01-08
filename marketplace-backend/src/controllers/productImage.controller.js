import cloudinary from "../lib/cloudinary.js";
import prisma from "../lib/prisma.js";


export const uploadProductImage = async (req, res) => {
  try {
    const { productId, isMain } = req.body;

    if (!req.file || !productId) {
      return res.status(400).json({ error: "Image and productId required" });
    }

    const result = await cloudinary.uploader.upload_stream(
      { folder: "products" },
      async (error, uploadResult) => {
        if (error) {
          return res.status(500).json({ error: "Cloudinary error" });
        }

        const image = await prisma.productImage.create({
          data: {
            imageUrl: uploadResult.secure_url,
            isMain: isMain === "true",
            productId: Number(productId),
          },
        });

        res.status(201).json(image);
      }
    );

    result.end(req.file.buffer);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error uploading image" });
  }
};
