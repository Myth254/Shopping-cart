import { useReducer } from "react";
import { CartContext } from "./CartContext";
import { cartReducer, initialCart } from "./cartReducer";

const CartProvider = ({ children }) => {
    const [cart, dispatch] = useReducer(cartReducer, initialCart)

    // Derived values: calculated from the cart, never stored separately
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0)
    const totalPrice = cart.reduce((sum, item) => sum + item.price * item.quantity, 0)
    
    const value = { cart, totalItems, totalPrice, dispatch }

    return <CartContext.Provider value={value}>{children}</CartContext.Provider>
} 

export default CartProvider