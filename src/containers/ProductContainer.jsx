import { useEffect, useState } from "react";
import productApi from "../api/productApi";
import ProductForm from "../components/ProductForm";
import ProductList from "../components/ProductList";

const ProductContainer = () => {
  const [products, setProducts] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null);

  const fetchProducts = async () => {
    const res = await productApi.get("/products");
    setProducts(res.data);
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const addProduct = async (product) => {
    const res = await productApi.post("/products", product);
    setProducts([
      { ...res.data, id: Date.now() },
      ...products,
    ]);
  };

  const updateProduct = async (product) => {
    await productApi.put(`/products/${product.id}`, product);
    setProducts(
      products.map((p) =>
        p.id === product.id ? { ...p, ...product } : p
      )
    );
    setSelectedProduct(null);
  };

  const deleteProduct = async (id) => {
    await productApi.delete(`/products/${id}`);
    setProducts(products.filter((p) => p.id !== id));
  };

  return (
  <div className="container py-5">

    {/* HEADER */}
    <div className="text-center mb-5">
      <h1 className="fw-bold">Manajemen Produk</h1>
      <p className="text-muted">
        Kelola data produk (tambah, edit, hapus)
      </p>
    </div>

    {/* MAIN CONTENT */}
    <div className="row gx-5">

      {/* FORM */}
      <div className="col-12 col-lg-4 mb-4 mb-lg-0">
        <div className="card shadow-sm border-0">
          <div className="card-header bg-light fw-semibold">
            {selectedProduct ? "Edit Produk" : "Tambah Produk"}
          </div>
          <div className="card-body">
            <ProductForm
              onSubmit={selectedProduct ? updateProduct : addProduct}
              selectedProduct={selectedProduct}
            />
          </div>
        </div>
      </div>

      {/* PRODUCT LIST */}
      <div className="col-12 col-lg-8">
        <ProductList
          products={products}
          onEdit={setSelectedProduct}
          onDelete={deleteProduct}
        />
      </div>

    </div>
  </div>
);

};

export default ProductContainer;
