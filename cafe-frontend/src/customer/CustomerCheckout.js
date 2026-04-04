import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import "./Checkout.css";

const CustomerCheckout = () => {

  const navigate = useNavigate();
  const userId = localStorage.getItem("userId");

  const [cart, setCart] = useState([]);
  const [paymentMethod, setPaymentMethod] = useState("UPI");
  const [showPayment, setShowPayment] = useState(false);

  const tableBooking = JSON.parse(localStorage.getItem("selectedTable"));

  // Load cart
  useEffect(() => {
    const storedCart = JSON.parse(localStorage.getItem("cart")) || [];

    const fixedCart = storedCart.map(item => ({
      ...item,
      quantity: item.quantity ? item.quantity : 1
    }));

    setCart(fixedCart);
  }, []);

  // Calculate total
  const total = cart.reduce(
    (sum, item) => sum + Number(item.price) * Number(item.quantity || 1),
    0
  );


  const placeOrder = async () => {

    const orderData = {
      userId: userId,
      cafeId: cart[0]?.cafeId,
      totalAmount: total,
      paymentMethod: paymentMethod,
      orderType: tableBooking ? "DINE_IN" : "TAKEAWAY",
      tableId: tableBooking ? tableBooking.tableId : null
    };

    // CASH PAYMENT
    if (paymentMethod === "CASH") {

      fetch("http://localhost:8080/api/customer/orders", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(orderData)
      })
        .then(res => res.json())
        .then(() => {

          alert("Order placed successfully ✅");

          localStorage.removeItem("cart");

          navigate("/customer/cafes");

        })
        .catch(err => console.error(err));

      return;
    }


    // RAZORPAY PAYMENT
    const response = await fetch(
      `http://localhost:8080/api/payment/create-order?amount=${total}`,
      { method: "POST" }
    );

    if (!response.ok) {
      throw new Error("Payment API failed");
    }

    const order = await response.json();

    const options = {

      key: "rzp_test_SPApZcFMHtuNxP",
      amount: order.amount,
      currency: "INR",
      name: "Cafe Booking Platform",
      description: "Food Payment",
      order_id: order.id,

      handler: function (response) {
        console.log("Payment success!");
  console.log(response);

  const token = localStorage.getItem("token");
  console.log("ORDER DATA", {
  userId: Number(localStorage.getItem("userId")),
  cafeId: Number(localStorage.getItem("cafeId")),
  totalAmount: total
});

const selectedTable = JSON.parse(localStorage.getItem("selectedTable"));

  fetch("http://localhost:8080/api/customer/orders", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": `Bearer ${token}`
    },
    body: JSON.stringify({
  userId: Number(localStorage.getItem("userId")),
  cafeId: localStorage.getItem("cafeId"),
  totalAmount: total,
  paymentMethod: "UPI",
  tableId:selectedTable?.tableId,
  
  items: JSON.parse(localStorage.getItem("cart")).map(item => ({
      menuItemId: item.id,
      quantity: item.qty,
      price: item.price
  }))
})
  })
  .then(res => res.json())
  .then(data => {
      alert("Order placed successfully!");
      localStorage.removeItem("cart");
      navigate("/customer/cafes");
  })
  .catch(err => console.error(err));

},
      prefill: {
        name: "Customer",
        email: "customer@test.com",
        contact: "9999999999"
      },

      theme: {
        color: "#3399cc"
      }

    };

    const rzp = new window.Razorpay(options);
    rzp.open();

  };


  return (

    <div className="checkout-page">

      <h2>Checkout</h2>

      <div className="checkout-card">

        <h3>Order Summary</h3>

        {cart.map(item => (

          <div className="summary-row" key={item.id}>

            <span>
              {item.name} × {item.quantity || 1}
            </span>

            <span>
              ₹{item.price * (item.quantity || 1)}
            </span>

          </div>

        ))}

        <div className="summary-total">
          Total: ₹{total}
        </div>

        <div className="checkout-buttons">

          <button
            className="back-btn"
            onClick={() => navigate("/customer/cart")}
          >
            ← Back to Cart
          </button>

          <button
            className="payment-btn"
            onClick={() => setShowPayment(true)}
          >
            Select Payment Method
          </button>

        </div>

      </div>


      {showPayment && (

        <div className="payment-modal">

          <div className="payment-card">

            <h3>Complete Payment</h3>

            <p className="amount">₹{total}</p>

            <h4>Select Payment Method</h4>

            <label>

              <input
                type="radio"
                value="UPI"
                checked={paymentMethod === "UPI"}
                onChange={(e) => setPaymentMethod(e.target.value)}
              />

              Razorpay (Online)

            </label>

            <label>

              <input
                type="radio"
                value="CASH"
                checked={paymentMethod === "CASH"}
                onChange={(e) => setPaymentMethod(e.target.value)}
              />

              Cash

            </label>

            <div className="payment-buttons">

              <button onClick={() => setShowPayment(false)}>
                Cancel
              </button>

              <button onClick={placeOrder}>
                Pay ₹{total}
              </button>

            </div>

          </div>

        </div>

      )}

    </div>

  );

};

export default CustomerCheckout;