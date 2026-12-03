import { useState } from "react";
import useCart from "../hooks/useCart";
import { useNavigate } from "react-router";

const ProductCard = (props) => {
    const product = props.product

    const { cart, dispatch } = useCart()
    const navigate = useNavigate()
    const [quantity, setQuantity] = useState(1)

    const originalStock = product.rating.count
    const quantityInCart = cart.find((item) => item.id === product.id)?.quantity ?? 0
    const remainingStock = originalStock - quantityInCart

    const handleAddQuantity = () => {
        if (quantity < remainingStock) {
            setQuantity((prev) => prev + 1)
        }
    }

    const handleSubtractQuantity = () => {
        if (quantity > 1) {
            setQuantity((prev) => prev - 1)
        }
    }

    const handleAddToCart = () => {
        dispatch({ type: "ADD_ITEM", product, quantity })
        setQuantity(1)
    }

    const handleBuyNow = () => {
        dispatch({ type: "ADD_ITEM", product, quantity })
        navigate('/cart-page')
    }

    return (
        <div className="card">
            <img src={product.image} alt={product.title} />
            <h2>{product.title}</h2>
            <p>${product.price.toFixed(2)}</p>
            <p>Rating: {product.rating.rate}</p>
            <p>{product.description}</p>
            <p>{originalStock === 0 ? "Out of Stock" : `In Stock: ${remainingStock}`}</p>
            <div>
                Quantity{' '}
                <button onClick={handleSubtractQuantity} disabled={quantity <= 1}>-</button> 
                <span data-testid="quantity">{quantity}</span>
                <button onClick={handleAddQuantity} disabled={quantity >= remainingStock}>+</button>
            </div>
            <div>
                <button onClick={handleAddToCart}>Add To Cart</button>
                <button onClick={handleBuyNow}>Buy now</button>
            </div>
        </div>
    )
}

export default ProductCard
