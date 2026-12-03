import useCart from "../hooks/useCart";

const CartItem = ({ item }) => {
  const { dispatch } = useCart();

  const setQuantity = (quantity) => {
    dispatch({ type: "SET_QUANTITY", id: item.id, quantity });
  };

  return (
    <li className="cart-item">
      <img src={item.image} alt={item.title} />

      <div className="cart-item-info">
        <h2>{item.title}</h2>
        <p>{item.price.toFixed(2)} each</p>

        <div className="cart-item-controls">
          <button
            onClick={() => setQuantity(item.quantity - 1)}
            disabled={item.quantity <= 1}
            aria-label={`Decrease quantity of ${item.title}`}
          >
            -
          </button>
          <span>{item.quantity}</span>
          <button
            onClick={() => setQuantity(item.quantity + 1)}
            disabled={item.quantity >= item.stock}
            aria-label={`Increase quantity of ${item.title}`}
          >
            +
          </button>
          <button
            className="cart-remove"
            onClick={() => dispatch({ type: "REMOVE_ITEM", id: item.id })}
          >
            Remove
          </button>
        </div>
      </div>

      <strong>{(item.price * item.quantity).toFixed(2)}</strong>
    </li>
  );
};

export default CartItem;