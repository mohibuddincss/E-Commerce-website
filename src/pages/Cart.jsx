import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import '../App.css'
function Cart() {
  const { cart, removeFromCart } = useContext(CartContext);

  return (
    <div className="cart-page">
      <h1>Your Cart</h1>

      {cart.length === 0 && <h2>Cart is empty</h2>}

      {cart.map((item) => (
        <div key={item.id} className="cart-item">
          <img src={item.thumbnail} />

          <div className="cart-info">
            <h3>{item.title}</h3>
            <p>${item.price}</p>
          </div>

          <button className="remove-btn" onClick={() => removeFromCart(item.id)}>
            Remove
          </button>
        </div>
      ))}
    </div>
  );
}

export default Cart;