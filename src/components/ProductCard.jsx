import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext.jsx'

function ProductCard({ product }) {
  const { addToCart } = useCart()
  const [added, setAdded] = useState(false)

  function handleAdd() {
    addToCart(product)
    setAdded(true)
    setTimeout(() => setAdded(false), 1200)
  }

  return (
    <article className="product-card">
      <Link to={`/product/${product.id}`} className="product-image-wrap">
        <img src={product.image} alt={product.title} loading="lazy" />
      </Link>

      <div className="product-body">
        <span className="product-category">{product.category}</span>
        <Link to={`/product/${product.id}`} className="product-title">
          {product.title}
        </Link>

        <div className="product-meta">
          <span className="product-price">${product.price.toFixed(2)}</span>
          <span className="product-rating">
            &#9733; {product.rating?.rate ?? 'N/A'} ({product.rating?.count ?? 0})
          </span>
        </div>

        <button
          type="button"
          className={`btn btn-primary btn-block ${added ? 'btn-added' : ''}`}
          onClick={handleAdd}
        >
          {added ? 'Added to Cart' : 'Add to Cart'}
        </button>
      </div>
    </article>
  )
}

export default ProductCard
