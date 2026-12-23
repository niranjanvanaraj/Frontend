import React from 'react'
import { useState, useEffect } from 'react'
import axios from 'axios'
import Rating from '@mui/material/Rating';
import { FiShoppingCart } from 'react-icons/fi';
import './Home.css'
import './Shop.css'

const Home = () => {
  const data = [
    { id: 1, name: "Wallet", image: "https://cdn.cartpe.in/images/category_image_sm/6a2bd28384d08.png" },
    { id: 2, name: "Sunglass", image: "https://cdn.cartpe.in/images/category_image_sm/6a2b9b38c03fd.png" },
    { id: 3, name: "Belts", image: "https://cdn.cartpe.in/images/category_image_sm/6a2bd5b782368.png" },
    { id: 4, name: "Hand Bags", image: "https://cdn.cartpe.in/images/category_image_sm/6a2bcfbbde64d.png" },
    { id: 5, name: "Hoodies", image: "https://cdn.cartpe.in/images/category_image_sm/6a2bce20552eb.png" },
    { id: 6, name: "Pants", image: "https://cdn.cartpe.in/images/category_image_sm/6a2bd6648d04c.png" },
    { id: 7, name: "Shirts", image: "https://cdn.cartpe.in/images/category_image_sm/6a2bc8f274a9d.png" },
    { id: 8, name: "T-Shirts", image: "https://cdn.cartpe.in/images/category_image_sm/6a2bc796a71ed.png" },
    { id: 9, name: "Men's Watch", image: "https://cdn.cartpe.in/images/category_image_sm/6a2bd9f92b575.png" },
    { id: 10, name: "Ladies Watch", image: "https://cdn.cartpe.in/images/category_image_sm/6ab3673ebd41d.jpg" },
    { id: 11, name: "Shoes", image: "https://cdn.cartpe.in/images/category_image_sm/6a2bb5e1c16b3.png" },
    { id: 12, name: "Sandals/Chappals", image: "https://cdn.cartpe.in/images/category_image_sm/6a2bde26db1b3.png" },
  ]

  const [view, setview] = useState(false)
  const [viewpro,setviewpro] = useState(false)
  const [product, setproduct] = useState([])

  useEffect((req, res) => {
    axios.get("https://backend-c8az.onrender.com/Addproducts")
      .then((res) => setproduct(res.data))
  }, [])

  const more_button = view ? data : data.slice(4, 12)
  const more_button2 = viewpro ? product.slice(8,20) : product.slice(8,16)

  return (
    <div>
      <h1 className='home_header'>Trending Category</h1>
      <div className='category_data'>
        {more_button.map((i) => {
          return (
            <div key={i.id} >
              <img style={{ borderRadius: "12%" }} src={i.image} /><br />
              <center style={{ marginBottom: "15%" }}>{i.name}</center>
            </div>
          )
        })}
      </div >
      <button onClick={() => { setview(!view) }} className='more_less_btn'>{view ? "Less" : "More"}</button>

      <h1 className='home_header'>New Trendings</h1>
      <div className='shop_data'>
        {more_button2.map((i) => {
          return (
            <div>
              <div style={{ marginTop: "15%", width: "80%", marginLeft: "9%" }}>
                <img width={200} height={250} src={i.image}></img> <br />
                {i.name} <br />
                <span style={{ opacity: "50%", textDecoration: "line-through" }}>${i.price}  &nbsp;</span>
                ${i.discountedprice} ({i.offerpercentage} off)<br />
                <Rating name="read-only" value={i.rating} readOnly /> <br />
                {i.description}
              </div>
              <button className='buy_button'><FiShoppingCart />&nbsp;  Buy Now</button>

            </div>
          )
        })}
      </div>
        <button onClick={() => { setviewpro(!viewpro) }} className='more_less_btn'>{viewpro ? "Less" : "More"}</button>
    </div>
  )
}

export default Home
