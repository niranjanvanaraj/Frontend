
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './Shop.css';
import Rating from '@mui/material/Rating';
import { useNavigate } from 'react-router-dom';

const Shop = () => {
  const navigate = useNavigate();
  const [product, setproduct] = useState([]);

  useEffect(() => {
    axios
      .get("https://backend-c8az.onrender.com/Addproducts")
      .then((res) => setproduct(res.data))
      .catch((err) => console.error("Error fetching products:", err));
  }, []);

  const addToCart = (item) => {
    const existingCart = JSON.parse(localStorage.getItem("cart")) || [];

    const existingIndex = existingCart.findIndex(
      (cartItem) => cartItem._id === item._id
    );

    if (existingIndex > -1) {
      existingCart[existingIndex].quantity =
        (existingCart[existingIndex].quantity || 1) + 1;
    } else {
      existingCart.push({ ...item, quantity: 1 });
    }

    localStorage.setItem("cart", JSON.stringify(existingCart));

    navigate(`/Cart/${item._id}`);
  };

  return (
    <div>
      <div className="shop_data">
        {product.map((i) => (
          <div key={i._id}>
            <div
              style={{
                marginTop: "15%",
                width: "80%",
                marginLeft: "9%"
              }}
            >
              <img
                width={200}
                height={250}
                src={i.image}
                alt={i.name}
              />
              <br />

              {i.name}
              <br />

              <span
                style={{
                  opacity: "50%",
                  textDecoration: "line-through"
                }}
              >
                ₹{i.price} &nbsp;
              </span>

              ₹{i.discountedprice}

              <div style={{ color: "red" }}>
                ({i.offerpercentage} off)
              </div>

              <Rating
                name="read-only"
                value={Number(i.rating) || 0}
                readOnly
              />

              <br />
              {i.description}
            </div>

            <button
              className="buy_button"
              onClick={() => addToCart(i)}
            >
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Shop;
