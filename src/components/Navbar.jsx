import { Link } from "react-router-dom";
import { useCart } from "../hooks/useCart";

function Navbar() {
  const { totalItems } = useCart();

  return (
    <nav className="navbar navbar-dark bg-dark px-3">
      <Link to="/" className="navbar-brand">
        Product Explorer
      </Link>
      <Link to="/cart" className="btn btn-outline-light">
        Cart <span className="badge bg-danger">{totalItems}</span>
      </Link>
    </nav>
  );
}

export default Navbar;
