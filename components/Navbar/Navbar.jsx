import React from 'react'
import { IoSearch } from "react-icons/io5";
import { FaShopify } from 'react-icons/fa'
import { FaShoppingCart } from "react-icons/fa";
import './Navbar.css'
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';

const Navbar = () => {
    let dispatch = useDispatch();
    let items = useSelector((state) => state)
  return (
      <div className='nav'>
          {/* Top nav */}
          <div className="top-nav">
             <Link to="/"><div className="logo">
                  <span>V-Shop</span>
                  <FaShopify/>
              </div></Link>
              {/* Form for search element */}
              <form className='search-box'>
                  <input type="text" placeholder='Search Items ...' />
                  <button><IoSearch /></button>
              </form>

              {/* cart box element */}
              <Link to="/cart">
              <div className="cart-box">
                <FaShoppingCart/>
                  <span>{items.cart.length}</span>
                  </div>
                  </Link>
          </div>
          {/* bottom nav */}
          <div className="bottom-nav">
              <Link to="/"><li>Home</li></Link>
              <Link to="/shop"><li>Shop</li></Link>
              <Link to="/cart"><li>Cart</li></Link>
              <Link to="/contact"><li>Contact</li></Link>
          </div>
    </div>
  )
}

export default Navbar
