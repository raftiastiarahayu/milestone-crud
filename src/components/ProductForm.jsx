import { useEffect, useState } from "react";

const ProductForm = ({ onSubmit, selectedProduct }) => {
  const [title, setTitle] = useState("");
  const [price, setPrice] = useState("");

  useEffect(() => {
    if (selectedProduct) {
      setTitle(selectedProduct.title);
      setPrice(selectedProduct.price);
    }
  }, [selectedProduct]);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({
      id: selectedProduct?.id,
      title,
      price,
    });
    setTitle("");
    setPrice("");
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="mb-3">
        <label className="form-label">Nama Produk</label>
        <input
          className="form-control"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />
      </div>

      <div className="mb-3">
        <label className="form-label">Harga</label>
        <input
          type="number"
          className="form-control"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          required
        />
      </div>

      <button className="btn btn-primary w-100">
        {selectedProduct ? "Update Produk" : "Tambah Produk"}
      </button>
    </form>
  );
};

export default ProductForm;
