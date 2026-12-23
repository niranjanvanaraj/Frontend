import React from 'react'
import axios from 'axios'
import { useState } from 'react';
import './Addproduct.css'
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';

const Addproduct = () => {

  const [product,setproduct]=useState({
    name : sessionStorage.getItem ("name") || "",
    category : sessionStorage.getItem ("category") || "",
    price : sessionStorage.getItem ("price") || "",
    discountedprice : sessionStorage.getItem ("discountedprice") ||"",
    offerpercentage : sessionStorage.getItem ("offerpercentage") || "",
    rating : sessionStorage.getItem ("rating") || "",
    ratinguser : sessionStorage.getItem ("ratinguser") || "",
    image : sessionStorage.getItem ("image") || "",
    description : sessionStorage.getItem ("description") || "",
    stock : sessionStorage.getItem ("stock") || "",
  })
  const handle_change =(e)=>{
    setproduct({...product, [e.target.name] : e.target.value})
    sessionStorage.setItem(e.target.name , e.target.value)
  }
  const handle_submit = (e)=>{
    e.preventDefault ();
    axios.post("https://backend-c8az.onrender.com/Addproducts", product)
    console.log(product)
  }
  
  return (
    <div>
      <div className='textfield'>
        <TextField name='name' onChange={handle_change}  value={product.name}
        id="standard-basic" label="Name" variant="standard" 
        />
        <TextField name='category' onChange={handle_change} value={product.category}
        id="standard-basic" label="Category" variant="standard" 
        />
        <TextField name='price' onChange={handle_change} value={product.price}
        id="standard-basic" label="Price" variant="standard" 
        />
        <TextField name='discountedprice' onChange={handle_change} value={product.discountedprice}
        id="standard-basic" label="Discounted Price" variant="standard" 
        />
        <TextField name='offerpercentage' onChange={handle_change} value={product.offerpercentage}
        id="standard-basic" label="Offer Percentage" variant="standard" 
        />
      </div>
      <div className='textfield'>
        <TextField name='rating' onChange={handle_change} value={product.rating}
        id="standard-basic" label="Ratings" variant="standard" 
        />
        <TextField name='ratinguser' onChange={handle_change} value={product.ratinguser}
        id="standard-basic" label="Ratings User" variant="standard" 
        />
        <TextField name='image' onChange={handle_change} value={product.image}
        id="standard-basic" label="Image" variant="standard" 
        />
        <TextField name='description' onChange={handle_change} value={product.description}
        id="standard-basic" label="Description" variant="standard" 
        />
        <TextField name='stock' onChange={handle_change} value={product.stock}
        id="standard-basic" label="Stock" variant="standard" 
        />
      </div >

      <center>
       <Button variant="contained" onClick={handle_submit} >Add Product</Button>
      </center>
    </div>
  )
}

export default Addproduct
