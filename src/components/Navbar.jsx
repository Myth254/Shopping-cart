import { Link } from "react-router";
import { ShoppingCart } from "lucide-react";

function Navbar() {
  return (
    <nav>
      <Link to="/">Home</Link>
      <Link to="/shop-page">Shop</Link>
      <Link to="/cart-page"><ShoppingCart />Cart</Link>
    </nav>
  );
}

export default Navbar;