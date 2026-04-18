import React from 'react'
import { useParams } from 'react-router-dom'
import useFetch from '../hooks/useFetch'
import '../App.css'

import { useContext } from "react";
import { CartContext } from "../context/CartContext";
function ProductDetail() {
  const {id} = useParams()
  const [loading , error , product ] = useFetch(`https://dummyjson.com/products/${id}`) 
const { addToCart } = useContext(CartContext);
  return (
    <div>
        <h1>Product Details</h1>
        {loading && <h1>Loading...</h1> }
        {error && <h1>Error Occured</h1> }     

        {product  && <div className="product-detail">
          <img src={product.thumbnail} alt="Product"  /> 
         <p>{product.title}</p>
         <h3>${product.price}</h3>
         <p>{product.description}</p>

        <button onClick={() => addToCart(product)}>
   Add To Cart
 </button>
        </div>
         }
       
        

        
    </div>
  )
}

export default ProductDetail



// const { addToCart } = useContext(CartContext);

// <button onClick={() => addToCart(product)}>
//   Add To Cart
// </button>