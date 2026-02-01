const ProductItem = ({ product, onEdit, onDelete }) => {
  return (
    <div className="col-12 col-sm-6 col-xl-4">
      <div className="card h-100 shadow-sm border-0">
        
        <div className="image-wrapper d-flex align-items-center justify-content-center">
          <img
            src={product.image}
            alt={product.title}
            className="product-image"
          />
        </div>

        <div className="card-body d-flex flex-column">
          <h6 className="text-center text-truncate mb-2">
            {product.title}
          </h6>

          <p className="text-center fw-bold text-primary mb-3">
  ${product.price}
</p>

          <div className="mt-auto d-flex gap-2">
            <button
              className="btn btn-sm btn-outline-warning w-50"
              onClick={() => onEdit(product)}
            >
              Edit
            </button>
            <button
              className="btn btn-sm btn-outline-danger w-50"
              onClick={() => onDelete(product.id)}
            >
              Delete
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
export default ProductItem;