import React from 'react'
import { FaDeleteLeft } from "react-icons/fa6";
import './Cart.css'
import { useDispatch } from 'react-redux';
import { RemoveItem } from '../redux/cartSlice';
const Cart = ({ name, price, image, id }) => {
  const dispatch = useDispatch();
  return (
    <div className='Cartcard'>
          <div className="leftcard">
              <img src={image} alt={name}  className='cartimg'/>
              <div className="name-price">
                  <span>{name}</span>
                  <span>RS:{price}</span>
              </div>
          </div>
          <div className="right-card">
        <button onClick={() => {
          dispatch(RemoveItem(id));
          alert("Product Removed From Cart");
        }}><FaDeleteLeft/> Remove</button>
          </div>
    </div>
  )
}

export default Cart
