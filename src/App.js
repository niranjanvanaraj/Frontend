import React from 'react'
import Header from './Header'
import {Routes,Route,Link} from "react-router-dom"
import Home from './Home.js'
import Category from './Category.js'
import Shop from './Shop.js'
import Addproduct from './Addproduct.js'
import Login from './Login.js'
import Footer from './Footer.js'
import Cart from './Cart.js'
import OrderSuccess from './OrderSuccess.js'

const App = () => {
  return (
    <div>
      <Header />
      <Routes>
        <Route path='/' element={<Home />}/>
        <Route path='/Shop' element={< Shop />}/>
        <Route path='/Category' element={<Category />}/>
        <Route path='/Addproduct' element={<Addproduct />}/>
        <Route path='/Login' element={<Login />}/>
        <Route path='/Cart/:id' element={<Cart/>}/>
        <Route path='/ordersuccess' element={<OrderSuccess/>}/>
      </Routes>
      <Footer />
    </div>
  )
}

export default App;
