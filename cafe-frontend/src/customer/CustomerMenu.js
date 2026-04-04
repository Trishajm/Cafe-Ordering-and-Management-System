import React, { useEffect, useState } from "react";
import { useOutletContext } from "react-router-dom";

import "./CustomerMenu.css";


const CustomerMenu = ({ cafeId }) => {
const { cart, setCart } = useOutletContext();
  const [foods, setFoods] = useState([]);

  useEffect(() => {

    fetch(`http://localhost:8080/api/customer/cafes/${cafeId}/menu`)
      .then(res => res.json())
      .then(data => {
        console.log("Menu data:", data);
        setFoods(data);
      })
      .catch(err => console.error("Menu load error:", err));

  }, [cafeId]);

  return (
    <div className="menu-page">

      <h2 className="title">Cafe Menu</h2>

      <div className="menu-grid">

        {foods.length === 0 && (
          <p>No food items available.</p>
        )}

        {foods.map(food => (

          <div key={food.id} className="food-card">

            {food.images && food.images.length > 0 && (
              <img
                src={`http://localhost:8080${food.images[0]}`}
                alt={food.name}
                className="food-image"
              />
            )}

            <div className="food-info">

              <h3>{food.name}</h3>

              <p className="category">{food.category}</p>

              <p className="price">₹ {food.price}</p>

              <p className="desc">{food.description}</p>

                <button
  className="cart-btn"
  onClick={() => {

    const existing = cart.find(item => item.id === food.id);

    if (existing) {

      setCart(cart.map(item =>
        item.id === food.id
          ? { ...item, qty: item.qty + 1 }
          : item
      ));

    } else {

      setCart([...cart, { ...food, qty: 1 }]);

    }

  }}
>
  Add to Cart
</button>

            </div>

          </div>

        ))}

      </div>

    </div>
  );
};

export default CustomerMenu;