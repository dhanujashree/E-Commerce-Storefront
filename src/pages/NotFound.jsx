import React from 'react'
import { Link } from 'react-router-dom'

function NotFound() {
  return (
    <section className="container">
      <div className="empty-state">
        <h1>404</h1>
        <h2>Page Not Found</h2>
        <p>The page you are looking for does not exist or was moved.</p>
        <Link to="/" className="btn btn-primary">
          Back to Home
        </Link>
      </div>
    </section>
  )
}

export default NotFound
