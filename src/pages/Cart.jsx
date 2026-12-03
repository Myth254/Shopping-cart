import { Link } from "react-router";
import CartItem from "../components/CartItem";
import useCart from "../hooks/useCart";

const Cart = () => {
  const { cart, totalItems, totalPrice, dispatch } = useCart();

  if (cart.length === 0) {
    return (
      <div className="cart-page">
        <h1>Your Cart</h1>
        <p>Your cart is empty.</p>
        <Link className="button-link" to="/shop-page">Go to shop</Link>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <h1>Your Cart</h1>

      <ul className="cart-list">
        {cart.map((item) => (
          <CartItem key={item.id} item={item} />
        ))}
      </ul>

      <div className="cart-summary">
        <p>Items: {totalItems}</p>
        <p><strong>Total: {totalPrice.toFixed(2)}</strong></p>
        <button onClick={() => dispatch({ type: "CLEAR_CART" })}>Clear cart</button>
      </div>
    </div>
  );
};

export default Cart;