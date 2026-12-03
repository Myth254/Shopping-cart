export const initialCart = []

// Keep a quantity between 1 and the available stock
const clamp = (quantity, stock) => Math.max(1, Math.min(quantity, stock))

export function cartReducer(cart, action) {
    switch (action.type) {
        case "ADD_ITEM": {
            const { product, quantity } = action;
            const stock = product.rating.count
            if (stock === 0) return cart
            
            const existing = cart.find((item) => item.id === product.id)

            if (existing) {
                return cart.map((item) => 
                    item.id === product.id
                        ? { ...item, quantity: clamp(item.quantity + quantity, item.stock) }
                        : item
                )
            }

            const newItem = {
                id: product.id,
                title: product.title,
                price: product.price,
                image: product.image,
                stock,
                quantity: clamp(quantity, stock),
            }
            return [...cart, newItem]
        }

        case "SET_QUANTITY":
            return cart.map((item) => 
                item.id ===action.id
                    ? { ...item, quantity: clamp(action.quantity, item.stock) }
                    : item
            )

        case "REMOVE_ITEM":
            return cart.filter((item) => item.id !== action.id);

        case "CLEAR_CART":
            return initialCart;

        default:
            throw new Error(`Unknown action: ${action.type}`);
    }
}