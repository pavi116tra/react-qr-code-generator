import React from 'react'
import Navbar from './Navbar'
import { useParams } from 'react-router-dom'

const Product = () => {
    const {productname} = useParams();

  return (
    <div>
      <Navbar/>
      <h1>Product</h1>
      <p>Product {productname}</p>
    </div>
  )
}

export default Product
