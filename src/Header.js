import React from 'react'
import './Header.css'
import { Link } from 'react-router-dom'
import { FiHeart, FiPlus, FiSearch, FiShoppingBag, FiUser } from 'react-icons/fi'

const Header = () => {
  return (
    <div>
      <div className='above_header'>
        <marquee>
          Free Shipping -- Easy exchange available .
          50% -- Discount will be available for all  -- offer closes soon

        </marquee>
      </div>
      <div className='header_container'>
        <div className='header_logo'>
          <img height='70px' src='https://cdn.cartpe.in/images/store_logo_sm/69906fd20664a.jpeg' />
        </div>
        <div className='header_data'>
          <Link to='/'> Home </Link> &nbsp;&nbsp;
          <Link to='/Category'> Category </Link> &nbsp;&nbsp;
          <Link to='/Shop'> Shop </Link> &nbsp;&nbsp;
          
        </div>
        <div className='header_icon'>
          <Link  style={{ color: 'beige', textDecoration: 'none', fontSize: "Larger" }}>
            <FiSearch />
          </Link>&nbsp;&nbsp;&nbsp;
          <Link to='/Login' style={{ color: 'beige', textDecoration: 'none', fontSize: "Larger" }}>
            <FiUser />
          </Link>&nbsp;&nbsp;&nbsp;
          <FiHeart /> &nbsp;&nbsp;&nbsp;
          <FiShoppingBag /> &nbsp;&nbsp;&nbsp;
          <Link style={{ color: 'beige', textDecoration: 'none', fontSize: "Larger" }} to='/Addproduct'>
            <FiPlus />
          </Link>
        </div>
      </div>
    </div>
  )
}

export default Header
