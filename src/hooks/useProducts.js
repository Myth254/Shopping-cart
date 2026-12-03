import { useState, useEffect } from "react";

const useProducts = () => {
    const [products, setProducts] = useState([])
    const [error, setError] = useState(null)
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        fetch("https://fakestoreapi.com/products/")
            .then((response) => {
                if (!response.ok) {
                    throw new Error(`HTTP Error: ${response.status}`);
                }
                return response.json()
            })
            .then((data) => setProducts(data))
            .catch((error) => setError(error))
            .finally(() => setLoading(false))
    }, [])

    return { products, error, loading }
}

export default useProducts;