import { Link } from "react-router-dom";
import { useCart } from "../hooks/useCart";

const FALLBACK_IMAGE =
  "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='200' height='200'><rect width='200' height='200' fill='%23e9ecef'/><text x='100' y='105' font-size='16' text-anchor='middle' fill='%236c757d'>No image</text></svg>";

function ProductCard({ product }) {
  const { addToCart } = useCart();

  return (
    <div className="card h-100">
      <img
        src={product.thumbnail}
        alt={product.title}
        className="card-img-top"
        style={{ height: 200, objectFit: "contain" }}
        onError={(e) => {
          e.target.onerror = null;
          e.target.src = FALLBACK_IMAGE;
        }}
      />
      <div className="card-body d-flex flex-column">
        <h6 className="card-title">{product.title}</h6>
        <p className="text-muted mb-1">{product.category}</p>
        <p className="fw-bold">${product.price}</p>
        <div className="mt-auto d-flex gap-2">
          <Link
            to={"/product/" + product.id}
            className="btn btn-outline-primary btn-sm"
          >
            View
          </Link>
          <button
            className="btn btn-primary btn-sm"
            onClick={() => addToCart(product)}
          >
            Add to cart
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;
