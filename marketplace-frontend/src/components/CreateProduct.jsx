import { useState } from "react";
import { useAuth } from "../context/AuthContext";

const CreateProduct = ({ onProductCreated }) => {
  const { token } = useAuth();

  const [form, setForm] = useState({
    name: "",
    description: "",
    priceBase: "",
    offerPrice: "",
    stock: "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch("http://localhost:3000/products", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          name: form.name,
          description: form.description,
          priceBase: Number(form.priceBase),
          offerPrice: form.offerPrice ? Number(form.offerPrice) : null,
          offerActive: Boolean(form.offerPrice),
          stock: Number(form.stock),

          // 🔴 CAMPOS OBLIGATORIOS SEGÚN TU BACKEND
          categoryId: 1,
          subcategoryId: 1,
        }),
      });

      if (!res.ok) {
        throw new Error("Error al crear producto");
      }

      const newProduct = await res.json();
      onProductCreated(newProduct);

      setForm({
        name: "",
        description: "",
        priceBase: "",
        offerPrice: "",
        stock: "",
      });
    } catch (error) {
      console.error(error);
      alert("Error creando producto");
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: "24px" }}>
      <h2>Crear producto</h2>

      <input
        name="name"
        placeholder="Nombre"
        value={form.name}
        onChange={handleChange}
        required
      />

      <textarea
        name="description"
        placeholder="Descripción"
        value={form.description}
        onChange={handleChange}
      />

      <input
        name="priceBase"
        type="number"
        placeholder="Precio base"
        value={form.priceBase}
        onChange={handleChange}
        required
      />

      <input
        name="offerPrice"
        type="number"
        placeholder="Precio oferta (opcional)"
        value={form.offerPrice}
        onChange={handleChange}
      />

      <input
        name="stock"
        type="number"
        placeholder="Stock"
        value={form.stock}
        onChange={handleChange}
        required
      />

      <button type="submit">Crear</button>
    </form>
  );
};

export default CreateProduct;
