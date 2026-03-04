import React from 'react'
import './Navbar.css'
import { assets } from '../../assets/assets'

function Navbar() {
  return (
    <div className='navbar'>
      {/* <img src={assets.logo} alt="logo" className='logo' /> */}
      <img src={assets.logo} alt="logo" className='logo'/>
      <ul className='navbar-menu'>
        <li><a href="/">Home</a></li>
        <li><a href="/menu">Menu</a></li>
        <li><a href="/mobile-app">Mobile App</a></li>
        <li><a href="/contact">Contact Us</a></li>
      </ul>
      <div className='navbar-right'>
        <img src={assets.search_icon} alt="search"/>
       <div className='navbar-search-icon'>
        <img src={assets.basket_icon} alt="basket"/>
        <div className='dot'></div>
       </div>
       <button>Sign in</button>
      </div>
    </div>
  )
}

export default Navbar
