import ProductItem from "./ProductItem";

const ProductList = ({ products, onEdit, onDelete }) => {
  return (
    <div className="card border-0 shadow-sm">
      <div className="card-header bg-light fw-semibold">
        Daftar Produk
      </div>

      <div className="card-body">
        {products.length === 0 ? (
          <p className="text-muted mb-0">Produk belum tersedia</p>
        ) : (
          <div className="row g-4">
            {products.map((product) => (
              <ProductItem
                key={product.id}
                product={product}
                onEdit={onEdit}
                onDelete={onDelete}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductList;
