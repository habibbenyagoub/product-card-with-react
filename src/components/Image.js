import React from 'react'
import Product from "./product"

const Image = () => {
  return (
    <img src={Product.image} alt="product" style={{ width: "100%" }} />
  )
}

export default Image