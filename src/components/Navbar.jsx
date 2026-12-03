import { Link } from "react-router";
import { ShoppingCart } from "lucide-react";
import useCart from "../hooks/useCart";

function Navbar() {
  const { totalItems } = useCart()

  return (
    <header className="site-header">
      <Link className="site-logo" to="/" aria-label="Nunua Tu home">
        <span className="site-logo-mark" aria-hidden="true">N</span>
        <span className="site-logo-name">NUNUA <strong>TU</strong></span>
      </Link>
      <nav className="site-nav" aria-label="Main navigation">
        <Link to="/">Home</Link>
        <Link to="/shop-page">Shop</Link>
        <Link to="/cart-page">
          <ShoppingCart />
          Cart
          {totalItems > 0 && <span className="cart-badge">{totalItems}</span>}
        </Link>
      </nav>
    </header>
  );
}

export default Navbar;
