import React from 'react'
import { Link, NavLink } from 'react-router-dom'
import { useCart } from '../context/CartContext.jsx'

function Navbar() {
  const { cartCount } = useCart()

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <Link to="/" className="brand">
          Shree<span>Store</span>
        </Link>

        <nav className="nav-links">
          <NavLink to="/" end className="nav-link">
            Products
          </NavLink>
          <NavLink to="/cart" className="nav-link cart-link">
            Cart
            <span className="cart-badge">{cartCount}</span>
          </NavLink>
        </nav>
      </div>
    </header>
  )
}

export default Navbar
