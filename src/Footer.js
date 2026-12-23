import React from 'react'
import './Footer.css'
import { FiClock, FiPhone, FiMail, FiCopy } from 'react-icons/fi'

const Footer = () => {
  return (
    <div>
      <div className='footer_container'>
        <div className='column_1'>
          <h3>Customer Care</h3><br />
          <div className='column_1_data'>
            <FiClock className='column_1_icon'/> &nbsp;Store Locations<br /><br />
            <FiPhone className='column_1_icon'/> &nbsp;Call Us<br /><br />
            <FiMail className='column_1_icon'/> &nbsp;Email Us<br /><br />
          </div>
        </div>
        <div className='column_2'>
          <h3>Help & Support</h3><br />
          Terms & Conditions<br /><br />
          Privacy Policy<br /><br />
          Frequently Asked Questions<br /><br />
          Support<br />
        </div>
        <div className='column_3'>
          <h3>About Us</h3><br />
          follow us on<br /><br />
          <div className='column_3_data'>
            Instagram<br /><br />
            Facebook<br /><br />
          </div>
        </div>
        <div className ='footer_bottom'>
          &copy; &nbsp;Copyright 2026 All Rights Reserved
        </div>
      </div>
    </div>
  )
}

export default Footer
