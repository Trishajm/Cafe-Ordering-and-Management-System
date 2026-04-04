import React from "react";
import { useOutletContext } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import "./CustomerCart.css";
import { FaTrash } from "react-icons/fa";


const CustomerCart = () => {

const navigate = useNavigate();
const { cart, setCart } = useOutletContext();
const tableBooking = JSON.parse(localStorage.getItem("selectedTable"));

const saveCart = (updatedCart) => {
setCart(updatedCart);
localStorage.setItem("cart", JSON.stringify(updatedCart));
};

const removeItem = (id) => {
const updatedCart = cart.filter((item) => item.id !== id);
saveCart(updatedCart);
};

const increaseQty = (id) => {
const updatedCart = cart.map((item) =>
item.id === id ? { ...item, qty: item.qty + 1 } : item
);
saveCart(updatedCart);
};

const decreaseQty = (id) => {
const updatedCart = cart.map((item) =>
item.id === id && item.qty > 1
? { ...item, qty: item.qty - 1 }
: item
);
saveCart(updatedCart);
};

const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

return (

<div className="cart-container">

<h2>Your Cart</h2>

{/* Reserved Table */}

{tableBooking && (

<div className="table-section">

<h3>Reserved Table</h3>

<table className="cart-table">

<thead>
<tr>
<th>Table</th>
<th>Name</th>
<th>Date</th>
<th>Time</th>
</tr>
</thead>

<tbody>
<tr>
<td>{tableBooking.tableNumber}</td>
<td>{tableBooking.name}</td>
<td>{tableBooking.date}</td>
<td>{tableBooking.time}</td>
</tr>
</tbody>

</table>

</div>

)}

{/* Cart Items */}

<div className="items-section">

<h3>Food Items</h3>

<div className="cart-page">

  {/* LEFT SIDE */}
  <div className="cart-left">

    <table className="cart-table">

      <thead>
        <tr>
          <th>Item</th>
          <th>Price</th>
          <th>Quantity</th>
          <th>Total</th>
          <th>Action</th>
        </tr>
      </thead>

      <tbody>

        {cart.map(item => (

          <tr key={item.id}>

            <td>{item.name}</td>

            <td>₹{item.price}</td>

            <td>
              <button onClick={()=>decreaseQty(item.id)}>-</button>
              <span>{item.qty}</span>
              <button onClick={()=>increaseQty(item.id)}>+</button>
            </td>

            <td>₹{item.price * item.qty}</td>

            <td>
              <button onClick={()=>removeItem(item.id)}>🗑</button>
            </td>

          </tr>

        ))}

      </tbody>

    </table>

  </div>


  {/* RIGHT SIDE SUMMARY */}
  <div className="cart-right">

    <div className="cart-summary">

      <h3>Order Summary</h3>

      <p>Items: {cart.length}</p>

      <p className="total">Total: ₹{total}</p>

      <button
        className="checkout-btn"
        onClick={() => navigate("/customer/checkout")}
      >
        Proceed to Checkout
      </button>

    </div>

  </div>

</div>
</div>

</div>

);
};

export default CustomerCart;