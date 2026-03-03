import React from 'react'
import { useSelector } from 'react-redux'
import ProductCard from './components/ProductCard'
import './Home.css'

const Home = () => {
    const { products, isLoading } = useSelector((state) => state.productReducer)

    if (isLoading) {
        return (
            <div className="container loading-container">
                <div className="spinner"></div>
                <p>Curating the best products for you...</p>
            </div>
        )
    }

    return (
        <div className="container home-container">
            <h1>Exclusive Collections</h1>
            <div className="product-grid">
                {products && products.length > 0 ? (
                    products.map((product) => (
                        <ProductCard key={product.id} product={product} />
                    ))
                ) : (
                    <div className="no-products">
                        <p>No products available at the moment.</p>
                    </div>
                )}
            </div>
        </div>
    )
}

export default Home