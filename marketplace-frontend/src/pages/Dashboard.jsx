import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import CreateProduct from "../components/CreateProduct";
import UploadProductImage from "../components/UploadProductImage";
import "../styles/dashboard.css";

const Dashboard = () => {
  const { token, user } = useAuth();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const handleProductCreated = (product) => {
    setProducts((prev) => [...prev, product]);
  };

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await fetch("http://localhost:3000/products/mine", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        const data = await res.json();

        if (!res.ok) {
          throw new Error("Error al cargar productos");
        }

        setProducts(data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [token]);

  if (loading) return <p>Cargando productos...</p>;

  return (
    <div className="dashboard">
      <h1>Mis productos</h1>
      <p>Vendedor: {user?.name}</p>

      <CreateProduct onProductCreated={handleProductCreated} />

      {products.length === 0 ? (
        <p>No tenés productos cargados.</p>
      ) : (
        <div className="grid">
          {products.map((product) => {
            const mainImage =
              product.images?.find((i) => i.isMain) || product.images?.[0];

            return (
              <div className="card" key={product.id}>
                <div className="media">
  {mainImage && (
    <div className="image-wrapper">
      <img
        className="main"
        src={mainImage.imageUrl}
        alt={product.name}
      />
    </div>
  )}

  
</div>


                <span className="badge">Stock: {product.stock}</span>

                <h3>{product.name}</h3>
                <p className="desc">{product.description}</p>

                <div className="price">
                  {product.offerPrice ? (
                    <>
                      <del>${product.priceBase}</del>
                      <strong>${product.offerPrice}</strong>
                    </>
                  ) : (
                    <strong>${product.priceBase}</strong>
                  )}
                </div>

                <UploadProductImage
                  productId={product.id}
                  onImageUploaded={(image) => {
                    setProducts((prev) =>
                      prev.map((p) =>
                        p.id === product.id
                          ? { ...p, images: [...(p.images || []), image] }
                          : p
                      )
                    );
                  }}
                />

                {product.images?.length > 0 && (
                  <div
                    style={{
                      display: "flex",
                      gap: 6,
                      marginTop: 6,
                      flexWrap: "wrap",
                    }}
                  >
                    {product.images.map((img) => (
                      <img
                        key={img.id}
                        src={img.imageUrl}
                        alt=""
                        style={{
                          width: 44,
                          height: 44,
                          objectFit: "cover",
                          borderRadius: 8,
                        }}
                      />
                    ))}
                  </div>
                )}

                <div className="actions">
                  <button className="primary">Editar</button>
                  <button className="ghost">Eliminar</button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default Dashboard;
