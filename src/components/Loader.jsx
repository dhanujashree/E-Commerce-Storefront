import React from 'react'

function Loader({ text = 'Loading products...' }) {
  return (
    <div className="loader-box">
      <div className="spinner" />
      <p>{text}</p>
    </div>
  )
}

export default Loader
