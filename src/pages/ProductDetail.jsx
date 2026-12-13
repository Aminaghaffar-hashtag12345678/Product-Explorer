import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import Loader from "../components/Loader";
import ErrorMessage from "../components/ErrorMessage";
import { useCart } from "../hooks/useCart";
import { normalizeProduct } from "../utils/normalizeProduct";

function ProductDetail() {
  const { id } = useParams();
  const { addToCart } = useCart();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let ignore = false;

    async function loadProduct() {
      setLoading(true);
      setError(null);
      try {
        const res = await fetch("https://fakestoreapi.com/products/" + id);
        if (!res.ok) throw new Error("Product not found");
        const text = await res.text();
        if (!text) throw new Error("Product not found");
        const data = JSON.parse(text);
        if (!ignore) setProduct(normalizeProduct(data));
      } catch (err) {
        if (!ignore) setError(err.message);
      } finally {
        if (!ignore) setLoading(false);
      }
    }

    loadProduct();

    return () => {
      ignore = true;
    };
  }, [id]);

  if (loading) return <Loader />;
  if (error) return <ErrorMessage message={error} />;

  return (
    <div>
      <Link to="/" className="btn btn-link mb-3">
        &larr; Back to products
      </Link>
      <div className="row">
        <div className="col-md-5">
          <img
            src={product.thumbnail}
            alt={product.title}
            className="img-fluid"
            style={{ maxHeight: 400, objectFit: "contain" }}
          />
        </div>
        <div className="col-md-7">
          <h3>{product.title}</h3>
          <p className="text-muted">{product.category}</p>
          <p>{product.description}</p>
          <h4>${product.price}</h4>
          <p>
            Rating: {product.rating} / 5 | Reviews: {product.reviews}
          </p>
          <button
            className="btn btn-primary"
            onClick={() => addToCart(product)}
          >
            Add to cart
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductDetail;
