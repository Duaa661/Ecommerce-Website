import React from 'react';
import './product.css';
import { useDispatch } from 'react-redux';
import { AddItem } from '../redux/cartSlice';

const Product = ({ name, price, image }) => {
  const dispatch = useDispatch();

  return (
    <div className='product'>
      <img src={image} alt={name} />
      <div className="product-details">
        <span className='name'>{name}</span>
        <span className='price'>₹{price}</span>
        <button onClick={() => dispatch(AddItem({ name, price, image }))}>
          Add +
        </button>
      </div>
    </div>
  );
};

export default Product;
