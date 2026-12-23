import React from "react";
import { useNavigate } from "react-router-dom";

const OrderSuccess = () => {

  const navigate = useNavigate();

  const product = JSON.parse(
    localStorage.getItem("orderedProduct")
  );

  if (!product) {
    return (
      <div style={{ textAlign: "center", padding: "50px" }}>
        <h2>No Order Details Found</h2>
        <button onClick={() => navigate("/shop")}>
          Continue Shopping
        </button>
      </div>
    );
  }

  return (

    <div style={{
      minHeight: "450px",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      padding: "30px"
    }}>

      <div style={{
        width: "450px",
        padding: "30px",
        textAlign: "center",
        border: "1px solid #ddd",
        borderRadius: "12px",
        boxShadow: "0px 3px 15px rgba(0,0,0,0.1)"
      }}>

        <h1 style={{ color: "green" }}>
          ✓
        </h1>

        <h2>Order Successful!</h2>

        <p>
          Thank you for shopping with us.
        </p>

        <hr />

        <img
          src={product.image}
          alt={product.Name}
          style={{
            width: "180px",
            height: "160px",
            objectFit: "contain"
          }}
        />

        <h3>{product.Name}</h3>

        <p>
          Original Price: <del>₹{product.price}</del>
        </p>

        <h3>
          Paid Amount: ₹{product.discountedprice}
        </h3>

        <p style={{ color: "green" }}>
          Your order has been placed successfully!
        </p>

        <button
          onClick={() => navigate("/shop")}
          style={{
            backgroundColor: "black",
            color: "white",
            padding: "12px 25px",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer",
            marginTop: "15px"
          }}
        >
          Continue Shopping
        </button>

      </div>

    </div>

  );
};

export default OrderSuccess;