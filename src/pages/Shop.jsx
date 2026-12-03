import ProductCard from "../components/ProductCard";
import useProducts from "../hooks/useProducts";

const Shop = () => {
    const { products, error, loading } = useProducts()

    if (loading) return <p className="shop-message">Loading products...</p>
    if (error) return <p className="shop-message">A network error was encountered</p>;

    return (
        <div className="shop-page">
            <h1>Our Products</h1>
            <div className="container">
                {products.map((product) => (
                    <ProductCard key={product.id} product={product} />
                ))}
            </div>
        </div>
    )
}

export default Shop;
