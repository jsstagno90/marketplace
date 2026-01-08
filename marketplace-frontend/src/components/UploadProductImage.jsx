import { useState } from "react";
import { useAuth } from "../context/AuthContext";

const UploadProductImage = ({ productId, onImageUploaded }) => {
  const { token } = useAuth();
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!file) return;

    try {
      setLoading(true);

      const formData = new FormData();
      formData.append("image", file);
      formData.append("productId", productId); // 👈 CLAVE

      const res = await fetch("http://localhost:3000/product-images", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: formData,
      });

      if (!res.ok) {
        throw new Error("Error subiendo imagen");
      }

      const image = await res.json();
      onImageUploaded(image);
      setFile(null);
    } catch (error) {
      console.error(error);
      alert("Error subiendo imagen");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="upload-form">
      <label className="upload-button">
        📷 Elegir imagen
        <input
          type="file"
          accept="image/*"
          hidden
          onChange={(e) => setFile(e.target.files[0])}
        />
      </label>

      <button
        type="submit"
        className="upload-submit"
        disabled={!file || loading}
      >
        {loading ? "Subiendo..." : "Subir"}
      </button>
    </form>
  );
};

export default UploadProductImage;
