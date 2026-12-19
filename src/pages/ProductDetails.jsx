import React, { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { useCart } from '../context/CartContext.jsx'
import Loader from '../components/Loader.jsx'
import ErrorMessage from '../components/ErrorMessage.jsx'

function ProductDetails() {
  const { id } = useParams()
  const { addToCart } = useCart()
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [added, setAdded] = useState(false)

  async function fetchProduct() {
    setLoading(true)
    setError('')
    try {
      const res = await fetch(`https://fakestoreapi.com/products/${id}`)
      if (!res.ok) throw new Error('Product not found.')
      const data = await res.json()
      if (!data || !data.id) throw new Error('Product not found.')
      setProduct(data)
    } catch (err) {
      setError(err.message || 'Unable to load product details.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchProduct()
  }, [id])

  function handleAdd() {
    if (!product) return
    addToCart(product)
    setAdded(true)
    setTimeout(() => setAdded(false), 1200)
  }

  if (loading) return <Loader text="Loading product details..." />

  if (error) {
    return (
      <section className="container">
        <ErrorMessage message={error} onRetry={fetchProduct} />
        <div className="back-wrap">
          <Link to="/" className="btn btn-secondary">
            Back to Products
          </Link>
        </div>
      </section>
    )
  }

  return (
    <section className="container">
      <Link to="/" className="breadcrumb-link">
        &larr; Back to Products
      </Link>

      <div className="details-layout">
        <div className="details-image-card">
          <img src={product.image} alt={product.title} />
        </div>

        <div className="details-info">
          <span className="product-category">{product.category}</span>
          <h1>{product.title}</h1>
          <div className="details-meta">
            <span className="details-price">${product.price.toFixed(2)}</span>
            <span className="product-rating">
              &#9733; {product.rating?.rate ?? 'N/A'} ({product.rating?.count ?? 0} reviews)
            </span>
          </div>
          <p className="details-description">{product.description}</p>

          <div className="details-actions">
            <button
              type="button"
              className={`btn btn-primary ${added ? 'btn-added' : ''}`}
              onClick={handleAdd}
            >
              {added ? 'Added to Cart' : 'Add to Cart'}
            </button>
            <Link to="/cart" className="btn btn-secondary">
              Go to Cart
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}

export default ProductDetails
