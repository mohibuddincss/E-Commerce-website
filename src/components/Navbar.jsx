import React from 'react'
import '../App.css'
import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { Link } from "react-router-dom";
function Navbar() {
    const { cart } = useContext(CartContext);
  return (

    <div className='navbar'>
      <div className="link">
        <Link to='/' >Home</Link>
      <Link to='/about' >About</Link>
      </div>
      <h2 className='e-shop' >E-Shop</h2>

       <Link to="/cart" className="cart-btn">
         Cart 
         <span className="cart-count">{cart.length}</span>
       </Link>
    </div>
  )
}
export default Navbar