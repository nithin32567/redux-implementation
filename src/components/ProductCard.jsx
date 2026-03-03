import React from 'react'
import './ProductCard.css'

const ProductCard = ({ product }) => {
    if (!product) return null

    const { title, thumbnail, price, discountPercentage, rating, category, brand } = product

    const discountedPrice = (price * (1 - discountPercentage / 100)).toFixed(2)

    return (
        <div className="product-card">
            <div className="product-image-container">
                <span className="product-category">{category}</span>
                {discountPercentage > 0 && (
                    <span className="product-badge">-{Math.round(discountPercentage)}%</span>
                )}
                <img src={thumbnail} alt={title} className="product-image" loading="lazy" />
            </div>
            <div className="product-info">
                <h3 className="product-title">{title}</h3>
                <div className="product-rating">
                    <span className="star">★</span> {rating}
                    <span className="rating-text">| {brand}</span>
                </div>
                <div className="product-price-row">
                    <span className="product-price">${discountedPrice}</span>
                    <span className="product-original-price">${price}</span>
                </div>
                <button className="product-button">
                    <svg
                        stroke="currentColor"
                        fill="none"
                        strokeWidth="2"
                        viewBox="0 0 24 24"
                        height="18"
                        width="18"
                        xmlns="http://www.w3.org/2000/svg"
                    >
                        <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
                        <path d="M3 6h18" />
                        <path d="M16 10a4 4 0 0 1-8 0" />
                    </svg>
                    Add to Cart
                </button>
            </div>
        </div>
    )
}

export default ProductCard