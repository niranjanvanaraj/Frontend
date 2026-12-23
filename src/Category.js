import React from 'react'
import './Category.css'


const Category = () => {
  const data = [
        { id :1, name: "Wallet", image: "https://cdn.cartpe.in/images/category_image_sm/6a2bd28384d08.png" },
        { id :3, name: "Sunglass", image: "https://cdn.cartpe.in/images/category_image_sm/6a2b9b38c03fd.png" },
        {id :19,  name: "Belts", image: "https://cdn.cartpe.in/images/category_image_sm/6a2bd5b782368.png" },
        {id :16,  name: "Hand Bags", image: "https://cdn.cartpe.in/images/category_image_sm/6a2bcfbbde64d.png" },
        {id :5,  name: "Hoodies", image: "https://cdn.cartpe.in/images/category_image_sm/6a2bce20552eb.png" },
        { id :6, name: "Pants", image: "https://cdn.cartpe.in/images/category_image_sm/6a2bd6648d04c.png" },
        {id :7,  name: "Shirts", image: "https://cdn.cartpe.in/images/category_image_sm/6a2bc8f274a9d.png" },
        { id :8, name: "T-Shirts", image: "https://cdn.cartpe.in/images/category_image_sm/6a2bc796a71ed.png" },
        { id :11, name: "Men's Watch", image: "https://cdn.cartpe.in/images/category_image_sm/6a2bd9f92b575.png" },
        {id :12,  name: "Ladies Watch", image: "https://cdn.cartpe.in/images/category_image_sm/6ab3673ebd41d.jpg" },
        { id :2, name: "Shoes", image: "https://cdn.cartpe.in/images/category_image_sm/6a2bb5e1c16b3.png" },
        {id :15,  name: "Sandals/Chappals", image: "https://cdn.cartpe.in/images/category_image_sm/6a2bde26db1b3.png" },
  ]

  return (
    <div>
      <div className='category_top'>
        <center>All Categories</center>
      </div>
    
    <div className='category_data'>
      {data.map((i)=>{
        return(
          <div key={i.id} > 
            <img style={{borderRadius : "12%"}} src={i.image}/><br />
            <center style={{marginBottom : "15%"}}>{i.name}</center>
          </div>
        )
      })}
    </div>
    </div>
  )
}

export default Category
