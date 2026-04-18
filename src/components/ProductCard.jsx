import React, { useState } from 'react'
import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import '../App.css'
function ProductCard({title , thumbnail , price , showMore , product}) {

  const { addToCart } = useContext(CartContext);
  return (

    
    <div className='card'>

      <img  className='product-img' src={thumbnail} alt="Product" />
      <h4>{title}</h4>
      <p>${price}</p>
      <button onClick={()=>addToCart(product)}>
        Add To Cart
      </button>
      <button onClick={showMore}>
       Show More
       </button>
       
    </div>
  )
}

export default ProductCard
