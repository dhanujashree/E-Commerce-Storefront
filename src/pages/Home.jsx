import React, { useState, useEffect, useMemo } from 'react'
import ProductCard from '../components/ProductCard.jsx'
import Loader from '../components/Loader.jsx'
import ErrorMessage from '../components/ErrorMessage.jsx'

const API_BASE = 'https://fakestoreapi.com'

function Home() {
  const [products, setProducts] = useState([])
  const [categories, setCategories] = useState([])
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [searchQuery, setSearchQuery] = useState('')
  const [sortBy, setSortBy] = useState('default')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  async function fetchCategories() {
    try {
      const res = await fetch(`${API_BASE}/products/categories`)
      if (!res.ok) throw new Error('Unable to load categories.')
      const data = await res.json()
      setCategories(data)
    } catch {
      setCategories([])
    }
  }

  async function fetchProducts(category) {
    setLoading(true)
    setError('')
    try {
      const url =
        category === 'all'
          ? `${API_BASE}/products`
          : `${API_BASE}/products/category/${encodeURIComponent(category)}`
      const res = await fetch(url)
      if (!res.ok) throw new Error('Failed to fetch products. Please try again.')
      const data = await res.json()
      setProducts(data)
    } catch (err) {
      setError(err.message || 'Could not load products from Fake Store API.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchCategories()
  }, [])

  useEffect(() => {
    fetchProducts(selectedCategory)
  }, [selectedCategory])

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase()
    let list = products.filter((item) =>
      item.title.toLowerCase().includes(q)
    )

    if (sortBy === 'price-asc') {
      list = [...list].sort((a, b) => a.price - b.price)
    } else if (sortBy === 'price-desc') {
      list = [...list].sort((a, b) => b.price - a.price)
    }

    return list
  }, [products, searchQuery, sortBy])

  return (
    <section className="container">
      <div className="hero-banner">
        <h1>Explore Quality Products</h1>
        <p>Browse curated items, filter by category, and manage your cart seamlessly.</p>
      </div>

      <div className="controls-bar">
        <input
          type="text"
          className="input-control search-input"
          placeholder="Search products by title..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />

        <select
          className="input-control"
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
        >
          <option value="all">All Categories</option>
          {categories.map((cat) => (
            <option key={cat} value={cat}>
              {cat.charAt(0).toUpperCase() + cat.slice(1)}
            </option>
          ))}
        </select>

        <select
          className="input-control"
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
        >
          <option value="default">Sort: Featured</option>
          <option value="price-asc">Price: Low to High</option>
          <option value="price-desc">Price: High to Low</option>
        </select>
      </div>

      {loading && <Loader text="Fetching products..." />}

      {!loading && error && (
        <ErrorMessage
          message={error}
          onRetry={() => fetchProducts(selectedCategory)}
        />
      )}

      {!loading && !error && filteredProducts.length === 0 && (
        <div className="empty-state">
          <h3>No matching products found</h3>
          <p>Try a different search keyword or switch to All Categories.</p>
          <button
            className="btn btn-secondary"
            onClick={() => {
              setSearchQuery('')
              setSelectedCategory('all')
              setSortBy('default')
            }}
          >
            Reset Filters
          </button>
        </div>
      )}

      {!loading && !error && filteredProducts.length > 0 && (
        <div className="product-grid">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </section>
  )
}

export default Home
